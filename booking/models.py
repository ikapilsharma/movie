from django.db import models
from django.contrib.auth.models import User
from django.core.exceptions import ValidationError


class Movie(models.Model):
    """Model representing a movie"""
    title = models.CharField(max_length=200)
    duration_minutes = models.PositiveIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['title']

    def __str__(self):
        return self.title


class Show(models.Model):
    """Model representing a movie show in a specific screen"""
    movie = models.ForeignKey(Movie, on_delete=models.CASCADE, related_name='shows')
    screen_name = models.CharField(max_length=100)
    date_time = models.DateTimeField()
    total_seats = models.PositiveIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['date_time']
        unique_together = ['screen_name', 'date_time']  # Prevent double booking of same screen at same time

    def __str__(self):
        return f"{self.movie.title} - {self.screen_name} - {self.date_time}"

    def clean(self):
        """Validate that total_seats is positive"""
        if self.total_seats <= 0:
            raise ValidationError('Total seats must be greater than 0')


class Booking(models.Model):
    """Model representing a seat booking for a show"""
    STATUS_CHOICES = [
        ('booked', 'Booked'),
        ('cancelled', 'Cancelled'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bookings')
    show = models.ForeignKey(Show, on_delete=models.CASCADE, related_name='bookings')
    seat_number = models.PositiveIntegerField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='booked')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        unique_together = ['show', 'seat_number']  # Prevent double booking of same seat

    def __str__(self):
        return f"{self.user.username} - {self.show.movie.title} - Seat {self.seat_number}"

    def clean(self):
        """Validate booking constraints"""
        if self.seat_number <= 0:
            raise ValidationError('Seat number must be greater than 0')
        
        if self.seat_number > self.show.total_seats:
            raise ValidationError(f'Seat number cannot exceed total seats ({self.show.total_seats})')

    def save(self, *args, **kwargs):
        """Override save to validate booking constraints"""
        self.clean()
        super().save(*args, **kwargs)

    @property
    def is_active(self):
        """Check if booking is active (not cancelled)"""
        return self.status == 'booked'
