import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { addToast } = useToast();
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('rj_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('rj_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1, selectedColor = null) => {
    setCartItems((prevItems) => {
      const colorName = selectedColor || (product.colors && product.colors[0]?.name) || '';
      const existingIndex = prevItems.findIndex(
        (item) => item.product === product._id && item.color === colorName
      );

      const effectivePrice = product.discountPrice > 0 ? product.discountPrice : product.price;

      if (existingIndex > -1) {
        const updated = [...prevItems];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex].quantity = product.stock ? Math.min(newQty, product.stock) : newQty;
        return updated;
      } else {
        return [
          ...prevItems,
          {
            product: product._id,
            name: product.name,
            slug: product.slug,
            image: (product.images && product.images[0]) || '',
            price: effectivePrice,
            originalPrice: product.price,
            quantity: Math.min(quantity, product.stock || 99),
            color: colorName,
            stock: product.stock,
          },
        ];
      }
    });
    if (addToast) addToast(`Added ${product.name} to cart`, 'success');
  };

  const updateQuantity = (productId, color, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId, color);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.product === productId && item.color === color) {
          const maxQty = item.stock ? Math.min(newQuantity, item.stock) : newQuantity;
          return { ...item, quantity: maxQty };
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId, color) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.product === productId && item.color === color))
    );
    if (addToast) addToast('Item removed from cart', 'amber');
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const itemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingCost = subtotal >= 50000 || subtotal === 0 ? 0 : 500;
  const total = subtotal + shippingCost;
  const freeShippingThreshold = 50000;
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        itemsCount,
        subtotal,
        shippingCost,
        total,
        freeShippingThreshold,
        freeShippingProgress,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
