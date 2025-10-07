#!/bin/bash

echo "🎬 Starting Movie Ticket Booking System..."
echo ""

# Function to cleanup background processes
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set up trap to cleanup on exit
trap cleanup SIGINT SIGTERM

# Start Django backend
echo "🚀 Starting Django backend server on port 8000..."
cd /Users/kapilsharma/Desktop/assin
python3 manage.py runserver 8000 &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend server
echo "🎨 Starting frontend server on port 8080..."
cd /Users/kapilsharma/Desktop/assin/web-frontend
python3 server.py &
FRONTEND_PID=$!

echo ""
echo "✅ Both servers are running!"
echo "📱 Frontend: http://localhost:8080"
echo "🔧 Backend API: http://localhost:8000/api"
echo "📚 API Docs: http://localhost:8000/swagger"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for background processes
wait
