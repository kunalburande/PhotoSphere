# 🗄️ MongoDB Local Setup Guide for Windows

## ✅ Complete Local MongoDB Installation & Configuration

This guide will help you install and run MongoDB locally on your Windows machine.

---

## 📋 Prerequisites Check

- [ ] Windows 7, 8, 10, or 11
- [ ] Administrator access
- [ ] ~1 GB free disk space
- [ ] ~500 MB RAM available

---

## 🚀 Step 1: Download MongoDB Community Server

### Option A: Using Official Installer (Recommended)

1. **Go to MongoDB Download Page:**
   - Open: https://www.mongodb.com/try/download/community
   
2. **Select Options:**
   - Version: Latest (or 7.0)
   - OS: Windows (x86_64)
   - Package: Windows .msi installer
   
3. **Download the File:**
   - Click "Download" button
   - File name: `mongodb-windows-x86_64-*.msi` (~500 MB)
   - Save to: Downloads folder

4. **Alternative Quick Link:**
   ```
   Direct link: https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-windows-latest.msi
   ```

### Option B: Manual Executable (No Installer)

```powershell
# If you prefer not to run installer:
# 1. Go to https://www.mongodb.com/try/download/community
# 2. Select "Zip" format instead of msi
# 3. Extract to C:\mongodb
```

---

## 📦 Step 2: Install MongoDB

### Using .msi Installer (Recommended)

1. **Double-click the downloaded .msi file**
   - File: `mongodb-windows-x86_64-*.msi`
   - Location: Your Downloads folder

2. **Follow Installation Wizard:**
   
   **Screen 1: License Agreement**
   - ✓ Check "I accept the terms"
   - Click "Next"
   
   **Screen 2: Installation Type**
   - Select: "Complete"
   - Click "Next"
   
   **Screen 3: Service Configuration**
   - ✓ Check "Install MongoDB as a Service"
   - Service Name: Keep default "MongoDB"
   - Data Directory: Keep default `C:\Program Files\MongoDB\Server\7.0\data`
   - Log Directory: Keep default `C:\Program Files\MongoDB\Server\7.0\log`
   - Click "Next"
   
   **Screen 4: MongoDB Compass**
   - ✓ Check "Install MongoDB Compass" (optional but helpful)
   - Click "Next"
   
   **Screen 5: Ready to Install**
   - Click "Install"
   - Wait for installation (2-5 minutes)
   
   **Screen 6: Finish**
   - Click "Finish"

3. **Verify Installation:**
   - Check: Control Panel → Services
   - Look for: "MongoDB" service
   - Status should show: "Running" ✅

---

## ✅ Step 3: Verify MongoDB Installation

### Check MongoDB Service

Open PowerShell as Administrator and run:

```powershell
# Check if MongoDB service is running
Get-Service MongoDB

# You should see:
# Status   Name
# ------   ----
# Running  MongoDB
```

### Check MongoDB Command Line

```powershell
# Test mongod (MongoDB server)
mongod --version

# You should see version info, e.g.:
# db version v7.0.0
# ...
```

### Check MongoDB Client

```powershell
# Test mongo (MongoDB client/shell)
mongosh --version

# You should see version info, e.g.:
# 2.0.0
```

---

## 🗂️ Step 4: Verify Database Directory

MongoDB should have created data directories:

```powershell
# Navigate to MongoDB data directory
cd "C:\Program Files\MongoDB\Server\7.0\data"
ls

# You should see:
# diagnostic.data
# collection-*
# index-*
```

---

## 🔌 Step 5: Verify Connection

### Using MongoDB Shell (mongosh)

```powershell
# Open MongoDB shell
mongosh

# You should see:
# MongoDB Enterprise/Community mongosh [version]
# Connecting to: mongodb://127.0.0.1:27017/
# ...
# test>

# Type a command to test:
db.version()

# Should return: 7.0.0 (or your installed version)

# Exit shell
exit
```

---

## ⚙️ Step 6: Configure Your Project

### Verify Backend .env

Your backend `.env` should already have:

```env
MONGODB_URI=mongodb://localhost:27017/photoportfolio
JWT_SECRET=dev_secret_change_me_in_production_min_32_chars_needed
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**This is perfect for local MongoDB!** ✅

### No Changes Needed

- `mongodb://localhost:27017` = Default local MongoDB
- `photoportfolio` = Your database name (will be created automatically)
- Everything is already configured correctly

---

## 🚀 Step 7: Test Connection from Your App

### Start MongoDB Service

```powershell
# MongoDB service should auto-start on system boot
# If not running, start it:

# Option A: Restart the service
Restart-Service MongoDB

# Option B: Start the service if stopped
Start-Service MongoDB

# Verify it's running:
Get-Service MongoDB
```

### Test Backend Connection

```powershell
# Navigate to backend directory
cd C:\Users\krbur\OneDrive\Desktop\learn\backend

# Run the server
npm run dev

# You should see:
# MongoDB connected: mongodb://localhost:27017/photoportfolio
# Server running on http://localhost:5000
```

---

## 📊 Step 8: Create Initial Data

Once MongoDB is running and backend connects:

```powershell
# In backend directory
cd C:\Users\krbur\OneDrive\Desktop\learn\backend

# Seed database with sample data
npm run seed

# You should see:
# ✓ Database seeded successfully
# Photographers created: 2
# Users created: 2
# Products created: 5
```

---

## 🛠️ MongoDB Service Management

### Start MongoDB Service

```powershell
# Start service
Start-Service MongoDB
```

### Stop MongoDB Service

```powershell
# Stop service
Stop-Service MongoDB
```

### Restart MongoDB Service

```powershell
# Restart service
Restart-Service MongoDB
```

### Check Service Status

```powershell
# Check status
Get-Service MongoDB

# Output example:
# Status   Name
# ------   ----
# Running  MongoDB
```

---

## 🧠 MongoDB Shell Basics

Once connected with `mongosh`, useful commands:

```javascript
// List all databases
show dbs

// Switch to database
use photoportfolio

// List all collections
show collections

// View sample user
db.users.findOne()

// Count documents
db.products.countDocuments()

// Exit shell
exit
```

---

## 🗄️ Database Management Tools

### Option 1: MongoDB Compass (GUI - Recommended)

If you installed MongoDB Compass during setup:

```powershell
# Open Compass
mongodb-compass

# Connection string (auto-filled):
# mongodb://localhost:27017

# You can:
# - View databases
# - View collections
# - View documents
# - Run queries
# - Manage data
```

**How to open:**
1. Windows Start Menu → Search "MongoDB Compass"
2. Click to open
3. Should auto-connect to localhost:27017

### Option 2: MongoDB Shell (CLI)

```powershell
# Open shell
mongosh

# Execute commands to manage data
```

### Option 3: VS Code Extension

1. Install "MongoDB for VS Code" extension
2. Add connection: `mongodb://localhost:27017`
3. Browse databases visually

---

## 🔍 Troubleshooting

### Problem: "Service won't start"

**Solution:**
```powershell
# Check event logs
Get-EventLog -LogName Application -Source MongoDB -Newest 5

# Delete lock file and try again
Remove-Item "C:\Program Files\MongoDB\Server\7.0\data\mongod.lock"
Restart-Service MongoDB
```

### Problem: "Port 27017 already in use"

**Solution:**
```powershell
# Find process using port 27017
netstat -ano | findstr :27017

# Kill the process
taskkill /PID [PID_NUMBER] /F

# Or change MongoDB port in:
# C:\Program Files\MongoDB\Server\7.0\bin\mongod.cfg
# Add: net: port: 27018
```

### Problem: "Cannot connect from backend"

**Solution:**
1. Verify MongoDB is running:
   ```powershell
   Get-Service MongoDB
   ```

2. Check connection manually:
   ```powershell
   mongosh
   db.version()
   exit
   ```

3. Verify .env has correct URI:
   ```
   MONGODB_URI=mongodb://localhost:27017/photoportfolio
   ```

### Problem: "mongosh command not found"

**Solution:**
```powershell
# Add MongoDB to PATH manually
$env:PATH += ";C:\Program Files\MongoDB\Server\7.0\bin"

# Verify
mongosh --version
```

---

## 📈 Step 9: Full Application Startup

Once MongoDB is confirmed running:

### Terminal 1: Start Backend

```powershell
cd C:\Users\krbur\OneDrive\Desktop\learn\backend
npm run dev
```

**Expected Output:**
```
> backend@1.0.0 dev
> nodemon server.js

[nodemon] 3.0.1
[nodemon] to restart at any time, type `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,json
MongoDB connected: mongodb://localhost:27017/photoportfolio
Server running on http://localhost:5000
```

### Terminal 2: Start Frontend

```powershell
# From root directory (not backend)
cd C:\Users\krbur\OneDrive\Desktop\learn
npm run dev
```

**Expected Output:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Browser: Test Application

1. Open: http://localhost:5173
2. Click "Login"
3. Enter: john@example.com
4. Password: password123
5. Click "Sign In"
6. **Success! Dashboard should load** ✅

---

## 🎯 Verification Checklist

After following all steps, verify:

- [ ] MongoDB installer downloaded (or installed)
- [ ] MongoDB installation completed
- [ ] MongoDB service is "Running" (check Services)
- [ ] `mongod --version` works in PowerShell
- [ ] `mongosh --version` works in PowerShell
- [ ] `mongosh` connects successfully
- [ ] Backend `.env` has `MONGODB_URI=mongodb://localhost:27017/photoportfolio`
- [ ] `npm run seed` completes successfully
- [ ] Backend starts with "MongoDB connected" message
- [ ] Frontend starts on http://localhost:5173
- [ ] Login works with john@example.com / password123
- [ ] Dashboard loads after login

---

## 📊 What You Now Have

```
✅ MongoDB 7.0 (or latest)
   └─ Running as Windows Service
   └─ Data stored in: C:\Program Files\MongoDB\Server\7.0\data
   └─ Listening on: localhost:27017

✅ MongoDB Shell (mongosh)
   └─ CLI tool for database management
   └─ Access: mongosh command

✅ MongoDB Compass (Optional)
   └─ Visual database management
   └─ Access: Windows Start Menu

✅ Connection Ready
   └─ URI: mongodb://localhost:27017/photoportfolio
   └─ Database: Auto-created on first connection
```

---

## 🔐 Security Notes

### For Development (Current Setup)

- ✅ Local connections only
- ✅ No authentication required (yet)
- ✅ Perfect for development

### Before Production

- ⚠️ Enable authentication
- ⚠️ Create database user
- ⚠️ Use strong passwords
- ⚠️ Enable encryption
- ⚠️ Restrict network access
- ⚠️ Enable backups

See [DEPLOYMENT.md](DEPLOYMENT.md) for production security steps.

---

## 📚 Next Steps

Once MongoDB is running and verified:

1. ✅ **Seed Database:**
   ```powershell
   cd backend
   npm run seed
   ```

2. ✅ **Start Backend Server:**
   ```powershell
   npm run dev
   ```

3. ✅ **Start Frontend Server** (new terminal):
   ```powershell
   npm run dev
   ```

4. ✅ **Open Application:**
   - Browser: http://localhost:5173
   - Login: john@example.com / password123

5. ✅ **Explore Application**
   - Test all features
   - Try shopping, booking, etc.
   - See [TESTING.md](TESTING.md) for full test scenarios

---

## 🆘 Need Help?

| Issue | Solution |
|-------|----------|
| Service won't start | Check Event Viewer for MongoDB errors |
| Port in use | Change port in mongod.cfg |
| Can't connect | Verify mongosh connects with `mongosh` command |
| Permission denied | Run PowerShell as Administrator |
| Slow performance | Check available RAM (needs ~500 MB) |

---

## 📖 Additional Resources

- **MongoDB Official Docs:** https://docs.mongodb.com/manual/
- **MongoDB Windows Install:** https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
- **MongoDB Connection String:** https://docs.mongodb.com/manual/reference/connection-string/
- **Mongoose Documentation:** https://mongoosejs.com/

---

## ✨ Summary

```
Local MongoDB Setup Complete ✅

Installed: MongoDB Community Server 7.0+
Running: Windows Service (auto-start on boot)
Database: photoportfolio (auto-created)
Connection: mongodb://localhost:27017
Authentication: None (development mode)

Status: READY TO USE
Next: npm run seed → npm run dev
```

---

**You're ready to use MongoDB locally! 🚀**

Last Updated: January 26, 2026
Installation Type: Local Windows
Service: Automatic (runs on boot)
Status: Ready for Development
