import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('isn_cart');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.filter((item) => item && typeof item === 'object' && item.id);
      }
      return [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      const safe = Array.isArray(cart) ? cart.filter((item) => item && item.id) : [];
      localStorage.setItem('isn_cart', JSON.stringify(safe));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  const addToCart = (course) => {
    if (!course || !course.id) return;
    setCart((prev) => {
      const list = Array.isArray(prev) ? prev.filter(Boolean) : [];
      if (list.some((item) => item && item.id === course.id)) {
        return list;
      }
      return [...list, course];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (courseId) => {
    setCart((prev) => {
      const list = Array.isArray(prev) ? prev.filter(Boolean) : [];
      return list.filter((item) => item && item.id !== courseId);
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const isInCart = (courseId) => {
    const list = Array.isArray(cart) ? cart.filter(Boolean) : [];
    return list.some((item) => item && item.id === courseId);
  };

  const safeList = Array.isArray(cart) ? cart.filter(Boolean) : [];

  const cartTotal = safeList.reduce((sum, item) => {
    if (!item) return sum;
    const priceStr = item.price || String(item.numericPrice || '');
    const cleanNum = parseInt(String(priceStr).replace(/[^0-9]/g, ''), 10);
    return sum + (isNaN(cleanNum) ? 0 : cleanNum);
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart: safeList,
        addToCart,
        removeFromCart,
        clearCart,
        isInCart,
        cartCount: safeList.length,
        cartTotal,
        isCartOpen,
        setIsCartOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
