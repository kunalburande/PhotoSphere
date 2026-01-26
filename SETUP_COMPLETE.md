# 🚀 Installation & Setup Guide

## System Requirements Met ✅

- ✅ Node.js: v22.20.0
- ✅ npm: 10.9.3
- ✅ Backend dependencies: Installed (147 packages)
- ✅ Frontend dependencies: Installed (204 packages)
- ✅ Project structure: Complete

---

## Database Setup Required

### Option 1: MongoDB Atlas (Cloud) - RECOMMENDED ⭐

**Pros:**
- No local installation needed
- Always available
- Automatic backups
- Free tier available (512MB)

**Steps:**

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Click "Sign Up"
   - Create account with email/Google

2. **Create Cluster**
   - Click "Create a Deployment"
   - Choose FREE tier
   - Region: Select your closest region
   - Click "Create"

3. **Set Up Access**
   - Go to "Database Access" tab
   - Click "Add New Database User"
   - Username: `photouser`
   - Password: Generate secure password (save it!)
   - Click "Add User"

4. **Set Network Access**
   - Go to "Network Access" tab
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (or add your IP)
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Databases" tab
   - Click "Connect" on your cluster
   - Choose "Drivers"
   - Copy the connection string
   - Replace `<username>` and `<password>` with your credentials

6. **Update .env**
   ```
   MONGODB_URI=mongodb+srv://photouser:your_password@cluster.mongodb.net/photoportfolio?retryWrites=true&w=majority
   ```

---

### Option 2: MongoDB Local Installation

**Prerequisites:**
- MongoDB server running on your machine

**Steps:**

1. **Download MongoDB**
   - Go to https://www.mongodb.com/try/download/community
   - Download Community Edition for Windows
   - Run installer

2. **Start MongoDB**
   ```powershell
   # PowerShell as Administrator
   mongod
   ```

3. **Keep Default .env**
   ```
   MONGODB_URI=mongodb://localhost:27017/photoportfolio
   ```

---

## Project Installation Complete ✅

### Installed Components

#### Backend (147 packages)
- ✅ express (v5.2.1) - Server framework
- ✅ mongoose (v8.x) - MongoDB ODM
- ✅ dotenv - Environment variables
- ✅ bcryptjs - Password hashing
- ✅ jsonwebtoken - JWT tokens
- ✅ express-validator - Input validation
- ✅ multer - File uploads
- ✅ cors - Cross-origin requests
- ✅ nodemon - Auto-reload

#### Frontend (204 packages)
- ✅ react (v18.x) - UI library
- ✅ react-router-dom (v6.x) - Routing
- ✅ axios - HTTP client
- ✅ tailwindcss - CSS framework
- ✅ vite - Build tool
- ✅ postcss - CSS processing

---

## Configuration ✅

### Backend .env Created
```
MONGODB_URI=mongodb://localhost:27017/photoportfolio
JWT_SECRET=dev_secret_change_me_in_production_min_32_chars_needed
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Note:** Change `JWT_SECRET` in production to a random 32+ character string.

---

## Next Steps

### Step 1: Set Up Database

**Using MongoDB Atlas (Cloud):**
```powershell
# After getting connection string from MongoDB Atlas:
# Edit backend\.env and update MONGODB_URI
# Then run seed script (see Step 2)
```

**Using Local MongoDB:**
```powershell
# Terminal 1: Start MongoDB
mongod

# Keep running in background
```

### Step 2: Seed Sample Data (First Time Only)

**Once database is connected:**

```powershell
cd backend
npm run seed
```

**Expected Output:**
```
✓ Photographers created (sarah@example.com, mike@example.com)
✓ Users created (john@example.com, jane@example.com)
✓ Products created (5 sample products)
✓ Database seeded successfully
```

**Demo Accounts Created:**
- Photographer: `sarah@example.com` / `password123`
- Client: `john@example.com` / `password123`

### Step 3: Start Development Servers

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Expected Output:**
```
Server running on http://localhost:5000
MongoDB connected
```

**Terminal 2 - Frontend:**
```powershell
npm run dev
```

**Expected Output:**
```
VITE v5.x.x ready in xxxx ms
Local: http://localhost:5173/
```

### Step 4: Test Application

1. Open http://localhost:5173
2. Click "Login"
3. Use: `john@example.com` / `password123`
4. Explore dashboard and features

---

## Verify Installation

### Check Backend

```powershell
cd backend

# Check if server.js exists
Test-Path server.js

# Check if models exist
Test-Path models/User.js
Test-Path models/Product.js

# Check if routes exist
Test-Path routes/auth.js
Test-Path routes/products.js
```

### Check Frontend

```powershell
cd ..

# Check if App.jsx exists
Test-Path src/App.jsx

# Check if pages exist
Test-Path src/pages/Home.jsx
Test-Path src/pages/Shop.jsx
```

### Check Dependencies

```powershell
# Backend
cd backend
npm list express mongoose

# Frontend
cd ..
npm list react react-router-dom tailwindcss
```

---

## Common Issues & Solutions

### Issue: "Cannot find MONGODB_URI"
**Solution:** 
```powershell
# Verify .env file exists in backend folder
Test-Path backend\.env

# Verify it has the MONGODB_URI line
Get-Content backend\.env
```

### Issue: "Module not found"
**Solution:**
```powershell
# Reinstall dependencies
cd backend && rm -r node_modules && npm install
cd .. && rm -r node_modules && npm install
```

### Issue: "Port 5000 already in use"
**Solution:**
```powershell
# Find process using port 5000
Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue | Select-Object OwningProcess
```

### Issue: "MongoDB connection failed"
**Solutions:**
1. Check if MongoDB is running (if local)
2. Verify MONGODB_URI in .env is correct
3. Check if MongoDB Atlas IP whitelist includes your IP
4. Try connection string in MongoDB Compass to test

---

## Quick Reference Commands

```powershell
# Development
cd backend && npm run dev              # Start backend
npm run dev                            # Start frontend (from root)

# Database
cd backend && npm run seed             # Seed sample data

# Production Build
npm run build                          # Build frontend

# Verification
npm --version                          # Check npm version
node --version                         # Check Node.js version
```

---

## Installation Summary

| Component | Status | Version |
|-----------|--------|---------|
| Node.js | ✅ Installed | 22.20.0 |
| npm | ✅ Installed | 10.9.3 |
| Backend | ✅ Installed | 147 packages |
| Frontend | ✅ Installed | 204 packages |
| .env | ✅ Created | Development |
| MongoDB | ⏳ Pending | Set up Atlas or Local |
| Sample Data | ⏳ Pending | Run after DB connected |

---

## Next Command to Run

### If using MongoDB Atlas:
```powershell
# 1. Set up MongoDB Atlas account (see instructions above)
# 2. Get your connection string
# 3. Update backend\.env with MONGODB_URI
# 4. Then run:
cd backend
npm run seed
```

### If using Local MongoDB:
```powershell
# 1. Install MongoDB locally (see instructions above)
# 2. Start MongoDB service
# 3. Then run:
cd backend
npm run seed
```

### If unsure:
Start with **MongoDB Atlas (recommended)** - no local installation needed!

---

## Support

For detailed setup instructions, see:
- **QUICKSTART.md** - Quick start guide
- **DEPLOYMENT.md** - Deployment options
- **backend/README.md** - Backend API docs

---

**Installation complete! Ready to set up database and start development. 🎉**
