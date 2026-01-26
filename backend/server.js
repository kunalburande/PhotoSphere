const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

// Provide a safe default for development when JWT_SECRET isn't set
if (!process.env.JWT_SECRET) {
  console.warn('Warning: JWT_SECRET not set. Using default development secret.');
  process.env.JWT_SECRET = 'dev_secret_change_me';
}
const app = express();

// Middleware
// Restrict CORS to the frontend origin when provided, otherwise allow localhost Vite default
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/photoportfolio', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/products', require('./routes/products'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  
  // Handle validation errors
  if (err.array && typeof err.array === 'function') {
    return res.status(400).json({ errors: err.array() });
  }
  
  // Handle Mongoose validation errors
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: 'Validation error', details: err.message });
  }
  
  // Handle MongoDB duplicate key errors
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({ message: `${field} already exists` });
  }
  
  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ message: 'Invalid token' });
  }
  
  // Default error response
  res.status(err.status || 500).json({ 
    message: err.message || 'Something went wrong!' 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`✓ Server running on port ${PORT}`);
  console.log(`✓ MongoDB: ${process.env.MONGODB_URI ? 'Connected' : 'Connecting...'}`);
  console.log(`✓ CORS Origin: ${process.env.CLIENT_URL || 'http://localhost:5173'}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('\n📚 API Documentation:');
  console.log(`   POST   /api/auth/register      - Register user`);
  console.log(`   POST   /api/auth/login         - Login user`);
  console.log(`   GET    /api/products           - List products`);
  console.log(`   GET    /api/users/photographers - List photographers`);
  console.log(`   POST   /api/bookings           - Create booking`);
  console.log(`   GET    /api/cart               - Get cart`);
  console.log(`   POST   /api/orders             - Create order`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n🛑 SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed');
    mongoose.connection.close(false, () => {
      console.log('MongoDB connection closed');
      process.exit(0);
    });
  });
});