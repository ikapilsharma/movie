// Movie Booking System Frontend
class MovieBookingApp {
    constructor() {
        this.apiBase = 'http://localhost:8000/api';
        this.token = localStorage.getItem('token');
        this.currentUser = null;
        this.selectedSeats = [];
        this.currentShow = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAuthStatus();
        this.loadMovies();
    }

    setupEventListeners() {
        // Navigation buttons
        document.getElementById('loginBtn').addEventListener('click', () => this.showModal('loginModal'));
        document.getElementById('registerBtn').addEventListener('click', () => this.showModal('registerModal'));
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
        
        // Back buttons
        document.getElementById('backToMovies').addEventListener('click', () => this.showMoviesSection());
        document.getElementById('backToShows').addEventListener('click', () => this.showShowsSection());
        document.getElementById('backToMoviesFromBookings').addEventListener('click', () => this.showMoviesSection());
        
        // Forms
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm').addEventListener('submit', (e) => this.handleRegister(e));
        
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
            this.addMyBookingsButton();
        } else {
            this.showAuthButtons();
        }
    }

    showUserMenu() {
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('registerBtn').style.display = 'none';
        document.getElementById('userMenu').style.display = 'flex';
        
        // Get username from token (simple decode)
        try {
            const payload = JSON.parse(atob(this.token.split('.')[1]));
            document.getElementById('userName').textContent = payload.username;
        } catch (e) {
            console.error('Error decoding token:', e);
        }
    }

    showAuthButtons() {
        document.getElementById('loginBtn').style.display = 'block';
        document.getElementById('registerBtn').style.display = 'block';
        document.getElementById('userMenu').style.display = 'none';
    }

    addMyBookingsButton() {
        const navLinks = document.querySelector('.nav-links');
        if (!document.getElementById('myBookingsBtn')) {
            const myBookingsBtn = document.createElement('button');
            myBookingsBtn.id = 'myBookingsBtn';
            myBookingsBtn.className = 'btn btn-outline';
            myBookingsBtn.innerHTML = '<i class="fas fa-ticket-alt"></i> My Bookings';
            myBookingsBtn.addEventListener('click', () => this.showMyBookings());
            
            const userMenu = document.getElementById('userMenu');
            navLinks.insertBefore(myBookingsBtn, userMenu);
        }
    }

    async loadMovies() {
        this.showLoading();
        try {
            const response = await fetch(`${this.apiBase}/movies/`, {
                headers: this.getAuthHeaders()
            });
            
            if (response.ok) {
                const data = await response.json();
                this.displayMovies(data.results);
            } else if (response.status === 401) {
                this.showToast('Please login to view movies', 'warning');
            } else {
                throw new Error('Failed to load movies');
            }
        } catch (error) {
            console.error('Error loading movies:', error);
            this.showToast('Failed to load movies. Using dummy data.', 'warning');
            this.displayDummyMovies();
        } finally {
            this.hideLoading();
        }
    }

    displayMovies(movies) {
        const moviesGrid = document.getElementById('moviesGrid');
        moviesGrid.innerHTML = '';

        movies.forEach(movie => {
            const movieCard = this.createMovieCard(movie);
            moviesGrid.appendChild(movieCard);
        });
    }

    displayDummyMovies() {
        const dummyMovies = [
            { id: 1, title: 'The Dark Knight', duration_minutes: 152 },
            { id: 2, title: 'Inception', duration_minutes: 148 },
            { id: 3, title: 'Interstellar', duration_minutes: 169 },
            { id: 4, title: 'The Matrix', duration_minutes: 136 },
            { id: 5, title: 'Avatar', duration_minutes: 162 },
            { id: 6, title: 'Titanic', duration_minutes: 194 }
        ];
        
        this.displayMovies(dummyMovies);
    }

    createMovieCard(movie) {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <div class="movie-poster">
                <i class="fas fa-film"></i>
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-duration">${movie.duration_minutes} minutes</p>
                <div class="movie-actions">
                    <button class="btn btn-primary" onclick="app.viewShows(${movie.id}, '${movie.title}')">
                        <i class="fas fa-calendar-alt"></i> View Shows
                    </button>
                </div>
            </div>
        `;
        return card;
    }

    async viewShows(movieId, movieTitle) {
        this.showLoading();
        try {
            const response = await fetch(`${this.apiBase}/movies/${movieId}/shows/`, {
                headers: this.getAuthHeaders()
            });
            
            if (response.ok) {
                const data = await response.json();
                this.displayShows(data.results, movieTitle);
                this.showShowsSection();
            } else {
                throw new Error('Failed to load shows');
            }
        } catch (error) {
            console.error('Error loading shows:', error);
            this.showToast('Failed to load shows. Using dummy data.', 'warning');
            this.displayDummyShows(movieTitle);
            this.showShowsSection();
        } finally {
            this.hideLoading();
        }
    }

    displayShows(shows, movieTitle) {
        document.getElementById('movieTitle').textContent = `${movieTitle} - Shows`;
        const showsGrid = document.getElementById('showsGrid');
        showsGrid.innerHTML = '';

        shows.forEach(show => {
            const showCard = this.createShowCard(show, movieTitle);
            showsGrid.appendChild(showCard);
        });
    }

    displayDummyShows(movieTitle) {
        const dummyShows = [
            { id: 1, screen_name: 'Screen A', date_time: '2025-10-07T10:00:00Z', total_seats: 50, available_seats: 45 },
            { id: 2, screen_name: 'Screen B', date_time: '2025-10-07T13:30:00Z', total_seats: 50, available_seats: 32 },
            { id: 3, screen_name: 'Screen C', date_time: '2025-10-07T17:00:00Z', total_seats: 50, available_seats: 50 },
            { id: 4, screen_name: 'Screen D', date_time: '2025-10-07T20:30:00Z', total_seats: 50, available_seats: 28 }
        ];
        
        this.displayShows(dummyShows, movieTitle);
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
        
        card.innerHTML = `
            <div class="show-time">${timeString}</div>
            <p class="show-screen">${show.screen_name}</p>
            <div class="seat-availability">
                <span class="available-count">${show.available_seats} seats available</span>
                <button class="btn btn-primary" onclick="app.startBooking(${show.id}, '${movieTitle}', '${show.screen_name}', '${show.date_time}', ${show.total_seats}, ${show.available_seats})">
                    Book Now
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
        document.getElementById('showDetails').textContent = `${screenName} • ${new Date(dateTime).toLocaleString()}`;
        document.getElementById('availableSeats').textContent = `${availableSeats} Available`;
        document.getElementById('totalSeats').textContent = `${totalSeats} Total`;
        
        this.generateSeatMap(totalSeats);
        this.updateSelectedSeats();
        this.showBookingSection();
    }

    generateSeatMap(totalSeats) {
        const seatMap = document.getElementById('seatMap');
        seatMap.innerHTML = '';
        
        // Generate seats (assuming 10 seats per row)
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
        
        if (this.selectedSeats.length === 0) {
            selectedSeatsList.innerHTML = '<p style="color: #718096; font-style: italic;">No seats selected</p>';
            confirmBtn.disabled = true;
        } else {
            selectedSeatsList.innerHTML = this.selectedSeats.map(seat => 
                `<span class="selected-seat">Seat ${seat}</span>`
            ).join('');
            confirmBtn.disabled = false;
        }
    }

    async confirmBooking() {
        if (this.selectedSeats.length === 0) {
            this.showToast('Please select at least one seat', 'warning');
            return;
        }

        this.showLoading();
        try {
            // Book each selected seat
            const bookings = [];
            for (const seatNumber of this.selectedSeats) {
                const response = await fetch(`${this.apiBase}/shows/${this.currentShow.id}/book/`, {
                    method: 'POST',
                    headers: {
                        ...this.getAuthHeaders(),
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ seat_number: seatNumber })
                });

                if (response.ok) {
                    const booking = await response.json();
                    bookings.push(booking);
                } else {
                    const error = await response.json();
                    throw new Error(error.error || 'Booking failed');
                }
            }

            this.showToast(`Successfully booked ${bookings.length} seat(s)!`, 'success');
            this.selectedSeats = [];
            this.showMoviesSection();
            
        } catch (error) {
            console.error('Booking error:', error);
            this.showToast(error.message || 'Booking failed', 'error');
        } finally {
            this.hideLoading();
        }
    }

    async showMyBookings() {
        this.showLoading();
        try {
            const response = await fetch(`${this.apiBase}/my-bookings/`, {
                headers: this.getAuthHeaders()
            });
            
            if (response.ok) {
                const data = await response.json();
                this.displayBookings(data.results);
                this.showMyBookingsSection();
            } else {
                throw new Error('Failed to load bookings');
            }
        } catch (error) {
            console.error('Error loading bookings:', error);
            this.showToast('Failed to load bookings. Using dummy data.', 'warning');
            this.displayDummyBookings();
            this.showMyBookingsSection();
        } finally {
            this.hideLoading();
        }
    }

    displayBookings(bookings) {
        const bookingsList = document.getElementById('bookingsList');
        bookingsList.innerHTML = '';

        if (bookings.length === 0) {
            bookingsList.innerHTML = '<p style="text-align: center; color: #718096; font-style: italic;">No bookings found</p>';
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
                this.showMyBookings(); // Refresh bookings
            } else {
                const error = await response.json();
                throw new Error(error.error || 'Cancellation failed');
            }
        } catch (error) {
            console.error('Cancellation error:', error);
            this.showToast(error.message || 'Cancellation failed', 'error');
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
        document.getElementById('loadingSpinner').style.display = 'flex';
    }

    hideLoading() {
        document.getElementById('loadingSpinner').style.display = 'none';
    }

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        document.getElementById('toastContainer').appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 5000);
    }

    getAuthHeaders() {
        return this.token ? { 'Authorization': `Bearer ${this.token}` } : {};
    }
}

// Initialize the app
const app = new MovieBookingApp();
