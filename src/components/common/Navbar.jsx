import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout, loading } = useAuth();

  // Don't render until auth state is determined
  if (loading) {
    return (
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold text-gray-900">PhotoPortfolio Pro</span>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="text-xl font-bold text-gray-900">
                PhotoPortfolio Pro
              </Link>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <NavLink 
                to="/portfolio" 
                className={({ isActive }) => 
                  `border-primary-500 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'
                  }`
                }
              >
                Portfolio
              </NavLink>
              <NavLink 
                to="/shop" 
                className={({ isActive }) => 
                  `border-primary-500 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'
                  }`
                }
              >
                Shop
              </NavLink>
              <NavLink 
                to="/services" 
                className={({ isActive }) => 
                  `border-primary-500 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'
                  }`
                }
              >
                Services
              </NavLink>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link 
                  to="/dashboard" 
                  className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link 
                  to="/login" 
                  className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;