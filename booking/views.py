from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView
from django.contrib.auth.models import User
from django.db import transaction
from drf_spectacular.utils import extend_schema, OpenApiParameter
from drf_spectacular.types import OpenApiTypes

from .models import Movie, Show, Booking
from .serializers import (
    UserRegistrationSerializer, CustomTokenObtainPairSerializer,
    MovieSerializer, ShowSerializer, BookingSerializer,
    BookingCancelSerializer, ShowListSerializer
)


class UserRegistrationView(generics.CreateAPIView):
    """
    User registration endpoint
    POST /signup
    """
    queryset = User.objects.all()
    serializer_class = UserRegistrationSerializer
    permission_classes = [AllowAny]

    @extend_schema(
        summary="User Registration",
        description="Register a new user account",
        tags=["Authentication"]
    )
    def post(self, request, *args, **kwargs):
        return super().post(request, *args, **kwargs)


class CustomTokenObtainPairView(TokenObtainPairView):
    """
    Custom JWT token obtain view
    POST /login
    """
    serializer_class = CustomTokenObtainPairSerializer

    @extend_schema(
        summary="User Login",
        description="Authenticate user and return JWT token",
        tags=["Authentication"]
    )
    def post(self, request, *args, **kwargs):
        return super().post(request, *args, **kwargs)


class MovieListView(generics.ListAPIView):
    """
    List all movies
    GET /movies/
    """
    queryset = Movie.objects.all()
    serializer_class = MovieSerializer
    permission_classes = [IsAuthenticated]

    @extend_schema(
        summary="List Movies",
        description="Get a list of all available movies",
        tags=["Movies"]
    )
    def get(self, request, *args, **kwargs):
        return super().get(request, *args, **kwargs)


class ShowListView(generics.ListAPIView):
    """
    List all shows for a specific movie
    GET /movies/<id>/shows/
    """
    serializer_class = ShowListSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        movie_id = self.kwargs['movie_id']
        return Show.objects.filter(movie_id=movie_id).select_related('movie')

    @extend_schema(
        summary="List Shows for Movie",
        description="Get all shows for a specific movie",
        tags=["Shows"],
        parameters=[
            OpenApiParameter(
                name='movie_id',
                type=OpenApiTypes.INT,
                location=OpenApiParameter.PATH,
                description='Movie ID'
            )
        ]
    )
    def get(self, request, *args, **kwargs):
        return super().get(request, *args, **kwargs)


class BookingCreateView(generics.CreateAPIView):
    """
    Book a seat for a show
    POST /shows/<id>/book/
    """
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_show(self):
        """Get the show instance"""
        show_id = self.kwargs['show_id']
        try:
            return Show.objects.get(id=show_id)
        except Show.DoesNotExist:
            return None

    def perform_create(self, serializer):
        """Create booking with user and show"""
        show = self.get_show()
        if not show:
            raise ValueError("Show not found")
        
        serializer.save(user=self.request.user, show=show)

    @extend_schema(
        summary="Book a Seat",
        description="Book a seat for a specific show. Prevents double booking and overbooking.",
        tags=["Bookings"],
        parameters=[
            OpenApiParameter(
                name='show_id',
                type=OpenApiTypes.INT,
                location=OpenApiParameter.PATH,
                description='Show ID'
            )
        ],
        request=BookingSerializer,
        responses={
            201: BookingSerializer,
            400: {"description": "Bad request - Invalid data or business rule violation"},
            404: {"description": "Show not found"}
        }
    )
    def post(self, request, *args, **kwargs):
        show = self.get_show()
        if not show:
            return Response(
                {"error": "Show not found"}, 
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            try:
                with transaction.atomic():
                    # Double-check seat availability at booking time
                    seat_number = serializer.validated_data['seat_number']
                    
                    # Check if seat is already booked
                    if Booking.objects.filter(
                        show=show, 
                        seat_number=seat_number, 
                        status='booked'
                    ).exists():
                        return Response(
                            {"error": f"Seat {seat_number} is already booked"},
                            status=status.HTTP_400_BAD_REQUEST
                        )
                    
                    # Check if seat number is valid
                    if seat_number > show.total_seats:
                        return Response(
                            {"error": f"Seat number {seat_number} exceeds total seats ({show.total_seats})"},
                            status=status.HTTP_400_BAD_REQUEST
                        )
                    
                    # Create the booking
                    booking = serializer.save(user=request.user, show=show)
                    response_serializer = BookingSerializer(booking)
                    return Response(response_serializer.data, status=status.HTTP_201_CREATED)
                    
            except Exception as e:
                return Response(
                    {"error": f"Booking failed: {str(e)}"},
                    status=status.HTTP_400_BAD_REQUEST
                )
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
@extend_schema(
    summary="Cancel Booking",
    description="Cancel an existing booking. Only the booking owner can cancel.",
    tags=["Bookings"],
    request=BookingCancelSerializer,
    responses={
        200: {"description": "Booking cancelled successfully"},
        400: {"description": "Bad request - Invalid booking or already cancelled"},
        404: {"description": "Booking not found"}
    }
)
def cancel_booking(request):
    """
    Cancel a booking
    POST /bookings/<id>/cancel/
    """
    serializer = BookingCancelSerializer(data=request.data, context={'request': request})
    
    if serializer.is_valid():
        booking_id = serializer.validated_data['booking_id']
        
        try:
            with transaction.atomic():
                booking = Booking.objects.select_for_update().get(
                    id=booking_id, 
                    user=request.user
                )
                
                if booking.status == 'cancelled':
                    return Response(
                        {"error": "Booking is already cancelled"},
                        status=status.HTTP_400_BAD_REQUEST
                    )
                
                booking.status = 'cancelled'
                booking.save()
                
                return Response(
                    {"message": f"Booking {booking_id} cancelled successfully"},
                    status=status.HTTP_200_OK
                )
                
        except Booking.DoesNotExist:
            return Response(
                {"error": "Booking not found or doesn't belong to you"},
                status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            return Response(
                {"error": f"Cancellation failed: {str(e)}"},
                status=status.HTTP_400_BAD_REQUEST
            )
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserBookingsListView(generics.ListAPIView):
    """
    List all bookings for the logged-in user
    GET /my-bookings/
    """
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(
            user=self.request.user
        ).select_related('show', 'show__movie').order_by('-created_at')

    @extend_schema(
        summary="Get User Bookings",
        description="Get all bookings for the authenticated user",
        tags=["Bookings"]
    )
    def get(self, request, *args, **kwargs):
        return super().get(request, *args, **kwargs)


# Additional utility views for better API experience
class ShowDetailView(generics.RetrieveAPIView):
    """
    Get detailed information about a specific show
    GET /shows/<id>/
    """
    queryset = Show.objects.all()
    serializer_class = ShowSerializer
    permission_classes = [IsAuthenticated]

    @extend_schema(
        summary="Get Show Details",
        description="Get detailed information about a specific show including available seats",
        tags=["Shows"]
    )
    def get(self, request, *args, **kwargs):
        return super().get(request, *args, **kwargs)