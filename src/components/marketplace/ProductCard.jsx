import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart }) => {
  const imageUrl = product.images?.[0]?.url || 'https://via.placeholder.com/400x300';
  const category = product.category || 'product';
  const photographer = product.photographer?.name || 'Unknown';

  return (
    <div className="group bg-paper rounded-xl shadow-sm hover:shadow-xl overflow-hidden transition-all duration-300 transform hover:-translate-y-1">
      {/* Image Container */}
      <Link to={`/product/${product._id}`} className="block relative overflow-hidden bg-paper h-64">
        <img
          src={imageUrl}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x300';
          }}
        />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-block bg-gold text-ink px-3 py-1 rounded-full text-xs font-semibold capitalize">
            {category}
          </span>
        </div>

        {/* Availability Badge */}
        {product.stock && product.stock < 5 && (
          <div className="absolute top-4 right-4">
            <span className="inline-block bg-coral text-paper px-3 py-1 rounded-full text-xs font-semibold">
              Limited Stock
            </span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-5">
        {/* Photographer Info */}
        <p className="text-xs text-muted font-medium mb-2">
          by <span className="text-ink hover:underline">{photographer}</span>
        </p>

        {/* Title */}
        <Link to={`/product/${product._id}`} className="block">
          <h3 className="text-lg font-semibold text-ink line-clamp-2 group-hover:text-gold transition">
            {product.title}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-sm text-muted mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Rating & Reviews */}
        <div className="flex items-center mt-3 mb-4">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">(24 reviews)</span>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          {/* Price */}
          <div>
            <span className="text-2xl font-bold text-ink">
              ${product.price?.toFixed(2) || '0.00'}
            </span>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={() => onAddToCart(product)}
            className="bg-ink hover:bg-charcoal text-paper px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center space-x-2 group/btn"
          >
            <span>Add</span>
            <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 10l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;