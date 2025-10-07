from django.urls import path
from . import views

urlpatterns = [
    # Authentication endpoints
    path('signup/', views.UserRegistrationView.as_view(), name='user-registration'),
    path('login/', views.CustomTokenObtainPairView.as_view(), name='token-obtain-pair'),
    
    # Movie endpoints
    path('movies/', views.MovieListView.as_view(), name='movie-list'),
    path('movies/<int:movie_id>/shows/', views.ShowListView.as_view(), name='movie-shows'),
    
    # Show endpoints
    path('shows/<int:show_id>/', views.ShowDetailView.as_view(), name='show-detail'),
    path('shows/<int:show_id>/book/', views.BookingCreateView.as_view(), name='booking-create'),
    
    # Booking endpoints
    path('bookings/cancel/', views.cancel_booking, name='booking-cancel'),
    path('my-bookings/', views.UserBookingsListView.as_view(), name='user-bookings'),
]
