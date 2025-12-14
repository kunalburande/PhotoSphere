import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.username}!</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Your Portfolio</h2>
          <p className="text-gray-600 mb-4">Manage your photo galleries and collections</p>
          <Link 
            to="/admin/upload-image" 
            className="inline-block bg-primary-500 text-white py-2 px-4 rounded-md hover:bg-primary-600"
          >
            Upload Images
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Your Shop</h2>
          <p className="text-gray-600 mb-4">Manage products, orders, and sales</p>
          <Link 
            to="/admin/manage-products" 
            className="inline-block bg-primary-500 text-white py-2 px-4 rounded-md hover:bg-primary-600 mr-4"
          >
            Manage Products
          </Link>
          <Link 
            to="/admin/manage-orders" 
            className="inline-block bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300"
          >
            View Orders
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Your Services</h2>
          <p className="text-gray-600 mb-4">Manage bookings and appointments</p>
          <Link 
            to="/admin/manage-bookings" 
            className="inline-block bg-primary-500 text-white py-2 px-4 rounded-md hover:bg-primary-600"
          >
            Manage Bookings
          </Link>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Quick Stats</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-500">Portfolio Views</h3>
            <p className="text-2xl font-bold">1,245</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-500">Total Sales</h3>
            <p className="text-2xl font-bold">$3,450</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-500">New Messages</h3>
            <p className="text-2xl font-bold">12</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-500">Upcoming Bookings</h3>
            <p className="text-2xl font-bold">5</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;