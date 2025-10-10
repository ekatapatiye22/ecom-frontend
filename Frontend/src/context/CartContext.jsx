import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item._id === product._id);
      if (existingItem) {
        return prevCart.map(item =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const incrementQuantity = (productId) => {
    setCart(prevCart => {
      return prevCart.map(item =>
        item._id === productId ? { ...item, quantity: item.quantity + 1 } : item
      );
    });
  };

  const decrementQuantity = (productId) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item._id === productId);
      if (existingItem && existingItem.quantity === 1) {
        return prevCart.filter(item => item._id !== productId);
      } else if (existingItem) {
        return prevCart.map(item =>
          item._id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCart;
    });
  };

  const getCartItemQuantity = (productId) => {
    const item = cart.find(item => item._id === productId);
    return item ? item.quantity : 0;
  };

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, incrementQuantity, decrementQuantity, getCartItemQuantity }}>
      {children}
    </CartContext.Provider>
  );
};
