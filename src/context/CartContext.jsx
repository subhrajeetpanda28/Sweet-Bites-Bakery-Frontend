// src/context/CartContext.jsx
import React, { createContext, useState } from "react";

// 1️⃣ Create the context
export const CartContext = createContext();

// 2️⃣ Create the provider
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Function to add a product to cart
  const addToCart = (product) => {
    // Check if exact product (id + name + image) exists
    const existing = cart.find(
      (item) =>
        item.id === product.id &&
        item.name === product.name &&
        item.image === product.image
    );

    if (existing) {
      // If exists, increase quantity
      setCart(
        cart.map((item) =>
          item.id === product.id &&
          item.name === product.name &&
          item.image === product.image
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      // If new product, add with quantity 1
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Function to remove a product from cart
  const removeFromCart = (id, name, image) => {
    setCart(
      cart.filter(
        (item) =>
          !(item.id === id && item.name === name && item.image === image)
      )
    );
  };

  // Function to increase quantity
  const increaseQuantity = (id, name, image) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.name === name && item.image === image
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Function to decrease quantity
  const decreaseQuantity = (id, name, image) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.name === name && item.image === image
          ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
          : item
      )
    );
  };

  // Function to clear the cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
