import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/marketplace/ProductCard';
import ProductFilter from '../components/marketplace/ProductFilter';
import api from '../utils/api';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: 'all',
    minPrice: 0,
    maxPrice: 1000,
    sortBy: 'newest'
  });
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let url = '/products?';
        if (filters.category !== 'all') url += `category=${filters.category}&`;
        url += `minPrice=${filters.minPrice}&maxPrice=${filters.maxPrice}&sort=${filters.sortBy}`;
        
        const res = await api.get(url);
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, [filters]);

  const categories = ['all', 'prints', 'digital', 'services'];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Shop</h1>
      
      <ProductFilter 
        categories={categories}
        priceRange={{ min: 0, max: 1000 }}
        onFilterChange={setFilters}
      />
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No products found matching your criteria
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={addToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;