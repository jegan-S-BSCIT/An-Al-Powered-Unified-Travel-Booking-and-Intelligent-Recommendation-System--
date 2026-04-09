# Backend Quick-Start Guide - Sanjay Travel Hub

## Overview
Your authentication system is now fully implemented with:
- ✅ Express.js REST API server
- ✅ MongoDB database with real user profiles
- ✅ Bcrypt password hashing (secure)
- ✅ Email validation & uniqueness checks
- ✅ Real session management via localStorage

---

## Step 1: Install Node.js Dependencies

Open your terminal/PowerShell and navigate to the backend folder:

```bash
cd backend
npm install
```

This installs: express, mongoose, bcryptjs, cors, dotenv

---

## Step 2: Set Up MongoDB

### Option A: MongoDB Local Installation (Windows)
1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer (.msi file)
3. Choose "Install MongoDB as a Service"
4. Verify installation by opening PowerShell and running:
   ```bash
   mongo --version
   ```

### Option B: MongoDB Atlas (Cloud - Easier)
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new Cluster (free tier)
4. Click "Connect" and copy your connection string
5. It will look like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/database-name`

---

## Step 3: Configure Environment Variables

Create a `.env` file in the `backend` folder with:

**For Local MongoDB:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sanjay-travel-hub
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```
PORT=5000
MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/sanjay-travel-hub
NODE_ENV=development
```

⚠️ **Important:** Replace `your_username` and `your_password` with your actual Atlas credentials.

---

## Step 4: Start the Backend Server

From the `backend` folder, run:

```bash
npm run dev
```

You should see output like:
```
Server running on http://localhost:5000
MongoDB connected successfully
```

**Note:** If you see an error, see the Troubleshooting section below.

---

## Step 5: Test the Backend (Optional)

Using PowerShell, you can test the API:

### Test Registration:
```bash
$body = @{
    fullName = "John Doe"
    email = "john@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:5000/api/register" `
    -Method POST `
    -Headers @{"Content-Type"="application/json"} `
    -Body $body

$response.Content | ConvertFrom-Json
```

### Test Login:
```bash
$body = @{
    email = "john@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:5000/api/login" `
    -Method POST `
    -Headers @{"Content-Type"="application/json"} `
    -Body $body

$response.Content | ConvertFrom-Json
```

If you see `"success": true`, your backend is working! ✅

---

## Step 6: Open Your Website

With the backend running, open `index.html` in your browser and:

1. Click "Login/Sign Up"
2. Create a new account with real email and password
3. You should see a success message
4. Log in with your credentials
5. You'll be redirected to the dashboard showing your real name from the database
6. Click "Logout" to clear your session

---

## API Endpoints Summary

### 1. **POST /api/register**
Create a new user account

**Request:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Email already exists"
}
```

---

### 2. **POST /api/login**
Authenticate user with email and password

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (Error - Wrong Password):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 3. **GET /api/profile/:userId**
Retrieve user profile (requires valid user ID from login)

**Request:**
```
GET http://localhost:5000/api/profile/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## Troubleshooting

### ❌ "Cannot connect to MongoDB"
**Solution:**
- If using local: Make sure MongoDB service is running
  - Windows: Search for "Services" → Find "MongoDB" → Right-click "Start"
- If using Atlas: Double-check your connection string in `.env`
  - Verify username/password are correct
  - Verify IP whitelist (add 0.0.0.0/0 in Atlas settings)

### ❌ "Port 5000 is already in use"
**Solution:**
- Change PORT in `.env` to 5001 or 5002
- Or kill the process using port 5000

### ❌ "Email already exists" when registering
**This is correct behavior!** MongoDB is enforcing email uniqueness. Try:
- Register with a different email address
- Or delete previous test data from MongoDB

### ❌ "Invalid email or password" when logging in
**Solution:**
- Double-check spelling and capitalization
- Make sure you registered first before logging in
- Verify email exists in database

### ❌ "CORS error" in browser console
**Solution:**
- Make sure backend is running on http://localhost:5000
- Check that your frontend API_URL in user_authentication_screen.html is set to `http://localhost:5000`

---

## How It Works (Architecture)

```
User Browser
    ↓
Frontend (HTML/JS)
    ↓
    └→ POST /api/register → Backend (Express)
       └→ Validate email, Hash password, Save to MongoDB
       └→ Return user object (no password)
    ↓
Browser stores user in localStorage
    ↓
Protected pages check: if (localStorage.getItem('user'))
    ↓
    └→ If exists: Show personalized dashboard
    └→ If not: Redirect to login page
```

---

## Security Features Implemented ✅

1. **Password Hashing:** Bcryptjs with 10-round salt (passwords never stored in plain text)
2. **Email Validation:** Regex validation + uniqueness check
3. **Session Persistence:** localStorage keeps user logged in across page refreshes
4. **Protected Routes:** Dashboard pages redirect non-logged-in users to login
5. **Error Handling:** Generic error messages (don't reveal if email exists or not)
6. **CORS:** Frontend on port 3000+ can communicate with backend on 5000

---

## Next Steps

1. ✅ Backend running and tested
2. ✅ Create several test user accounts
3. ✅ Test login/logout cycle multiple times
4. ✅ Verify real names appear on dashboard
5. ✅ Test that protected pages redirect if not logged in
6. 📍 **Ready for Deployment!**

For production deployment, see deployment guides for services like:
- Heroku (free tier)
- Railway (simple)
- Render (modern)
- AWS (scalable)

---

## Questions?

- Check the console in your browser (F12) for error messages
- Check the backend terminal for server logs
- MongoDB Compass can visualize your database: https://www.mongodb.com/products/compass
