# 🎬 Movie Ticket Booking System

A complete full-stack movie ticket booking application with Django REST API backend and interactive HTML/CSS/JavaScript frontend. Features JWT authentication, real-time seat booking, responsive design, and comprehensive movie management.

## 🚀 Features

### Backend Features
- **User Authentication**: JWT-based authentication with signup and login
- **Movie Management**: List all available movies with details
- **Show Management**: View shows for specific movies with seat availability
- **Seat Booking**: Book seats with double-booking and overbooking prevention
- **Booking Management**: View user bookings and cancel existing bookings
- **API Documentation**: Interactive Swagger UI documentation
- **Business Logic**: Comprehensive validation and error handling

### Frontend Features
- **🎨 Modern UI**: Beautiful, responsive design with gradient backgrounds and smooth animations
- **📱 Mobile Optimized**: Touch-friendly interface that works on all devices
- **🎬 Interactive Movie Gallery**: Card-based movie display with hover effects and movie details
- **🎫 Visual Seat Selection**: Interactive seat map with real-time availability and color coding
- **🔐 Authentication UI**: Seamless login/register experience with JWT tokens
- **📊 Real-time Updates**: Live seat availability and booking status updates
- **🎭 Dummy Data Fallback**: Works with realistic sample data when API is unavailable
- **🔔 Toast Notifications**: User-friendly success/error messages with animations
- **📱 Progressive Web App**: Fast loading with offline capabilities
- **🎭 Rich Movie Data**: 8 popular movies with genres, descriptions, directors, and cast
- **💰 Dynamic Pricing**: Real-time price calculation ($12.99 per seat)
- **📋 Booking Management**: Complete booking history with cancellation options

## 🛠 Tech Stack

### Backend
- **Framework**: Django 5.2.7, Django REST Framework 3.16.1
- **Authentication**: JWT (djangorestframework-simplejwt 5.5.1)
- **Documentation**: drf-spectacular 0.28.0 (Swagger/OpenAPI)
- **CORS**: django-cors-headers 4.9.0
- **Database**: SQLite (development)

### Frontend
- **Core**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Styling**: Modern CSS with Flexbox, Grid, and CSS Variables
- **Icons**: Font Awesome 6.4.0
- **Fonts**: Google Fonts (Poppins)
- **Server**: Python HTTP Server with CORS support
- **Design**: Responsive design with mobile-first approach

## 📋 Prerequisites

- Python 3.8+
- pip (Python package manager)

## 🚀 Quick Start

### Option 1: Complete Setup with Frontend (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd movie-booking-system

# Create virtual environment (recommended)
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Database Setup
python manage.py migrate
python manage.py populate_sample_data

# Start both backend and frontend servers
./start_servers.sh
```

**Access Points:**
- 🎨 **Interactive Frontend**: http://localhost:8080
- 🔧 **Backend API**: http://localhost:8000/api
- 📚 **API Documentation**: http://localhost:8000/swagger
- 🔧 **Admin Panel**: http://localhost:8000/admin

### Option 2: Manual Server Setup

```bash
# Start Django backend
cd /path/to/movie-booking-system
python3 manage.py runserver 8000 &

# Start frontend server (in another terminal)
cd /path/to/movie-booking-system/web-frontend
python3 server.py &
```

### Option 3: Backend Only

```bash
# Setup (same as above)
pip install -r requirements.txt
python manage.py migrate
python manage.py populate_sample_data

# Start only the backend
python manage.py runserver
```

The API will be available at `http://localhost:8000/`

## 🎨 Frontend Application

### Interactive Features
The frontend provides a complete movie booking experience with:

- **🎬 Movie Gallery**: Browse 8 popular movies with detailed information
- **🎫 Seat Selection**: Interactive seat map with real-time availability
- **💰 Dynamic Pricing**: Real-time price calculation ($12.99 per seat)
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **🔔 Live Notifications**: Toast messages for all user actions
- **🎭 Rich Data**: Movies include genres, descriptions, directors, and cast

### Demo Movies Included
1. **The Dark Knight** (Action/Crime/Drama) - 152 min
2. **Inception** (Action/Sci-Fi/Thriller) - 148 min
3. **Interstellar** (Adventure/Drama/Sci-Fi) - 169 min
4. **The Matrix** (Action/Sci-Fi) - 136 min
5. **Pulp Fiction** (Crime/Drama) - 154 min
6. **The Godfather** (Crime/Drama) - 175 min
7. **Avatar** (Action/Adventure/Fantasy) - 162 min
8. **Titanic** (Drama/Romance) - 194 min

### User Journey
1. **Browse Movies** → Beautiful cards with hover effects
2. **View Shows** → Multiple time slots across 4 screens
3. **Select Seats** → Interactive 50-seat map with color coding
4. **Confirm Booking** → Real-time pricing and confirmation
5. **Manage Bookings** → View and cancel existing bookings

## 📚 API Documentation

### Swagger UI
Visit `http://localhost:8000/swagger/` for interactive API documentation with:
- Complete endpoint documentation
- JWT authentication setup
- Request/response schemas
- Interactive testing interface

### ReDoc
Visit `http://localhost:8000/redoc/` for alternative documentation format.

## 🎯 Quick Demo

### Test Credentials (Ready to Use)
- **Username**: `testuser`
- **Password**: `testpass123`

### Demo Steps
1. **Open**: http://localhost:8080
2. **Login**: Use test credentials above
3. **Browse**: Click "View Shows" on any movie
4. **Book**: Click "Book Now" on any show
5. **Select**: Click on available seats (gray seats)
6. **Confirm**: Click "Confirm Booking"
7. **View**: Click "My Bookings" to see your tickets

### Create New Account
- Click "Register" button
- Fill in your details (password must be 8+ characters)
- Login with your new credentials

## 🔐 Authentication

The system uses JWT (JSON Web Token) authentication with a seamless frontend experience:

### Frontend Authentication
- **Registration**: Beautiful modal with validation
- **Login**: Secure token-based authentication
- **Session Management**: Automatic token storage and refresh
- **User Dashboard**: Personalized booking management

### API Authentication (for developers)

#### 1. Register a New User

```bash
curl -X POST http://localhost:8000/api/signup/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "your_username",
    "email": "your_email@example.com",
    "password": "your_password",
    "password_confirm": "your_password"
  }'
```

#### 2. Login to Get JWT Token

```bash
curl -X POST http://localhost:8000/api/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "your_username",
    "password": "your_password"
  }'
```

Response will include:
```json
{
  "refresh": "your_refresh_token",
  "access": "your_access_token"
}
```

#### 3. Use JWT Token in API Requests

```bash
curl -X GET http://localhost:8000/api/movies/ \
  -H "Authorization: Bearer your_access_token"
```

## 📡 API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required | Frontend Equivalent |
|--------|----------|-------------|---------------|-------------------|
| POST | `/api/signup/` | Register a new user | No | Register modal |
| POST | `/api/login/` | Authenticate and get JWT token | No | Login modal |

### Movie Endpoints

| Method | Endpoint | Description | Auth Required | Frontend Equivalent |
|--------|----------|-------------|---------------|-------------------|
| GET | `/api/movies/` | List all movies with details | Yes | Movie gallery |
| GET | `/api/movies/{id}/shows/` | List shows for a specific movie | Yes | Show times page |

### Show Endpoints

| Method | Endpoint | Description | Auth Required | Frontend Equivalent |
|--------|----------|-------------|---------------|-------------------|
| GET | `/api/shows/{id}/` | Get detailed show information | Yes | Show details |
| POST | `/api/shows/{id}/book/` | Book a seat for a show | Yes | Seat booking form |

### Booking Endpoints

| Method | Endpoint | Description | Auth Required | Frontend Equivalent |
|--------|----------|-------------|---------------|-------------------|
| GET | `/api/my-bookings/` | List user's bookings | Yes | My Bookings page |
| POST | `/api/bookings/cancel/` | Cancel a booking | Yes | Cancel booking button |

### Additional Endpoints

| Method | Endpoint | Description | Auth Required | Frontend Equivalent |
|--------|----------|-------------|---------------|-------------------|
| GET | `/swagger/` | Interactive API documentation | No | API docs link |
| GET | `/admin/` | Django admin interface | Yes | Admin access |

## 🔄 API Usage Examples

### Frontend vs API Usage

#### Using the Frontend (Recommended)
The frontend provides a complete user experience:
1. **Browse Movies**: Click on movie cards to see details
2. **View Shows**: Click "View Shows" to see available times
3. **Book Seats**: Click "Book Now" and select seats visually
4. **Confirm Booking**: Review and confirm your selection
5. **Manage Bookings**: View and cancel bookings in "My Bookings"

#### Using the API Directly (for developers)

##### 1. Get available movies:
```bash
curl -X GET http://localhost:8000/api/movies/ \
  -H "Authorization: Bearer your_access_token"
```

##### 2. Get shows for a movie:
```bash
curl -X GET http://localhost:8000/api/movies/1/shows/ \
  -H "Authorization: Bearer your_access_token"
```

##### 3. Book a seat:
```bash
curl -X POST http://localhost:8000/api/shows/1/book/ \
  -H "Authorization: Bearer your_access_token" \
  -H "Content-Type: application/json" \
  -d '{"seat_number": 5}'
```

##### 4. View your bookings:
```bash
curl -X GET http://localhost:8000/api/my-bookings/ \
  -H "Authorization: Bearer your_access_token"
```

##### 5. Cancel a booking:
```bash
curl -X POST http://localhost:8000/api/bookings/cancel/ \
  -H "Authorization: Bearer your_access_token" \
  -H "Content-Type: application/json" \
  -d '{"booking_id": 1}'
```

## 🛡️ Business Rules & Validation

### Booking Constraints

1. **Double Booking Prevention**: A seat cannot be booked twice for the same show
2. **Overbooking Prevention**: Bookings cannot exceed the show's total seat capacity
3. **Seat Range Validation**: Seat numbers must be within the valid range (1 to total_seats)
4. **User Ownership**: Users can only cancel their own bookings
5. **Atomic Operations**: All booking operations use database transactions to prevent race conditions

### Error Handling

The API provides comprehensive error handling with meaningful error messages:

- **400 Bad Request**: Invalid data, business rule violations
- **401 Unauthorized**: Invalid or missing JWT token
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server-side errors

## 🗄️ Database Schema

### Models

- **Movie**: Stores movie information (title, duration)
- **Show**: Represents a movie screening (movie, screen, datetime, total seats)
- **Booking**: Tracks seat bookings (user, show, seat number, status)

### Key Constraints

- Unique constraint on `(show, seat_number)` prevents double booking
- Unique constraint on `(screen_name, date_time)` prevents screen conflicts
- Foreign key relationships ensure data integrity

## 🧪 Testing the API

### Using Swagger UI

1. Visit `http://localhost:8000/swagger/`
2. Click "Authorize" and enter your JWT token
3. Test endpoints directly from the interface

### Using cURL

See the examples above for complete cURL commands.

### Sample Data

The system comes with pre-populated sample data:
- 8 popular movies
- Multiple shows across 4 screens
- Shows scheduled for the next 3 days
- 50 seats per show

## 🚀 Production Deployment

### Environment Variables

Set these environment variables for production:

```bash
export SECRET_KEY="your-secret-key"
export DEBUG=False
export ALLOWED_HOSTS="your-domain.com"
export DATABASE_URL="your-database-url"
```

### Database

For production, consider using PostgreSQL:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'your_db_name',
        'USER': 'your_db_user',
        'PASSWORD': 'your_db_password',
        'HOST': 'your_db_host',
        'PORT': '5432',
    }
}
```

## 🔧 Development

### Project Structure

```
movie_booking_system/
├── booking/                    # Django backend app
│   ├── models.py              # Database models (Movie, Show, Booking)
│   ├── serializers.py         # API serializers with validation
│   ├── views.py               # API views with business logic
│   ├── urls.py                # URL routing
│   ├── admin.py               # Django admin configuration
│   └── management/commands/
│       └── populate_sample_data.py
├── movie_booking_system/      # Django project settings
│   ├── settings.py            # CORS, JWT, DRF configuration
│   ├── urls.py                # Main URL routing
│   └── wsgi.py
├── web-frontend/              # Interactive frontend
│   ├── index.html             # Main application page
│   ├── styles.css             # Modern CSS with animations
│   ├── app.js                 # Frontend JavaScript application
│   ├── server.py              # Python HTTP server
│   ├── debug.html             # Debug/testing page
│   └── README.md              # Frontend documentation
├── frontend/                  # React project (alternative)
├── requirements.txt           # Python dependencies
├── start_servers.sh           # Startup script for both servers
├── QUICK_START.md            # Quick start guide
├── TROUBLESHOOTING.md        # Troubleshooting guide
└── README.md                 # This file
```

### Adding New Features

1. **Models**: Add new models in `booking/models.py`
2. **Serializers**: Create serializers in `booking/serializers.py`
3. **Views**: Implement views in `booking/views.py`
4. **URLs**: Add URL patterns in `booking/urls.py`
5. **Migrations**: Run `python manage.py makemigrations` and `python manage.py migrate`

## 📝 API Response Examples

### Successful Booking Response

```json
{
  "id": 1,
  "user": "testuser",
  "show": {
    "id": 17,
    "movie": {
      "id": 9,
      "title": "The Dark Knight",
      "duration_minutes": 152
    },
    "screen_name": "Screen A",
    "date_time": "2025-10-07T10:00:00Z",
    "total_seats": 50,
    "available_seats": 49
  },
  "seat_number": 1,
  "status": "booked",
  "created_at": "2025-10-07T08:44:00.941131Z"
}
```

### Error Response

```json
{
  "error": "Seat 1 is already booked"
}
```

## 🛠️ Troubleshooting

### Common Issues and Solutions

#### **Frontend Not Loading**
- **Check servers**: Ensure both Django (8000) and frontend (8080) are running
- **Clear browser cache**: Hard refresh (Ctrl+F5 or Cmd+Shift+R)
- **Check console**: Press F12 → Console tab for errors

#### **Authentication Issues**
- **Clear storage**: F12 → Application → Storage → Clear Storage
- **Use test credentials**: Username: `testuser`, Password: `testpass123`
- **Check token**: Verify JWT token in localStorage

#### **API Connection Issues**
- **CORS errors**: Ensure `django-cors-headers` is installed
- **Port conflicts**: Check if ports 8000/8080 are available
- **Backend down**: Restart Django server with `python manage.py runserver 8000`

#### **Database Issues**
- **Reset database**: Delete `db.sqlite3` and run migrations
- **Sample data**: Run `python manage.py populate_sample_data`

### Debug Tools

#### **Debug Page**
Visit `http://localhost:8080/debug.html` for:
- Backend connection testing
- API endpoint testing
- Authentication testing
- Error diagnosis

#### **Browser Developer Tools**
- **Console**: JavaScript errors and API responses
- **Network**: HTTP request/response details
- **Application**: Local storage and session data

### Getting Help

1. **Check logs**: Django server console for backend errors
2. **Use debug page**: http://localhost:8080/debug.html
3. **Clear storage**: Reset browser data
4. **Restart servers**: Use `./start_servers.sh`
5. **Check documentation**: Review this README and troubleshooting guide

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions, please open an issue in the repository or contact the development team.

## 🎉 Success Metrics

This Movie Booking System demonstrates:

- ✅ **Complete Full-Stack Application**: Django REST API + Interactive Frontend
- ✅ **Modern Web Development**: JWT authentication, responsive design, real-time updates
- ✅ **Business Logic Implementation**: Double-booking prevention, seat validation, user management
- ✅ **User Experience**: Beautiful UI, smooth animations, mobile optimization
- ✅ **Developer Experience**: Comprehensive documentation, debug tools, easy setup
- ✅ **Production Ready**: Error handling, validation, security best practices

## 📊 System Overview

- **🎬 Movies**: 8 popular films with complete metadata
- **🎫 Shows**: Multiple time slots across 4 screens for 3 days
- **💺 Seats**: 50 seats per show with real-time availability
- **👥 Users**: JWT-based authentication with booking management
- **📱 Devices**: Responsive design for desktop, tablet, and mobile
- **🔧 APIs**: 8 RESTful endpoints with comprehensive documentation

## 🚀 Ready to Demo

Your Movie Booking System is fully operational with:
- **Backend**: Django REST API with JWT authentication
- **Frontend**: Interactive HTML/CSS/JavaScript application
- **Data**: Realistic movie and show information
- **Features**: Complete booking flow with seat selection
- **Documentation**: Comprehensive guides and troubleshooting

**Start exploring at: http://localhost:8080**

---

**🎬 Happy Movie Booking! 🎫**
