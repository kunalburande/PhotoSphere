import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import api from '../utils/api';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated, user } = useAuth();

  // Load cart from backend if authenticated, otherwise from localStorage
  useEffect(() => {
    const loadCart = async () => {
      if (isAuthenticated && user) {
        try {
          setLoading(true);
          const res = await api.get('/cart');
          setCartItems(res.data.cart.items || []);
        } catch (err) {
          console.error('Failed to load cart from backend:', err);
          // Fall back to localStorage
          const savedCart = localStorage.getItem('cart');
          if (savedCart) {
            setCartItems(JSON.parse(savedCart));
          }
        } finally {
          setLoading(false);
        }
      } else {
        // Load from localStorage for unauthenticated users
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          setCartItems(JSON.parse(savedCart));
        }
      }
    };
    loadCart();
  }, [isAuthenticated, user]);

  // Save cart to localStorage as fallback
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = useCallback(async (product) => {
    if (isAuthenticated && user) {
      try {
        const res = await api.post('/cart/add', {
          productId: product._id || product.id,
          quantity: 1
        });
        setCartItems(res.data.cart.items || []);
      } catch (err) {
        console.error('Failed to add to cart:', err);
        // Fall back to local cart
        setCartItems(prevItems => {
          const existingItem = prevItems.find(item => (item.product?._id || item.id) === (product._id || product.id));
          if (existingItem) {
            return prevItems.map(item =>
              (item.product?._id || item.id) === (product._id || product.id)
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          }
          return [...prevItems, { product, quantity: 1 }];
        });
      }
    } else {
      // Local cart for unauthenticated users
      setCartItems(prevItems => {
        const existingItem = prevItems.find(item => (item.product?._id || item.id) === (product._id || product.id));
        if (existingItem) {
          return prevItems.map(item =>
            (item.product?._id || item.id) === (product._id || product.id)
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [...prevItems, { product, quantity: 1 }];
      });
    }
  }, [isAuthenticated, user]);

  const removeFromCart = useCallback(async (productId) => {
    if (isAuthenticated && user) {
      try {
        const res = await api.delete(`/cart/remove/${productId}`);
        setCartItems(res.data.cart.items || []);
      } catch (err) {
        console.error('Failed to remove from cart:', err);
        // Fall back to local removal
        setCartItems(prevItems => prevItems.filter(item => (item.product?._id || item.id) !== productId));
      }
    } else {
      setCartItems(prevItems => prevItems.filter(item => (item.product?._id || item.id) !== productId));
    }
  }, [isAuthenticated, user]);

  const updateQuantity = useCallback(async (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    if (isAuthenticated && user) {
      try {
        const res = await api.put(`/cart/update/${productId}`, { quantity });
        setCartItems(res.data.cart.items || []);
      } catch (err) {
        console.error('Failed to update quantity:', err);
        // Fall back to local update
        setCartItems(prevItems =>
          prevItems.map(item =>
            (item.product?._id || item.id) === productId ? { ...item, quantity } : item
          )
        );
      }
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          (item.product?._id || item.id) === productId ? { ...item, quantity } : item
        )
      );
    }
  }, [isAuthenticated, user, removeFromCart]);

  const clearCart = useCallback(async () => {
    if (isAuthenticated && user) {
      try {
        const res = await api.delete('/cart/clear');
        setCartItems(res.data.cart.items || []);
      } catch (err) {
        console.error('Failed to clear cart:', err);
        setCartItems([]);
      }
    } else {
      setCartItems([]);
    }
  }, [isAuthenticated, user]);

  const cartTotal = cartItems.reduce(
    (total, item) => total + ((item.price || item.product?.price || 0) * item.quantity),
    0
  );

  const cartCount = cartItems.reduce(
    (count, item) => count + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        isCartOpen,
        setIsCartOpen,
        loading
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => React.useContext(CartContext);