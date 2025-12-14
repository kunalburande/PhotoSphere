import React from 'react';
import { Link } from 'react-router-dom';

const AdminPanel = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-6">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link 
          to="/admin/upload-image" 
          className="p-6 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all"
        >
          <h3 className="font-medium text-lg mb-2">Upload Images</h3>
          <p className="text-gray-600">Add new photos to your portfolio</p>
        </Link>
        <Link 
          to="/admin/manage-products" 
          className="p-6 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all"
        >
          <h3 className="font-medium text-lg mb-2">Manage Products</h3>
          <p className="text-gray-600">Edit or remove products from your shop</p>
        </Link>
        <Link 
          to="/admin/manage-orders" 
          className="p-6 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all"
        >
          <h3 className="font-medium text-lg mb-2">Manage Orders</h3>
          <p className="text-gray-600">View and process customer orders</p>
        </Link>
        <Link 
          to="/admin/manage-bookings" 
          className="p-6 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all"
        >
          <h3 className="font-medium text-lg mb-2">Manage Bookings</h3>
          <p className="text-gray-600">View and confirm service bookings</p>
        </Link>
      </div>
    </div>
  );
};

export default AdminPanel;