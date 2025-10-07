# 🔧 Troubleshooting Guide - Movie Booking System

## 🚨 Registration and Login Issues

If you're experiencing registration and login failures, follow these steps:

### 1. **Check Server Status**

First, make sure both servers are running:

```bash
# Check if Django backend is running
curl http://localhost:8000/admin/

# Check if frontend is running  
curl http://localhost:8080/
```

### 2. **Use the Debug Page**

Visit the debug page to test each component individually:
**http://localhost:8080/debug.html**

This page will help you identify exactly where the issue is:
- ✅ Backend connection test
- ✅ Registration test
- ✅ Login test
- ✅ Movies API test
- ✅ Token management

### 3. **Common Issues and Solutions**

#### **Issue: "Backend connection failed"**
**Solution:**
```bash
# Restart Django server
cd /Users/kapilsharma/Desktop/assin
python3 manage.py runserver 8000
```

#### **Issue: "User already exists" during registration**
**Solution:** This is normal! The user `testuser` already exists. Try:
- Use a different username (e.g., `newuser123`)
- Or login with existing credentials:
  - Username: `testuser`
  - Password: `testpass123`

#### **Issue: "CORS error" or "Network error"**
**Solution:**
```bash
# Make sure CORS headers are installed
pip3 install django-cors-headers

# Restart Django server
python3 manage.py runserver 8000
```

#### **Issue: "Authentication failed"**
**Solution:**
1. Clear browser localStorage: Press F12 → Application → Storage → Clear Storage
2. Try logging in again
3. Check browser console for detailed error messages

### 4. **Step-by-Step Testing**

#### **Test 1: Basic Backend Connection**
```bash
curl http://localhost:8000/api/movies/
```
Expected: `{"detail":"Authentication credentials were not provided."}`

#### **Test 2: Registration**
```bash
curl -X POST http://localhost:8000/api/signup/ \
  -H "Content-Type: application/json" \
  -d '{"username": "newuser", "email": "new@example.com", "password": "newpass123", "password_confirm": "newpass123"}'
```
Expected: `{"username":"newuser","email":"new@example.com",...}`

#### **Test 3: Login**
```bash
curl -X POST http://localhost:8000/api/login/ \
  -H "Content-Type: application/json" \
  -d '{"username": "newuser", "password": "newpass123"}'
```
Expected: JWT tokens

### 5. **Browser Console Debugging**

1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Try registration/login
4. Look for error messages
5. Check Network tab for failed requests

### 6. **Quick Fix Commands**

```bash
# Stop all servers
pkill -f "python.*runserver"
pkill -f "python.*server.py"

# Start backend
cd /Users/kapilsharma/Desktop/assin
python3 manage.py runserver 8000 &

# Start frontend  
cd /Users/kapilsharma/Desktop/assin/web-frontend
python3 server.py &

# Or use the startup script
cd /Users/kapilsharma/Desktop/assin
./start_servers.sh
```

### 7. **Working Test Credentials**

If you want to test immediately, use these existing credentials:

**Username:** `testuser`  
**Password:** `testpass123`

### 8. **Alternative: Use Dummy Data**

If API issues persist, the frontend will automatically fallback to dummy data:
- Movies will still display
- Shows will still work
- Seat selection will work
- Booking simulation will work

### 9. **Reset Everything**

If nothing works, reset the entire system:

```bash
# Clear database
cd /Users/kapilsharma/Desktop/assin
rm db.sqlite3
python3 manage.py migrate
python3 manage.py populate_sample_data

# Clear browser storage
# Press F12 → Application → Storage → Clear Storage

# Restart servers
./start_servers.sh
```

### 10. **Contact Information**

If you're still having issues:
1. Check the debug page: http://localhost:8080/debug.html
2. Check browser console for detailed error messages
3. Try the curl commands above to test API directly
4. Make sure both servers are running on correct ports

---

## 🎯 Quick Success Test

To verify everything is working:

1. **Open:** http://localhost:8080/debug.html
2. **Click:** "Test Backend Connection" → Should show ✅
3. **Click:** "Test Registration" → Should show ✅  
4. **Click:** "Test Login" → Should show ✅
5. **Click:** "Test Movies API" → Should show ✅

If all tests pass, the main application should work perfectly!

---

**🎬 Happy Movie Booking!**
