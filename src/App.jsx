import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { BookingProvider } from './context/BookingContext';
import ErrorBoundary from './components/common/ErrorBoundary';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Shop from './pages/Shop';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import Checkout from './pages/Checkout';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import ProtectedRoute from './components/common/ProtectedRoute';
import UploadImage from './pages/admin/UploadImage';
import ManageOrders from './pages/admin/ManageOrders';
import ManageProducts from './pages/admin/ManageProducts';
import ManageBookings from './pages/admin/ManageBookings';
import './App.css';
import useTheme from './hooks/useTheme';

function App() {
  useTheme();
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <CartProvider>
            <BookingProvider>
              <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/login" element={<LoginForm />} />
                    <Route path="/register" element={<RegisterForm />} />
                    <Route path="/checkout" element={<Checkout />} />
                    
                    <Route path="/dashboard" element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/admin/upload-image" element={
                      <ProtectedRoute requiredRole="photographer">
                        <UploadImage />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/admin/manage-orders" element={
                      <ProtectedRoute requiredRole="photographer">
                        <ManageOrders />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/admin/manage-products" element={
                      <ProtectedRoute requiredRole="photographer">
                        <ManageProducts />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/admin/manage-bookings" element={
                      <ProtectedRoute requiredRole="photographer">
                        <ManageBookings />
                      </ProtectedRoute>
                    } />
                  </Routes>
                </main>
                <Footer />
              </div>
            </BookingProvider>
          </CartProvider>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;