import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const saved = localStorage.getItem('rj_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync with API when user logs in
  useEffect(() => {
    const fetchWishlist = async () => {
      if (isAuthenticated) {
        try {
          const res = await api.get('/wishlist');
          if (res.data?.success && res.data.wishlist?.products) {
            setWishlistItems(res.data.wishlist.products);
            localStorage.setItem('rj_wishlist', JSON.stringify(res.data.wishlist.products));
          }
        } catch (err) {
          console.warn('Could not sync wishlist from server', err.message);
        }
      }
    };
    fetchWishlist();
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('rj_wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const toggleWishlist = async (product) => {
    const productId = product._id || product;
    const exists = wishlistItems.some((item) => (item._id || item) === productId);

    if (exists) {
      setWishlistItems((prev) => prev.filter((item) => (item._id || item) !== productId));
      if (isAuthenticated) {
        try {
          await api.delete(`/wishlist/${productId}`);
        } catch (err) {
          console.error('Failed to remove from server wishlist', err);
        }
      }
    } else {
      setWishlistItems((prev) => [...prev, product]);
      if (isAuthenticated) {
        try {
          await api.post(`/wishlist/${productId}`);
        } catch (err) {
          console.error('Failed to add to server wishlist', err);
        }
      }
    }
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => (item._id || item) === productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
