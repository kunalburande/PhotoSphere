import React, { useState, useEffect } from 'react';
import { useCart } from '../hooks/useCart';
import ProductCard from '../components/marketplace/ProductCard';
import ProductFilter from '../components/marketplace/ProductFilter';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ToastNotification from '../components/common/ToastNotification';
import api from '../utils/api';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState({ message: '', type: '' });
  const [filters, setFilters] = useState({
    category: '',
    search: '',
    page: 1,
    limit: 12
  });
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');
        let url = '/products?';
        
        if (filters.category) url += `category=${filters.category}&`;
        if (filters.search) url += `search=${filters.search}&`;
        url += `page=${filters.page}&limit=${filters.limit}`;

        const res = await api.get(url);
        setProducts(res.data.products || []);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError('Failed to load products. Please try again.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters]);

  const handleAddToCart = (product) => {
    addToCart(product);
    setToast({
      message: `${product.title} added to cart!`,
      type: 'success'
    });
    setTimeout(() => setToast({ message: '', type: '' }), 3000);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters, page: 1 }));
  };

  const categories = ['', 'print', 'digital', 'service', 'package'];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Photography Shop</h1>
          <p className="text-gray-600">Discover stunning photography prints and services</p>
        </div>

        {toast.message && (
          <ToastNotification type={toast.type} message={toast.message} />
        )}
        
        {error && (
          <ToastNotification type="error" message={error} />
        )}

        <div className="flex gap-6">
          {/* Sidebar Filter */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <ProductFilter 
              categories={categories}
              onFilterChange={handleFilterChange}
              currentFilters={filters}
            />
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <LoadingSpinner />
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg">
                <p className="text-lg text-gray-500">No products found matching your criteria</p>
                <p className="text-sm text-gray-400 mt-2">Try adjusting your filters</p>
              </div>
            ) : (
              <div>
                <p className="text-sm text-gray-600 mb-4">
                  Showing products
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map(product => (
                    <ProductCard 
                      key={product._id} 
                      product={product} 
                      onAddToCart={() => handleAddToCart(product)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;