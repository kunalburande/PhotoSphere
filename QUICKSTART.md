# Quick Start Guide - Photography Platform

## 🚀 Start Application in 5 Minutes

### Prerequisites
- Node.js v16+ installed
- MongoDB v5+ (local or Atlas connection string)
- Git installed

---

## Step 1: Clone & Install

```bash
# Navigate to project
cd learn

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ..
npm install
```

---

## Step 2: Configure Environment

### Backend Setup

```bash
cd backend

# Create .env file
cp .env.example .env

# Edit .env with your values:
# - MONGODB_URI: MongoDB connection string
# - JWT_SECRET: Random string (or leave default for dev)
# - CLIENT_URL: http://localhost:5173 (for dev)
# - NODE_ENV: development
```

### Frontend Setup

Frontend uses `.env` in root (can be left as default for local development)

---

## Step 3: Seed Database (First Time Only)

```bash
cd backend

# Populate MongoDB with sample data
npm run seed

# Output should show:
# ✓ Photographers created
# ✓ Users created
# ✓ Products created
```

---

## Step 4: Start Application

### Terminal 1 - Backend Server

```bash
cd backend
npm run dev

# Should output:
# Server running on http://localhost:5000
# MongoDB connected
```

### Terminal 2 - Frontend App

```bash
# From project root
npm run dev

# Should output:
# VITE v4.x.x  ready in xxxx ms
#
# ➜  Local:   http://localhost:5173/
# ➜  press h to show help
```

---

## Step 5: Test Login

1. Open http://localhost:5173
2. Click "Login" button
3. Use demo credentials:
   - **Email:** `john@example.com`
   - **Password:** `password123`
4. **Expected:** Dashboard loads, welcome message shown

---

## 📝 Demo Accounts

Created by `npm run seed`:

### Photographers
- Email: `sarah@example.com`
- Password: `password123`
- Permissions: Upload products, manage orders

### Clients
- Email: `john@example.com`
- Password: `password123`
- Permissions: Browse, order, checkout

---

## 🧪 Verify Backend API

```bash
# Test API endpoints
# Option 1: Using cURL
curl http://localhost:5000/api/products

# Option 2: Using PowerShell (Windows)
powershell -ExecutionPolicy Bypass -File verify-api.ps1

# Option 3: Using Bash (Mac/Linux)
bash verify-api.sh
```

---

## 🛠️ Useful Commands

### Backend
```bash
cd backend

npm run dev        # Start with auto-reload
npm run seed       # Populate database
npm start          # Production start
npm test           # Run tests (if configured)
```

### Frontend
```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run preview    # Preview built version
```

---

## 🧹 Troubleshooting

### "Cannot find module" errors
```bash
cd backend && npm install
npm install  # from root
```

### MongoDB connection fails
1. Check `.env` has correct `MONGODB_URI`
2. If using Atlas, verify IP whitelist includes your IP
3. Test connection:
   ```bash
   mongosh "mongodb+srv://user:pass@cluster.mongodb.net/photoportfolio"
   ```

### Port already in use
```bash
# Backend (5000)
lsof -i :5000
kill -9 <PID>

# Frontend (5173)
lsof -i :5173
kill -9 <PID>
```

### CORS errors in console
- Verify `CLIENT_URL` in backend `.env` is `http://localhost:5173`
- Verify backend is running

### Images not uploading
1. Check `backend/uploads/` folder exists
2. Verify file size < 5MB
3. Check file type is JPEG/PNG
4. Check permissions on uploads folder

---

## 📊 File Structure Reference

```
learn/
├── backend/
│   ├── .env                 ← Configure here
│   ├── server.js            ← Express server
│   ├── seed.js              ← Sample data
│   ├── package.json
│   ├── models/              ← Mongoose schemas
│   ├── routes/              ← API endpoints
│   ├── middleware/          ← Auth middleware
│   └── uploads/             ← Product images
│
├── src/
│   ├── pages/               ← Page components
│   ├── components/
│   │   ├── auth/           ← Login/Register
│   │   ├── common/         ← Reusable UI
│   │   ├── marketplace/    ← Shop components
│   │   └── dashboard/      ← User dashboard
│   ├── context/            ← React Context
│   ├── hooks/              ← Custom hooks
│   └── utils/              ← API calls
│
├── TESTING.md              ← Test scenarios
├── DEPLOYMENT.md           ← Deploy to production
└── README.md               ← Full documentation
```

---

## 🎯 Key Features to Test

1. **Authentication**
   - [ ] Login with demo account
   - [ ] Register new account
   - [ ] Logout

2. **Shopping**
   - [ ] View products on /shop
   - [ ] Filter by category
   - [ ] Add to cart
   - [ ] View cart

3. **Checkout**
   - [ ] Fill shipping address
   - [ ] Enter billing address
   - [ ] Select payment method
   - [ ] Place order

4. **Dashboard**
   - [ ] View profile
   - [ ] See order history
   - [ ] Update profile info

5. **Photographer Features** (as `sarah@example.com`)
   - [ ] Access admin panel
   - [ ] Upload product
   - [ ] Manage products
   - [ ] View orders

---

## 📚 Additional Resources

- **TESTING.md** - Comprehensive test scenarios
- **DEPLOYMENT.md** - Production deployment guide
- **README.md** - Full project documentation
- **Backend README** - API endpoint documentation

---

## 🔐 Security Notes (Development)

- JWT_SECRET in `.env` is just a placeholder for development
- **Production:** Use strong 32+ character random string
- Do not commit `.env` file to Git
- Use `.env.local` for local overrides (in `.gitignore`)

---

## ✨ Next Steps

1. **Review the code:**
   - Check API routes in `backend/routes/`
   - Review React components in `src/components/`
   - Study context providers in `src/context/`

2. **Customize:**
   - Update your brand logo/name
   - Adjust color scheme (Tailwind config)
   - Add your own products to database

3. **Deploy:**
   - Follow **DEPLOYMENT.md** for cloud deployment
   - Set up custom domain
   - Configure production environment variables

4. **Extend:**
   - Add email notifications
   - Integrate payment gateway (Stripe/PayPal)
   - Add booking/calendar feature
   - Implement reviews/ratings system

---

## 💬 Need Help?

Check the documentation files:
- **TESTING.md** - Test failures & troubleshooting
- **DEPLOYMENT.md** - Deployment issues
- **backend/README.md** - Backend API help
- **README.md** - General questions

---

## 📞 API Documentation Quick Reference

### Authentication
```
POST   /api/auth/register     - Create account
POST   /api/auth/login        - Login user
GET    /api/auth/me           - Get current user
POST   /api/auth/logout       - Logout (clears token)
```

### Products
```
GET    /api/products          - Get all products
GET    /api/products/:id      - Get single product
POST   /api/products          - Create (photographer only)
PUT    /api/products/:id      - Update (photographer only)
DELETE /api/products/:id      - Delete (photographer only)
```

### Orders
```
GET    /api/orders            - Get user's orders
POST   /api/orders            - Create order
PUT    /api/orders/:id        - Update status (photographer)
```

### Cart (Authenticated)
```
GET    /api/cart              - Get user's cart
POST   /api/cart/add          - Add item to cart
PUT    /api/cart/update       - Update quantity
DELETE /api/cart/remove       - Remove item
POST   /api/cart/clear        - Clear entire cart
```

### Users
```
GET    /api/users/:id         - Get user profile
PUT    /api/users/profile     - Update own profile
GET    /api/users/:id/products - Get photographer's products
```

All requests (except auth) require `Authorization: Bearer {token}` header.

---

**Ready to go!** 🎉 Your application should now be running on http://localhost:5173
