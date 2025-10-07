# 🎬 Movie Ticket Booking System - Live Demo

## 🚀 System Status
✅ **Backend Server**: Running on http://localhost:8000  
✅ **Frontend Server**: Running on http://localhost:8080  
✅ **Database**: Populated with sample data  
✅ **CORS**: Configured for frontend-backend communication  

## 🎯 Demo Walkthrough

### 1. **Access the Frontend**
Open your browser and go to: **http://localhost:8080**

You'll see the beautiful Movie Booking System homepage with:
- Modern gradient header with navigation
- Hero section with call-to-action
- Movie gallery with sample movies

### 2. **User Registration & Login**
1. Click **"Register"** to create a new account
2. Fill in the registration form:
   - Username: `demo_user`
   - Email: `demo@example.com`
   - Password: `demo123456`
   - Confirm Password: `demo123456`
3. Click **"Register"**
4. After successful registration, login with your credentials

### 3. **Browse Movies**
After login, you'll see:
- **8 sample movies** with beautiful card layouts
- Each movie shows title, duration, and "View Shows" button
- Hover effects and smooth animations

### 4. **View Show Times**
1. Click **"View Shows"** on any movie (e.g., "The Dark Knight")
2. You'll see multiple show times across different screens:
   - Screen A, B, C, D
   - Various time slots (10:00 AM, 1:30 PM, 5:00 PM, 8:30 PM)
   - Real-time seat availability for each show

### 5. **Book Seats**
1. Click **"Book Now"** on any available show
2. You'll see the interactive seat selection interface:
   - Visual seat map with 50 seats arranged in rows
   - Color-coded seats:
     - 🟢 **Gray**: Available seats
     - 🔵 **Blue**: Selected seats
     - 🔴 **Red**: Already booked seats
3. Click on available seats to select them
4. Selected seats appear in the right panel
5. Click **"Confirm Booking"** to complete the transaction

### 6. **View Your Bookings**
1. Click **"My Bookings"** in the navigation
2. See all your bookings with:
   - Movie title and show details
   - Seat numbers and booking status
   - Option to cancel bookings

### 7. **API Documentation**
Visit **http://localhost:8000/swagger/** to see:
- Complete API documentation
- Interactive endpoint testing
- JWT authentication setup
- Request/response schemas

## 🎭 Dummy Data Features

The system includes comprehensive dummy data for demonstration:

### **Sample Movies**
- The Dark Knight (152 min)
- Inception (148 min)
- Interstellar (169 min)
- The Matrix (136 min)
- Pulp Fiction (154 min)
- The Godfather (175 min)
- Avatar (162 min)
- Titanic (194 min)

### **Sample Shows**
- Multiple shows per movie
- 4 different screens (A, B, C, D)
- Shows scheduled for next 3 days
- 50 seats per show
- Realistic availability patterns

### **Sample Bookings**
- Example user bookings
- Different booking statuses
- Booking history with timestamps

## 🔧 Technical Features Demonstrated

### **Frontend Features**
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile
- ✅ **Modern UI**: Gradient backgrounds, smooth animations, hover effects
- ✅ **Interactive Elements**: Clickable seats, modal dialogs, toast notifications
- ✅ **Real-time Updates**: Live seat availability and booking status
- ✅ **Error Handling**: Graceful fallback to dummy data when API is unavailable
- ✅ **Authentication**: JWT token management with persistent login

### **Backend Features**
- ✅ **RESTful API**: Complete CRUD operations for movies, shows, and bookings
- ✅ **JWT Authentication**: Secure token-based authentication
- ✅ **Business Logic**: Double-booking prevention, seat validation, user ownership
- ✅ **Database Constraints**: Unique constraints and foreign key relationships
- ✅ **API Documentation**: Auto-generated Swagger documentation
- ✅ **CORS Support**: Cross-origin requests enabled for frontend

### **Business Rules Enforced**
- ✅ **No Double Booking**: Same seat cannot be booked twice
- ✅ **No Overbooking**: Bookings cannot exceed total seats
- ✅ **User Isolation**: Users can only see/cancel their own bookings
- ✅ **Seat Validation**: Seat numbers must be within valid range
- ✅ **Atomic Operations**: Database transactions prevent race conditions

## 🎨 UI/UX Highlights

### **Design Elements**
- **Color Scheme**: Professional purple gradient with intuitive status colors
- **Typography**: Clean Inter font with proper hierarchy
- **Layout**: Card-based design with proper spacing and alignment
- **Animations**: Subtle hover effects and smooth transitions
- **Icons**: Font Awesome icons for better visual communication

### **User Experience**
- **Intuitive Navigation**: Clear breadcrumbs and back buttons
- **Visual Feedback**: Loading spinners, success/error messages
- **Accessibility**: Semantic HTML and keyboard navigation
- **Mobile-First**: Touch-friendly interface for mobile devices
- **Progressive Enhancement**: Works even without JavaScript (basic functionality)

## 🚀 Performance Features

- **Fast Loading**: Optimized CSS and minimal external dependencies
- **Efficient API Calls**: Minimal requests with proper error handling
- **Responsive Images**: Optimized for different screen sizes
- **Caching**: Local storage for authentication tokens
- **Fallback Data**: Works offline with dummy data

## 🔒 Security Features

- **JWT Tokens**: Secure authentication with expiration
- **CORS Protection**: Properly configured cross-origin requests
- **Input Validation**: Both client and server-side validation
- **User Isolation**: Users cannot access other users' data
- **HTTPS Ready**: Can be easily deployed with SSL certificates

## 📱 Mobile Experience

The system is fully responsive and provides an excellent mobile experience:
- **Touch-Friendly**: Large buttons and touch targets
- **Optimized Layout**: Single-column layout on mobile
- **Fast Performance**: Optimized for mobile networks
- **Native Feel**: Smooth scrolling and touch interactions

## 🎯 Demo Scenarios

### **Scenario 1: New User Journey**
1. Register → Login → Browse Movies → Select Show → Book Seat → View Booking

### **Scenario 2: Booking Multiple Seats**
1. Login → Select Movie → Choose Show → Select Multiple Seats → Confirm Booking

### **Scenario 3: Cancellation**
1. Login → My Bookings → Cancel Booking → Confirm Cancellation

### **Scenario 4: API Testing**
1. Visit Swagger → Authorize with JWT → Test API endpoints → View responses

## 🎉 Success Metrics

- ✅ **Complete User Journey**: Registration to booking confirmation
- ✅ **Real-time Updates**: Live seat availability
- ✅ **Error Handling**: Graceful fallbacks and user feedback
- ✅ **Mobile Responsive**: Works on all device sizes
- ✅ **API Integration**: Seamless frontend-backend communication
- ✅ **Business Logic**: All booking rules properly enforced
- ✅ **Documentation**: Complete API documentation with Swagger

---

## 🎬 Ready to Demo!

The Movie Ticket Booking System is now fully operational with both backend API and interactive frontend. The system demonstrates modern web development practices with a beautiful user interface, comprehensive business logic, and excellent user experience.

**Start exploring at: http://localhost:8080**
