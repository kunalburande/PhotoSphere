# Testing Guide - Photography Platform

## Quick Start Testing

### 1. Prerequisites
- Node.js v16+
- MongoDB running locally or connection string in `.env`
- Two terminal windows (one for backend, one for frontend)

### 2. Backend Setup
```bash
cd backend
npm install
npm run seed     # Populate database with sample data
npm run dev      # Start server on http://localhost:5000
```

**Demo Credentials (created by seed.js):**
- Photographer: `sarah@example.com` / `password123`
- Client: `john@example.com` / `password123`

### 3. Frontend Setup
```bash
# In new terminal window
npm install
npm run dev      # Start on http://localhost:5173
```

---

## Test Scenarios

### ✅ Authentication Flow

#### Test 1: User Registration
1. Navigate to `http://localhost:5173/register`
2. Fill form:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `Test123!`
   - Role: `client` (dropdown)
3. Click "Create Account"
4. **Expected:** Redirected to `/dashboard`, success toast shown
5. Check MongoDB: New user in `users` collection with hashed password

#### Test 2: User Login
1. Navigate to `http://localhost:5173/login`
2. Use demo credentials: `john@example.com` / `password123`
3. Click "Sign In"
4. **Expected:** 
   - Redirected to `/dashboard`
   - User greeting appears in Navbar ("Welcome, John")
   - JWT token stored in `localStorage` as `authToken`

#### Test 3: Logout
1. From dashboard or any page, click user menu → "Logout"
2. **Expected:** 
   - Redirected to home page
   - `authToken` removed from localStorage
   - Navbar shows "Login" and "Register" buttons

#### Test 4: Protected Routes
1. Logout if logged in
2. Navigate directly to `http://localhost:5173/dashboard`
3. **Expected:** Redirected to login page
4. Log in and access `/dashboard` again
5. **Expected:** Dashboard loads successfully

---

### 🛒 Shopping Flow

#### Test 5: View Products
1. Navigate to `/shop`
2. **Expected:** Product grid loads with:
   - Product images
   - Title, price, photographer name
   - Category badge (e.g., "Portrait")
   - Stock status badge if limited
   - Star rating
   - "Add to Cart" button

#### Test 6: Filter Products
1. On Shop page, use filters:
   - Select category: "Portrait"
   - Enter search: "nature"
2. **Expected:** Products filtered dynamically
3. Check network tab: GET request to `/api/products?category=Portrait&search=nature`

#### Test 7: Add to Cart (Guest)
1. Stay logged out
2. Click "Add to Cart" on any product
3. **Expected:**
   - Success toast: "Added to cart"
   - Cart icon shows count (e.g., "1")
   - Item stored in `localStorage` under `cartItems`
   - Refresh page: Cart persists

#### Test 8: Add to Cart (Authenticated)
1. Log in with `john@example.com`
2. Add product to cart
3. **Expected:**
   - POST request to `/api/cart/add` with product data
   - Cart syncs from backend
   - Cart count updates

#### Test 9: View Cart Sidebar
1. Click cart icon in Navbar
2. **Expected:** Sidebar opens showing:
   - All cart items with quantities
   - Remove button for each item
   - Total price calculation
   - "Checkout" button

#### Test 10: Update Cart Quantity
1. In cart sidebar, increase quantity of an item
2. **Expected:**
   - Quantity updates immediately
   - PUT request to `/api/cart/update`
   - Total price recalculates

#### Test 11: Remove from Cart
1. Click remove button on cart item
2. **Expected:**
   - Item removed from cart
   - DELETE request to `/api/cart/remove`
   - Cart count decreases

---

### 💳 Checkout Flow

#### Test 12: Checkout with Address
1. Add items to cart
2. Click "Checkout" button
3. Fill checkout form:
   - Shipping Address: Street, City, State, Zip
   - Check "Use same address for billing"
   - Payment: Select "Credit Card"
   - Notes: Optional
4. Click "Place Order"
5. **Expected:**
   - POST request to `/api/orders` with all data
   - Order created in MongoDB `orders` collection
   - Redirect to dashboard with success message
   - Cart clears after successful order

#### Test 13: Different Billing Address
1. On checkout, uncheck "Use same address for billing"
2. Fill both shipping and billing addresses separately
3. Place order
4. **Expected:** Order saved with different addresses

#### Test 14: Order History in Dashboard
1. After placing order, view dashboard
2. **Expected:** Order appears in "Order History" section with:
   - Order ID
   - Order date
   - Total amount
   - Status (e.g., "Pending")
   - Items list

---

### 👤 User Profile

#### Test 15: Update Profile
1. Navigate to `/dashboard`
2. Go to "My Profile" section
3. Update fields:
   - Bio: "Professional photographer"
   - Avatar URL (if applicable)
4. Click "Update Profile"
5. **Expected:**
   - PUT request to `/api/users/profile`
   - Profile updated and displayed
   - Success toast shown

#### Test 16: View Photographer Portfolio
1. On portfolio page or shop, click photographer name
2. **Expected:** Shows photographer's:
   - Bio
   - Avatar
   - All products/photos
   - Social links (if available)

---

### 📸 Photographer Features (Role-Based)

#### Test 17: Login as Photographer
1. Register or log in as photographer (role: "photographer")
2. Visit dashboard
3. **Expected:** Admin menu appears with:
   - Upload Image
   - Manage Products
   - Manage Orders
   - Manage Bookings

#### Test 18: Upload Image
1. Navigate to `/admin/upload-image`
2. Fill form:
   - Title: "Mountain Landscape"
   - Category: "Landscape"
   - Price: 299.99
   - Description: "Beautiful mountain view"
   - Select image file (JPEG/PNG, max 5MB)
3. Click "Upload"
4. **Expected:**
   - File uploaded via multipart/form-data
   - Image stored in `backend/uploads/`
   - Product created in MongoDB `products` collection
   - Success message shown

#### Test 19: Manage Products
1. Navigate to `/admin/manage-products`
2. **Expected:** 
   - List of photographer's products
   - Edit button for each
   - Delete button with confirmation
   - Click edit: Update price, description, category

#### Test 20: Manage Orders
1. Navigate to `/admin/manage-orders`
2. **Expected:**
   - List of orders for photographer's products
   - Filter by status (Pending, Shipped, Delivered)
   - Update order status
   - View customer details

---

### 🎯 Error Handling

#### Test 21: Network Error
1. Start frontend but stop backend
2. Try to load shop page or login
3. **Expected:**
   - Error message displayed
   - Toast notification shows error
   - No crashes, graceful error display

#### Test 22: Validation Errors
1. Go to register page
2. Enter invalid data:
   - Email: "not-an-email"
   - Password: "123" (too short)
3. Click submit
4. **Expected:**
   - Form validation error messages show
   - No API request made

#### Test 23: Server Validation Error
1. Manually craft API request with invalid data (using DevTools)
2. **Expected:**
   - Server returns validation error
   - Frontend shows error toast
   - Error logged in console

#### Test 24: Duplicate Email Registration
1. Try to register with existing email: `john@example.com`
2. **Expected:**
   - Server returns 400 error: "Email already exists"
   - Error toast displayed
   - User stays on register page

---

### 🔐 Security Tests

#### Test 25: Token Expiration
1. Log in and capture JWT token
2. Manually edit token to invalid value in localStorage
3. Try to access protected route
4. **Expected:**
   - API request fails (401 Unauthorized)
   - Redirected to login
   - Error toast shown

#### Test 26: Direct URL Access (Unauthorized)
1. Logout
2. Manually enter URL: `http://localhost:5173/admin/upload-image`
3. **Expected:** Redirected to login page

#### Test 27: Role-Based Access
1. Log in as client (john@example.com)
2. Try to access: `http://localhost:5173/admin/upload-image`
3. **Expected:** Redirected to home (photographer role required)

#### Test 28: CORS Headers
1. Open Network tab in DevTools
2. Make any API request from frontend
3. Check response headers for:
   - `access-control-allow-origin: http://localhost:5173`
4. **Expected:** CORS headers present

---

### 📱 Responsive Design

#### Test 29: Mobile Layout
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different breakpoints:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1024px)
4. **Expected:**
   - Navbar hamburger menu on mobile
   - Product grid responsive (1 col mobile, 3+ cols desktop)
   - Checkout form responsive
   - Cart sidebar accessible on mobile

#### Test 30: Touch Interactions
1. On mobile device or simulator
2. Test:
   - Cart icon tap
   - Product card tap/swipe
   - Menu toggle
3. **Expected:** All interactions work smoothly

---

### ⚡ Performance Tests

#### Test 31: Page Load Speed
1. Open DevTools → Network tab
2. Reload shop page
3. **Expected:**
   - Full page load < 3 seconds
   - Images lazy-loaded
   - No console errors

#### Test 32: API Response Time
1. Open DevTools → Network tab
2. Make requests:
   - GET /api/products: < 500ms
   - POST /api/auth/login: < 1s
   - POST /api/orders: < 1s
3. **Expected:** All responses within acceptable ranges

#### Test 33: Memory Usage
1. Open DevTools → Memory tab
2. Take heap snapshot
3. Perform actions (navigate, scroll, add to cart)
4. Take another snapshot
5. **Expected:** No significant memory leaks

---

## Troubleshooting Test Failures

### Products not loading on Shop page
- [ ] Backend running on port 5000?
- [ ] MongoDB connection working? Check `backend/server.js` logs
- [ ] Sample data seeded? Run `npm run seed`
- [ ] CORS configured? Check `CLIENT_URL` in `.env`

### Login fails with 401 error
- [ ] Check `.env` has `JWT_SECRET` set
- [ ] Verify user exists: Check MongoDB `users` collection
- [ ] Check email/password case sensitivity

### Cart not syncing with backend
- [ ] User authenticated? Check `localStorage` for `authToken`
- [ ] Backend cart endpoints working? Check `/api/cart/*` routes
- [ ] Mongoose Cart model properly linked to User?

### Images not uploading
- [ ] File size < 5MB?
- [ ] File type is JPEG/PNG?
- [ ] `backend/uploads/` directory exists?
- [ ] Check upload route in `backend/routes/products.js`

### Protected routes not working
- [ ] Check `useAuth()` hook returns `isAuthenticated` properly
- [ ] Verify `AuthContext.jsx` calls `/auth/me` on mount
- [ ] Check token is being sent in Authorization header

### Style issues (colors not matching)
- [ ] Tailwind CSS built? Check `npm run dev` output
- [ ] Check `tailwind.config.js` for color definitions
- [ ] Check component has `className` attributes

---

## Test Checklist

Use this checklist for regression testing:

```
Authentication:
- [ ] Register new user
- [ ] Login with credentials
- [ ] Logout
- [ ] Protected routes redirect
- [ ] Token stored in localStorage

Shopping:
- [ ] View product list
- [ ] Filter by category
- [ ] Search products
- [ ] Add to cart (guest)
- [ ] Add to cart (authenticated)
- [ ] Update cart quantity
- [ ] Remove from cart
- [ ] Clear cart

Checkout:
- [ ] Fill shipping address
- [ ] Use same address for billing
- [ ] Select payment method
- [ ] Place order
- [ ] Order created in database
- [ ] Cart clears after order

Profile:
- [ ] View profile
- [ ] Update profile info
- [ ] View photographer portfolio

Admin (Photographer):
- [ ] Upload product image
- [ ] Edit product
- [ ] Delete product
- [ ] View orders
- [ ] Update order status

Errors:
- [ ] Network error handling
- [ ] Form validation errors
- [ ] Server error handling
- [ ] Unauthorized access handling

Design:
- [ ] Mobile responsive
- [ ] Desktop layout
- [ ] All colors correct (indigo-600)
- [ ] Hover effects working
- [ ] Animations smooth
```

---

## Notes

- All timestamps should be in UTC
- Email notifications not implemented in this version
- Payment processing is simulated (not connected to Stripe/PayPal)
- Image uploads stored locally (not in cloud storage)
- For production, implement S3/Azure Blob Storage
