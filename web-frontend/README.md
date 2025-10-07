# Movie Booking System - Interactive Frontend

A modern, responsive web frontend for the Movie Ticket Booking System built with HTML5, CSS3, and JavaScript.

## 🎨 Features

### ✨ **Interactive UI Components**
- **Modern Design**: Clean, professional interface with gradient backgrounds and smooth animations
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Real-time Updates**: Live seat availability and booking status updates
- **Toast Notifications**: User-friendly success/error messages
- **Loading States**: Smooth loading indicators for better UX

### 🎬 **Movie & Show Management**
- **Movie Gallery**: Beautiful card-based movie display with poster placeholders
- **Show Times**: Interactive show listings with real-time seat availability
- **Seat Selection**: Visual seat map with clickable seats and availability status
- **Booking History**: Complete booking management with cancellation options

### 🔐 **Authentication System**
- **User Registration**: Simple signup form with validation
- **Secure Login**: JWT token-based authentication
- **Session Management**: Persistent login state with automatic token refresh
- **Protected Routes**: Authentication-required sections

### 📱 **User Experience**
- **Intuitive Navigation**: Easy-to-use interface with clear navigation
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Dummy Data Fallback**: Works with sample data when API is unavailable
- **Mobile Optimized**: Touch-friendly interface for mobile devices

## 🚀 Quick Start

### Option 1: Use the Startup Script (Recommended)
```bash
cd /Users/kapilsharma/Desktop/assin
./start_servers.sh
```

This will start both the Django backend and frontend server automatically.

### Option 2: Manual Setup

1. **Start the Django Backend**:
   ```bash
   cd /Users/kapilsharma/Desktop/assin
   python3 manage.py runserver 8000
   ```

2. **Start the Frontend Server**:
   ```bash
   cd /Users/kapilsharma/Desktop/assin/web-frontend
   python3 server.py
   ```

3. **Access the Application**:
   - Frontend: http://localhost:8080
   - Backend API: http://localhost:8000/api
   - API Documentation: http://localhost:8000/swagger

## 🎯 User Journey

### 1. **Browse Movies**
- View all available movies in an attractive grid layout
- Each movie card shows title, duration, and a "View Shows" button

### 2. **Select Show Time**
- Choose from available show times for your selected movie
- See real-time seat availability for each show
- Click "Book Now" to proceed to seat selection

### 3. **Choose Your Seats**
- Interactive seat map with visual seat status:
  - 🟢 **Available** (Gray) - Click to select
  - 🔵 **Selected** (Blue) - Click to deselect
  - 🔴 **Booked** (Red) - Not available
- Select multiple seats for group bookings
- Real-time seat availability updates

### 4. **Confirm Booking**
- Review selected seats
- Click "Confirm Booking" to complete the transaction
- Receive confirmation with booking details

### 5. **Manage Bookings**
- View all your bookings in "My Bookings" section
- Cancel bookings (if allowed by business rules)
- See booking history and status

## 🎨 Design Features

### **Color Scheme**
- **Primary**: Purple gradient (#667eea to #764ba2)
- **Success**: Green (#38a169)
- **Error**: Red (#e53e3e)
- **Warning**: Orange (#dd6b20)
- **Neutral**: Gray tones for backgrounds and text

### **Typography**
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Responsive**: Scales appropriately across devices

### **Animations**
- **Hover Effects**: Subtle lift animations on cards
- **Loading Spinner**: Smooth rotating animation
- **Toast Notifications**: Slide-in animations
- **Modal Transitions**: Smooth fade and slide effects

## 📱 Responsive Design

### **Breakpoints**
- **Desktop**: 1200px+ (Full layout)
- **Tablet**: 768px - 1199px (Adjusted grid)
- **Mobile**: < 768px (Single column, touch-optimized)

### **Mobile Optimizations**
- Touch-friendly buttons and seat selection
- Optimized seat map for smaller screens
- Simplified navigation for mobile users
- Responsive typography and spacing

## 🔧 Technical Features

### **API Integration**
- RESTful API communication with Django backend
- JWT token authentication
- Error handling and fallback to dummy data
- CORS-enabled for cross-origin requests

### **State Management**
- Client-side state management with JavaScript classes
- Persistent authentication state with localStorage
- Real-time UI updates based on API responses

### **Performance**
- Optimized CSS with minimal external dependencies
- Efficient DOM manipulation
- Lazy loading of components
- Responsive images and icons

## 🎭 Dummy Data

The frontend includes comprehensive dummy data for demonstration:

### **Sample Movies**
- The Dark Knight (152 min)
- Inception (148 min)
- Interstellar (169 min)
- The Matrix (136 min)
- Avatar (162 min)
- Titanic (194 min)

### **Sample Shows**
- Multiple show times across 4 screens
- Various seat availability scenarios
- Realistic booking data

### **Sample Bookings**
- Example user bookings with different statuses
- Booking history with timestamps
- Cancellation examples

## 🛠️ Customization

### **Styling**
- Modify `styles.css` for design changes
- CSS custom properties for easy theme updates
- Responsive breakpoints can be adjusted

### **Functionality**
- Extend `script.js` for additional features
- Add new API endpoints in the `MovieBookingApp` class
- Customize dummy data in respective methods

### **Configuration**
- Update API base URL in `script.js`
- Modify server port in `server.py`
- Adjust CORS settings in Django backend

## 🐛 Troubleshooting

### **Common Issues**

1. **CORS Errors**:
   - Ensure Django CORS headers are properly configured
   - Check that `django-cors-headers` is installed

2. **API Connection Issues**:
   - Verify Django server is running on port 8000
   - Check browser console for network errors
   - Frontend will fallback to dummy data if API is unavailable

3. **Authentication Issues**:
   - Clear browser localStorage if login problems persist
   - Check JWT token expiration (60 minutes default)

4. **Port Conflicts**:
   - Change ports in `server.py` and `start_servers.sh` if needed
   - Update API URL in `script.js` if backend port changes

## 📊 Browser Support

- **Chrome**: 80+
- **Firefox**: 75+
- **Safari**: 13+
- **Edge**: 80+
- **Mobile Browsers**: iOS Safari 13+, Chrome Mobile 80+

## 🔮 Future Enhancements

- **Payment Integration**: Add payment gateway for ticket purchases
- **User Profiles**: Extended user management and preferences
- **Reviews & Ratings**: Movie review system
- **Notifications**: Push notifications for booking confirmations
- **Offline Support**: Service worker for offline functionality
- **Advanced Search**: Filter movies by genre, rating, etc.
- **Social Features**: Share bookings, recommend movies

## 📝 Development Notes

- **No Build Process**: Pure HTML/CSS/JS for simplicity
- **Modular Design**: Easy to extend and maintain
- **API-First**: Designed to work with any REST API
- **Mobile-First**: Responsive design principles
- **Accessibility**: Semantic HTML and keyboard navigation support

---

**Enjoy your movie booking experience! 🎬🎫**
