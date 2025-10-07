from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import datetime, timedelta
from booking.models import Movie, Show


class Command(BaseCommand):
    help = 'Populate database with sample movies and shows'

    def handle(self, *args, **options):
        # Create sample movies
        movies_data = [
            {'title': 'The Dark Knight', 'duration_minutes': 152},
            {'title': 'Inception', 'duration_minutes': 148},
            {'title': 'Interstellar', 'duration_minutes': 169},
            {'title': 'The Matrix', 'duration_minutes': 136},
            {'title': 'Pulp Fiction', 'duration_minutes': 154},
            {'title': 'The Godfather', 'duration_minutes': 175},
            {'title': 'Avatar', 'duration_minutes': 162},
            {'title': 'Titanic', 'duration_minutes': 194},
        ]

        movies = []
        for movie_data in movies_data:
            movie, created = Movie.objects.get_or_create(
                title=movie_data['title'],
                defaults={'duration_minutes': movie_data['duration_minutes']}
            )
            movies.append(movie)
            if created:
                self.stdout.write(f'Created movie: {movie.title}')

        # Create sample shows for the next 3 days
        screens = ['Screen A', 'Screen B', 'Screen C', 'Screen D']
        show_times = ['10:00', '13:30', '17:00', '20:30']
        
        today = timezone.now().date()
        
        for day_offset in range(3):
            current_date = today + timedelta(days=day_offset)
            
            # Create shows with unique combinations
            for i, movie in enumerate(movies[:4]):
                for j, screen in enumerate(screens):
                    for k, show_time in enumerate(show_times):
                        # Create unique datetime by adding minutes
                        hour, minute = map(int, show_time.split(':'))
                        # Add some minutes to make each show unique
                        unique_minutes = minute + (i * 10) + (j * 5) + (k * 2)
                        if unique_minutes >= 60:
                            hour += 1
                            unique_minutes -= 60
                        
                        show_datetime = timezone.make_aware(
                            datetime.combine(current_date, datetime.min.time().replace(hour=hour, minute=unique_minutes))
                        )
                        
                        # Skip past shows
                        if show_datetime < timezone.now():
                            continue
                        
                        show, created = Show.objects.get_or_create(
                            movie=movie,
                            screen_name=screen,
                            date_time=show_datetime,
                            defaults={'total_seats': 50}
                        )
                        
                        if created:
                            self.stdout.write(f'Created show: {show}')

        self.stdout.write(
            self.style.SUCCESS('Successfully populated sample data!')
        )
