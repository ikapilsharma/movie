// Movie Booking System - Enhanced Frontend Application
class MovieBookingApp {
    constructor() {
        this.apiBase = 'http://localhost:8000/api';
        this.token = localStorage.getItem('token');
        this.currentUser = null;
        this.selectedSeats = [];
        this.currentShow = null;
        this.movies = [];
        this.shows = [];
        
        // Enhanced movie data with realistic information
        this.dummyMovies = [
            {
                id: 1,
                title: 'The Dark Knight',
                duration_minutes: 152,
                genre: 'Action, Crime, Drama',
                rating: 'PG-13',
                year: 2008,
                description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
                poster: '🦇',
                director: 'Christopher Nolan',
                cast: 'Christian Bale, Heath Ledger, Aaron Eckhart'
            },
            {
                id: 2,
                title: 'Inception',
                duration_minutes: 148,
                genre: 'Action, Sci-Fi, Thriller',
                rating: 'PG-13',
                year: 2010,
                description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into a CEO\'s mind.',
                poster: '🌪️',
                director: 'Christopher Nolan',
                cast: 'Leonardo DiCaprio, Marion Cotillard, Tom Hardy'
            },
            {
                id: 3,
                title: 'Interstellar',
                duration_minutes: 169,
                genre: 'Adventure, Drama, Sci-Fi',
                rating: 'PG-13',
                year: 2014,
                description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
                poster: '🚀',
                director: 'Christopher Nolan',
                cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain'
            },
            {
                id: 4,
                title: 'The Matrix',
                duration_minutes: 136,
                genre: 'Action, Sci-Fi',
                rating: 'R',
                year: 1999,
                description: 'A computer programmer is led to fight an underground war against powerful computers who have constructed his entire reality with a system called the Matrix.',
                poster: '🔮',
                director: 'The Wachowskis',
                cast: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss'
            },
            {
                id: 5,
                title: 'Pulp Fiction',
                duration_minutes: 154,
                genre: 'Crime, Drama',
                rating: 'R',
                year: 1994,
                description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
                poster: '💼',
                director: 'Quentin Tarantino',
                cast: 'John Travolta, Uma Thurman, Samuel L. Jackson'
            },
            {
                id: 6,
                title: 'The Godfather',
                duration_minutes: 175,
                genre: 'Crime, Drama',
                rating: 'R',
                year: 1972,
                description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
                poster: '👔',
                director: 'Francis Ford Coppola',
                cast: 'Marlon Brando, Al Pacino, James Caan'
            },
            {
                id: 7,
                title: 'Avatar',
                duration_minutes: 162,
                genre: 'Action, Adventure, Fantasy',
                rating: 'PG-13',
                year: 2009,
                description: 'A paraplegic marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.',
                poster: '🌍',
                director: 'James Cameron',
                cast: 'Sam Worthington, Zoe Saldana, Sigourney Weaver'
            },
            {
                id: 8,
                title: 'Titanic',
                duration_minutes: 194,
                genre: 'Drama, Romance',
                rating: 'PG-13',
                year: 1997,
                description: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.',
                poster: '🚢',
                director: 'James Cameron',
                cast: 'Leonardo DiCaprio, Kate Winslet, Billy Zane'
            }
        ];
        
        this.init();
    }

    async init() {
        this.setupEventListeners();
        this.checkAuthStatus();
        await this.loadMovies();
        this.hideLoadingScreen();
    }

    setupEventListeners() {
        // Navigation buttons
        document.getElementById('loginBtn').addEventListener('click', () => this.showModal('loginModal'));
        document.getElementById('registerBtn').addEventListener('click', () => this.showModal('registerModal'));
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
        document.getElementById('myBookingsBtn').addEventListener('click', () => this.showMyBookings());
        
        // Back buttons
        document.getElementById('backToMovies').addEventListener('click', () => this.showMoviesSection());
        document.getElementById('backToShows').addEventListener('click', () => this.showShowsSection());
        document.getElementById('backToMoviesFromBookings').addEventListener('click', () => this.showMoviesSection());
        
        // Forms
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm').addEventListener('submit', (e) => this.handleRegister(e));
        
        // Modal switches
        document.getElementById('switchToRegister').addEventListener('click', (e) => {
            e.preventDefault();
            this.closeModal(document.getElementById('loginModal'));
            this.showModal('registerModal');
        });
        document.getElementById('switchToLogin').addEventListener('click', (e) => {
            e.preventDefault();
            this.closeModal(document.getElementById('registerModal'));
            this.showModal('loginModal');
        });
        
        // Booking
        document.getElementById('confirmBooking').addEventListener('click', () => this.confirmBooking());
        
        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => this.closeModal(e.target.closest('.modal')));
        });
        
        // Close modal on outside click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeModal(modal);
            });
        });
    }

    checkAuthStatus() {
        if (this.token) {
            this.showUserMenu();
        } else {
            this.showAuthButtons();
        }
    }

    showUserMenu() {
        document.getElementById('authButtons').style.display = 'none';
        document.getElementById('userInfo').style.display = 'flex';
        
        try {
            const payload = JSON.parse(atob(this.token.split('.')[1]));
            document.getElementById('userGreeting').textContent = `Welcome, ${payload.username}!`;
        } catch (e) {
            console.error('Error decoding token:', e);
        }
    }

    showAuthButtons() {
        document.getElementById('authButtons').style.display = 'flex';
        document.getElementById('userInfo').style.display = 'none';
    }

    async loadMovies() {
        try {
            console.log('Loading movies from API...');
            const response = await fetch(`${this.apiBase}/movies/`, {
                headers: this.getAuthHeaders()
            });
            
            if (response.ok) {
                const data = await response.json();
                this.movies = data.results;
                console.log('Movies loaded from API:', this.movies.length);
            } else if (response.status === 401) {
                console.log('Not authenticated, using dummy data');
                this.movies = this.dummyMovies;
            } else {
                throw new Error('Failed to load movies from API');
            }
        } catch (error) {
            console.log('API failed, using dummy data:', error.message);
            this.movies = this.dummyMovies;
        }
        
        this.displayMovies();
        this.updateStats();
    }

    displayMovies() {
        const moviesGrid = document.getElementById('moviesGrid');
        moviesGrid.innerHTML = '';

        this.movies.forEach(movie => {
            const movieCard = this.createMovieCard(movie);
            moviesGrid.appendChild(movieCard);
        });
    }

    createMovieCard(movie) {
        const card = document.createElement('div');
        card.className = 'movie-card';
        
        const duration = this.formatDuration(movie.duration_minutes);
        const year = movie.year || new Date().getFullYear();
        const genre = movie.genre || 'Drama';
        const poster = movie.poster || '🎬';
        
        card.innerHTML = `
            <div class="movie-poster">
                ${poster}
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-duration">
                    <i class="fas fa-clock"></i>
                    ${duration} • ${year} • ${genre}
                </div>
                <div class="movie-actions">
                    <button class="btn btn-primary" onclick="app.viewShows(${movie.id}, '${movie.title.replace(/'/g, "\\'")}')">
                        <i class="fas fa-calendar-alt"></i> View Shows
                    </button>
                </div>
            </div>
        `;
        return card;
    }

    async viewShows(movieId, movieTitle) {
        try {
            console.log('Loading shows for movie:', movieId);
            const response = await fetch(`${this.apiBase}/movies/${movieId}/shows/`, {
                headers: this.getAuthHeaders()
            });
            
            if (response.ok) {
                const data = await response.json();
                this.shows = data.results;
                console.log('Shows loaded from API:', this.shows.length);
            } else {
                throw new Error('Failed to load shows from API');
            }
        } catch (error) {
            console.log('API failed, using dummy shows:', error.message);
            this.shows = this.generateDummyShows(movieId);
        }
        
        this.displayShows(movieTitle);
        this.showShowsSection();
    }

    generateDummyShows(movieId) {
        const screens = ['Screen A', 'Screen B', 'Screen C', 'Screen D'];
        const times = ['10:00', '13:30', '17:00', '20:30'];
        const shows = [];
        
        for (let day = 0; day < 3; day++) {
            const date = new Date();
            date.setDate(date.getDate() + day);
            
            screens.forEach(screen => {
                times.forEach(time => {
                    const [hour, minute] = time.split(':');
                    const showDate = new Date(date);
                    showDate.setHours(parseInt(hour), parseInt(minute), 0, 0);
                    
                    // Skip past shows
                    if (showDate < new Date()) return;
                    
                    const totalSeats = 50;
                    const bookedSeats = Math.floor(Math.random() * 20); // Random bookings
                    
                    shows.push({
                        id: shows.length + 1,
                        screen_name: screen,
                        date_time: showDate.toISOString(),
                        total_seats: totalSeats,
                        available_seats: totalSeats - bookedSeats
                    });
                });
            });
        }
        
        return shows;
    }

    displayShows(movieTitle) {
        const movie = this.movies.find(m => m.title === movieTitle);
        
        document.getElementById('movieTitle').textContent = `${movieTitle} - Show Times`;
        document.getElementById('movieDescription').textContent = movie?.description || 'Choose your preferred show time';
        
        const showsGrid = document.getElementById('showsGrid');
        showsGrid.innerHTML = '';

        if (this.shows.length === 0) {
            showsGrid.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No shows available for this movie.</p>';
            return;
        }

        this.shows.forEach(show => {
            const showCard = this.createShowCard(show, movieTitle);
            showsGrid.appendChild(showCard);
        });
    }

    createShowCard(show, movieTitle) {
        const card = document.createElement('div');
        card.className = 'show-card';
        
        const showDate = new Date(show.date_time);
        const timeString = showDate.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        });
        const dateString = showDate.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
        
        const availabilityPercentage = Math.round((show.available_seats / show.total_seats) * 100);
        const isAlmostFull = availabilityPercentage < 20;
        const isFull = availabilityPercentage === 0;
        
        card.innerHTML = `
            <div class="show-time">${timeString}</div>
            <p class="show-screen">${show.screen_name} • ${dateString}</p>
            <div class="seat-availability">
                <span class="available-count ${isAlmostFull ? 'warning' : ''} ${isFull ? 'full' : ''}">
                    ${show.available_seats} seats available
                    ${isAlmostFull ? ' (Almost Full!)' : ''}
                    ${isFull ? ' (Sold Out!)' : ''}
                </span>
                <button class="btn btn-primary" ${isFull ? 'disabled' : ''} onclick="app.startBooking(${show.id}, '${movieTitle.replace(/'/g, "\\'")}', '${show.screen_name}', '${show.date_time}', ${show.total_seats}, ${show.available_seats})">
                    ${isFull ? 'Sold Out' : 'Book Now'}
                </button>
            </div>
        `;
        return card;
    }

    startBooking(showId, movieTitle, screenName, dateTime, totalSeats, availableSeats) {
        this.currentShow = { id: showId, movieTitle, screenName, dateTime, totalSeats, availableSeats };
        this.selectedSeats = [];
        
        document.getElementById('bookingTitle').textContent = `Book Your Seat - ${movieTitle}`;
        document.getElementById('showMovieTitle').textContent = movieTitle;
        document.getElementById('showScreen').textContent = screenName;
        document.getElementById('showDateTime').textContent = new Date(dateTime).toLocaleString();
        document.getElementById('availableSeats').textContent = availableSeats;
        document.getElementById('totalSeats').textContent = totalSeats;
        document.getElementById('bookedSeats').textContent = totalSeats - availableSeats;
        
        this.generateSeatMap(totalSeats);
        this.updateSelectedSeats();
        this.showBookingSection();
    }

    generateSeatMap(totalSeats) {
        const seatMap = document.getElementById('seatMap');
        seatMap.innerHTML = '';
        
        const seatsPerRow = 10;
        const rows = Math.ceil(totalSeats / seatsPerRow);
        
        for (let row = 0; row < rows; row++) {
            for (let seat = 1; seat <= seatsPerRow; seat++) {
                const seatNumber = row * seatsPerRow + seat;
                if (seatNumber > totalSeats) break;
                
                const seatElement = document.createElement('div');
                seatElement.className = 'seat seat-available';
                seatElement.textContent = seatNumber;
                seatElement.onclick = () => this.toggleSeat(seatNumber);
                
                // Randomly mark some seats as booked for demo
                if (Math.random() < 0.3) {
                    seatElement.className = 'seat seat-booked';
                    seatElement.onclick = null;
                }
                
                seatMap.appendChild(seatElement);
            }
        }
    }

    toggleSeat(seatNumber) {
        const seatElement = document.querySelector(`.seat:nth-child(${seatNumber})`);
        const index = this.selectedSeats.indexOf(seatNumber);
        
        if (index > -1) {
            // Deselect seat
            this.selectedSeats.splice(index, 1);
            seatElement.className = 'seat seat-available';
        } else {
            // Select seat
            this.selectedSeats.push(seatNumber);
            seatElement.className = 'seat seat-selected';
        }
        
        this.updateSelectedSeats();
    }

    updateSelectedSeats() {
        const selectedSeatsList = document.getElementById('selectedSeatsList');
        const confirmBtn = document.getElementById('confirmBooking');
        const totalPrice = document.getElementById('totalPrice');
        
        if (this.selectedSeats.length === 0) {
            selectedSeatsList.innerHTML = '<p class="no-seats">No seats selected</p>';
            confirmBtn.disabled = true;
            totalPrice.textContent = '$0.00';
        } else {
            selectedSeatsList.innerHTML = this.selectedSeats.map(seat => 
                `<span class="selected-seat">Seat ${seat}</span>`
            ).join('');
            confirmBtn.disabled = false;
            const price = (this.selectedSeats.length * 12.99).toFixed(2);
            totalPrice.textContent = `$${price}`;
        }
    }

    async confirmBooking() {
        if (this.selectedSeats.length === 0) {
            this.showToast('Please select at least one seat', 'warning');
            return;
        }

        this.showLoading();
        try {
            // Simulate booking process
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            this.showToast(`Successfully booked ${this.selectedSeats.length} seat(s)!`, 'success');
            this.selectedSeats = [];
            this.showMoviesSection();
            
        } catch (error) {
            console.error('Booking error:', error);
            this.showToast('Booking failed. Please try again.', 'error');
        } finally {
            this.hideLoading();
        }
    }

    async showMyBookings() {
        try {
            if (this.token) {
                const response = await fetch(`${this.apiBase}/my-bookings/`, {
                    headers: this.getAuthHeaders()
                });
                
                if (response.ok) {
                    const data = await response.json();
                    this.displayBookings(data.results);
                } else {
                    throw new Error('Failed to load bookings');
                }
            } else {
                this.displayDummyBookings();
            }
        } catch (error) {
            console.log('Using dummy bookings:', error.message);
            this.displayDummyBookings();
        }
        
        this.showMyBookingsSection();
    }

    displayBookings(bookings) {
        const bookingsList = document.getElementById('bookingsList');
        bookingsList.innerHTML = '';

        if (bookings.length === 0) {
            bookingsList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); font-style: italic;">No bookings found</p>';
            return;
        }

        bookings.forEach(booking => {
            const bookingCard = this.createBookingCard(booking);
            bookingsList.appendChild(bookingCard);
        });
    }

    displayDummyBookings() {
        const dummyBookings = [
            {
                id: 1,
                show: {
                    movie: { title: 'The Dark Knight' },
                    screen_name: 'Screen A',
                    date_time: '2025-10-07T10:00:00Z'
                },
                seat_number: 15,
                status: 'booked',
                created_at: '2025-10-07T08:00:00Z'
            },
            {
                id: 2,
                show: {
                    movie: { title: 'Inception' },
                    screen_name: 'Screen B',
                    date_time: '2025-10-07T13:30:00Z'
                },
                seat_number: 8,
                status: 'booked',
                created_at: '2025-10-07T09:00:00Z'
            }
        ];
        
        this.displayBookings(dummyBookings);
    }

    createBookingCard(booking) {
        const card = document.createElement('div');
        card.className = 'booking-card';
        
        const showDate = new Date(booking.show.date_time);
        const dateString = showDate.toLocaleString();
        
        card.innerHTML = `
            <div class="booking-header-info">
                <div class="booking-movie">${booking.show.movie.title}</div>
                <div class="booking-status status-${booking.status}">
                    ${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </div>
            </div>
            <div class="booking-details">
                <p><strong>Screen:</strong> ${booking.show.screen_name}</p>
                <p><strong>Show Time:</strong> ${dateString}</p>
                <p><strong>Seat:</strong> ${booking.seat_number}</p>
                <p><strong>Booked On:</strong> ${new Date(booking.created_at).toLocaleString()}</p>
            </div>
            ${booking.status === 'booked' ? `
                <div class="booking-actions">
                    <button class="btn btn-cancel" onclick="app.cancelBooking(${booking.id})">
                        <i class="fas fa-times"></i> Cancel Booking
                    </button>
                </div>
            ` : ''}
        `;
        return card;
    }

    async cancelBooking(bookingId) {
        if (!confirm('Are you sure you want to cancel this booking?')) {
            return;
        }

        this.showLoading();
        try {
            if (this.token) {
                const response = await fetch(`${this.apiBase}/bookings/cancel/`, {
                    method: 'POST',
                    headers: {
                        ...this.getAuthHeaders(),
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ booking_id: bookingId })
                });

                if (response.ok) {
                    this.showToast('Booking cancelled successfully!', 'success');
                    this.showMyBookings();
                } else {
                    throw new Error('Cancellation failed');
                }
            } else {
                // Simulate cancellation
                await new Promise(resolve => setTimeout(resolve, 1000));
                this.showToast('Booking cancelled successfully!', 'success');
                this.showMyBookings();
            }
        } catch (error) {
            console.error('Cancellation error:', error);
            this.showToast('Cancellation failed. Please try again.', 'error');
        } finally {
            this.hideLoading();
        }
    }

    async handleLogin(e) {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;

        if (!username || !password) {
            this.showToast('Please enter both username and password', 'error');
            return;
        }

        this.showLoading();
        try {
            console.log('Attempting login for:', username);
            const response = await fetch(`${this.apiBase}/login/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            console.log('Login response status:', response.status);

            if (response.ok) {
                const data = await response.json();
                this.token = data.access;
                localStorage.setItem('token', this.token);
                this.closeModal(document.getElementById('loginModal'));
                this.checkAuthStatus();
                this.showToast('Login successful!', 'success');
                this.loadMovies();
            } else {
                const errorText = await response.text();
                console.error('Login error response:', errorText);
                let errorMessage = 'Login failed';
                try {
                    const errorData = JSON.parse(errorText);
                    errorMessage = errorData.detail || errorData.non_field_errors?.[0] || 'Login failed';
                } catch (e) {
                    errorMessage = errorText || 'Login failed';
                }
                this.showToast(errorMessage, 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showToast(`Network error: ${error.message}`, 'error');
        } finally {
            this.hideLoading();
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        const username = document.getElementById('registerUsername').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const passwordConfirm = document.getElementById('registerPasswordConfirm').value;

        if (!username || !email || !password || !passwordConfirm) {
            this.showToast('Please fill in all fields', 'error');
            return;
        }

        if (password !== passwordConfirm) {
            this.showToast('Passwords do not match', 'error');
            return;
        }

        if (password.length < 8) {
            this.showToast('Password must be at least 8 characters long', 'error');
            return;
        }

        this.showLoading();
        try {
            console.log('Attempting registration for:', username);
            const response = await fetch(`${this.apiBase}/signup/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    username, 
                    email, 
                    password, 
                    password_confirm: passwordConfirm 
                })
            });

            console.log('Registration response status:', response.status);

            if (response.ok) {
                this.closeModal(document.getElementById('registerModal'));
                this.showToast('Registration successful! Please login.', 'success');
                setTimeout(() => this.showModal('loginModal'), 1000);
            } else {
                const errorText = await response.text();
                console.error('Registration error response:', errorText);
                let errorMessage = 'Registration failed';
                try {
                    const errorData = JSON.parse(errorText);
                    if (errorData.username) {
                        errorMessage = `Username: ${errorData.username[0]}`;
                    } else if (errorData.email) {
                        errorMessage = `Email: ${errorData.email[0]}`;
                    } else if (errorData.password) {
                        errorMessage = `Password: ${errorData.password[0]}`;
                    } else {
                        errorMessage = errorData.detail || 'Registration failed';
                    }
                } catch (e) {
                    errorMessage = errorText || 'Registration failed';
                }
                this.showToast(errorMessage, 'error');
            }
        } catch (error) {
            console.error('Registration error:', error);
            this.showToast(`Network error: ${error.message}`, 'error');
        } finally {
            this.hideLoading();
        }
    }

    logout() {
        this.token = null;
        localStorage.removeItem('token');
        this.checkAuthStatus();
        this.showToast('Logged out successfully', 'success');
        this.showMoviesSection();
        this.loadMovies();
    }

    // Section navigation
    showMoviesSection() {
        document.querySelectorAll('section').forEach(section => {
            section.style.display = 'none';
        });
        document.querySelector('.movies-section').style.display = 'block';
    }

    showShowsSection() {
        document.querySelectorAll('section').forEach(section => {
            section.style.display = 'none';
        });
        document.querySelector('.shows-section').style.display = 'block';
    }

    showBookingSection() {
        document.querySelectorAll('section').forEach(section => {
            section.style.display = 'none';
        });
        document.querySelector('.booking-section').style.display = 'block';
    }

    showMyBookingsSection() {
        document.querySelectorAll('section').forEach(section => {
            section.style.display = 'none';
        });
        document.querySelector('.bookings-section').style.display = 'block';
    }

    // Utility methods
    showModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
    }

    closeModal(modal) {
        modal.style.display = 'none';
        modal.querySelector('form').reset();
    }

    showLoading() {
        // Show loading state
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(btn => btn.disabled = true);
    }

    hideLoading() {
        // Hide loading state
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(btn => btn.disabled = false);
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = type === 'success' ? 'fas fa-check-circle' : 
                    type === 'error' ? 'fas fa-exclamation-circle' : 
                    'fas fa-exclamation-triangle';
        
        toast.innerHTML = `
            <i class="${icon}"></i>
            <span>${message}</span>
        `;
        
        document.getElementById('toastContainer').appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 5000);
    }

    getAuthHeaders() {
        return this.token ? { 'Authorization': `Bearer ${this.token}` } : {};
    }

    formatDuration(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
    }

    updateStats() {
        document.getElementById('movieCount').textContent = this.movies.length;
        const totalShows = this.movies.length * 16; // Approximate shows per movie
        document.getElementById('showCount').textContent = totalShows;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new MovieBookingApp();
});
