from rest_framework import serializers
from django.contrib.auth.models import User
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import Movie, Show, Booking


class UserRegistrationSerializer(serializers.ModelSerializer):
    """Serializer for user registration"""
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password_confirm', 'first_name', 'last_name']

    def validate(self, attrs):
        """Validate password confirmation"""
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError("Passwords don't match")
        return attrs

    def create(self, validated_data):
        """Create user with hashed password"""
        validated_data.pop('password_confirm')
        user = User.objects.create_user(**validated_data)
        return user


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Custom JWT token serializer with additional user info"""
    
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        
        # Add custom claims
        token['username'] = user.username
        token['email'] = user.email
        
        return token


class MovieSerializer(serializers.ModelSerializer):
    """Serializer for Movie model"""
    
    class Meta:
        model = Movie
        fields = ['id', 'title', 'duration_minutes', 'created_at', 'updated_at']


class ShowSerializer(serializers.ModelSerializer):
    """Serializer for Show model"""
    movie = MovieSerializer(read_only=True)
    movie_id = serializers.IntegerField(write_only=True)
    available_seats = serializers.SerializerMethodField()
    
    class Meta:
        model = Show
        fields = ['id', 'movie', 'movie_id', 'screen_name', 'date_time', 
                 'total_seats', 'available_seats', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_available_seats(self, obj):
        """Calculate available seats for the show"""
        booked_seats = obj.bookings.filter(status='booked').count()
        return obj.total_seats - booked_seats


class BookingSerializer(serializers.ModelSerializer):
    """Serializer for Booking model"""
    show = ShowSerializer(read_only=True)
    user = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = Booking
        fields = ['id', 'user', 'show', 'seat_number', 'status', 
                 'created_at', 'updated_at']
        read_only_fields = ['id', 'user', 'status', 'created_at', 'updated_at']

    def validate_seat_number(self, value):
        """Validate seat number"""
        if value <= 0:
            raise serializers.ValidationError("Seat number must be greater than 0")
        return value

    def validate(self, attrs):
        """Validate booking constraints"""
        # This validation will be handled in the view since we need the show context
        return attrs


class BookingCancelSerializer(serializers.Serializer):
    """Serializer for cancelling a booking"""
    booking_id = serializers.IntegerField()
    
    def validate_booking_id(self, value):
        """Validate that booking exists and belongs to user"""
        request = self.context.get('request')
        if request and request.user:
            try:
                booking = Booking.objects.get(id=value, user=request.user)
                if booking.status == 'cancelled':
                    raise serializers.ValidationError("Booking is already cancelled")
                return value
            except Booking.DoesNotExist:
                raise serializers.ValidationError("Booking not found or doesn't belong to you")
        raise serializers.ValidationError("User not authenticated")


class ShowListSerializer(serializers.ModelSerializer):
    """Simplified serializer for listing shows"""
    movie_title = serializers.CharField(source='movie.title', read_only=True)
    available_seats = serializers.SerializerMethodField()
    
    class Meta:
        model = Show
        fields = ['id', 'movie_title', 'screen_name', 'date_time', 
                 'total_seats', 'available_seats']

    def get_available_seats(self, obj):
        """Calculate available seats for the show"""
        booked_seats = obj.bookings.filter(status='booked').count()
        return obj.total_seats - booked_seats
