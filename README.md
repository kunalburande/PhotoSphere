# PhotoSphere — Photo Portfolio & Booking Platform

A comprehensive full-stack photography platform with portfolio showcase, e-commerce marketplace, and booking system built with React, Node.js, Express, and MongoDB. Branded as PhotoSphere.

## 🌟 Features

### User & Authentication
- User registration and login with JWT authentication
- Profile management for clients and photographers
- Social media links and bio management
- Role-based access control (client, photographer, admin)

### Photography Marketplace
- Browse and purchase photography prints
- Digital downloads for photographers
- Advanced product filtering and search
- Product gallery with detailed views
- Stock management and availability tracking

### Shopping & Checkout
- Shopping cart with persistent storage
- Quantity management
- Multiple payment methods
- Shipping and billing address handling
- Order history and tracking

### Booking System
- Schedule photography sessions
- Calendar-based date selection
- Time slot management
- Booking status tracking (pending, confirmed, completed)
- Payment status management

### Dashboard & Management
- User order history
- Booking management for clients and photographers
- Profile editing
- Admin panel for system management

## 🏗️ Architecture

```
Frontend (React + Vite)          Backend (Express.js)          Database (MongoDB)
├── Components                  ├── Routes                     ├── Users
├── Pages                       ├── Controllers                ├── Products
├── Hooks                       ├── Middleware                 ├── Orders
├── Context (Auth, Cart)        ├── Models                     ├── Bookings
└── Utils (API, helpers)        └── Services                   └── Carts
```

## 📋 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Multer** - File uploads
- **bcryptjs** - Password hashing

### DevTools
- **ESLint** - Code quality
- **Nodemon** - Auto-reload
- **Environment variables** - Configuration

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- MongoDB (local or Atlas cloud)
- npm or yarn

### 1. Clone & Setup Backend

```bash
cd backend
npm install
```

Create `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/photosphere
JWT_SECRET=your_secret_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

Seed database:
```bash
npm run seed
```

Start backend:
```bash
npm run dev
```

### 2. Setup Frontend

```bash
npm install
```

Create `.env.local`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm run dev
```

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)
- `PUT /api/auth/profile` - Update profile (requires auth)

### Products
- `GET /api/products` - List products (with pagination & filtering)
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (photographers only)
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/:productId` - Update quantity
- `DELETE /api/cart/remove/:productId` - Remove item
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update status (admin)
- `PUT /api/orders/:id/cancel` - Cancel order

### Bookings
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get booking details
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id/status` - Update status
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Users
- `GET /api/users/photographers` - List photographers
- `GET /api/users/:id` - Get user profile

## 🔐 Authentication

### How It Works
1. User registers/logs in
2. Backend returns JWT token
3. Token stored in `localStorage`
4. Token sent in `Authorization: Bearer <token>` header
5. Backend validates token on protected routes

### Protected Routes
Routes requiring authentication are wrapped in `<ProtectedRoute>` component.

## 🎨 Frontend Structure

```
src/
├── assets/
│   ├── icons/
│   ├── images/
│   └── styles/
├── components/
│   ├── auth/           # Login, Register
│   ├── booking/        # Booking forms and calendar
│   ├── common/         # Navbar, Footer, Spinner
│   ├── dashboard/      # User dashboard
│   ├── gallary/        # Image gallery
│   └── marketplace/    # Shop, Cart, Checkout
├── context/
│   ├── AuthContext.jsx
│   ├── BookingContext.jsx
│   └── CartContext.jsx
├── hooks/
│   ├── useAuth.js
│   ├── useCart.js
│   └── useApi.js
├── pages/              # Page-level components
├── utils/              # API client, helpers
└── App.jsx
```

## 🔧 Useful Commands

### Frontend
```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Check code quality
```

### Backend
```bash
npm run dev       # Start with auto-reload
npm start         # Start production
npm run seed      # Populate database
```

## 📱 Responsive Design

- Mobile-first approach with Tailwind CSS
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly buttons and inputs
- Optimized for all device sizes

## 🧪 Testing

### Frontend Testing
```bash
npm test
```

### Backend Testing
```bash
cd backend
npm test
```

## 📦 Deployment

### Frontend (Netlify/Vercel)
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add env var: `VITE_API_BASE_URL=https://your-api.com/api`

### Backend (Heroku/Railway)
1. Set environment variables on platform
2. Set start command: `npm start`
3. Configure MongoDB Atlas connection

## 🐛 Troubleshooting

### Backend won't start
- Check port 5000 isn't in use
- Verify MongoDB connection
- Check `.env` file is created

### API calls failing
- Ensure backend is running on port 5000
- Check `VITE_API_BASE_URL` is correct
- Look for CORS errors in browser console

### Login/Auth issues
- Clear localStorage: `localStorage.clear()`
- Check backend JWT_SECRET is set
- Verify token in Network tab

### Cart not syncing
- For guests: uses localStorage only
- For authenticated: syncs with backend
- Check cart endpoint is accessible

## 📖 Additional Resources

- [Backend README](./backend/README.md) - Backend setup and API docs
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Express.js](https://expressjs.com)
- [MongoDB](https://docs.mongodb.com)

## 👥 Sample Credentials

After running `npm run seed` in backend:
- **Photographer**: sarah@example.com / password123
- **Client**: john@example.com / password123

## 📄 License

ISC

## 🤝 Support

For issues or questions, refer to the README files in each directory or contact the development team.

## Environment Variables

`REACT_APP_API_BASE_URL` - Base URL for the backend API  
`REACT_APP_STRIPE_PUBLIC_KEY` - Stripe publishable key  
`REACT_APP_CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name  
`REACT_APP_CLOUDINARY_UPLOAD_PRESET` - Cloudinary upload preset