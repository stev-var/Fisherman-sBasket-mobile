import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number; // e.g. 1.0, 1.5 kg
  cleaningOption: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, cleaningOption: string) => void;
  removeFromCart: (productId: string, cleaningOption: string) => void;
  updateQuantity: (productId: string, cleaningOption: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product, quantity: number, cleaningOption: string) => {
    setCart((prevCart) => {
      // Find if item already exists with the same ID AND the same cleaning option
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.cleaningOption === cleaningOption
      );

      if (existingItemIndex > -1) {
        // Increment quantity
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity = parseFloat(
          (newCart[existingItemIndex].quantity + quantity).toFixed(1)
        );
        return newCart;
      } else {
        // Add new item
        return [...prevCart, { product, quantity, cleaningOption }];
      }
    });
  };

  const removeFromCart = (productId: string, cleaningOption: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) => !(item.product.id === productId && item.cleaningOption === cleaningOption)
      )
    );
  };

  const updateQuantity = (productId: string, cleaningOption: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, cleaningOption);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.cleaningOption === cleaningOption
          ? { ...item, quantity: parseFloat(quantity.toFixed(1)) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((count, item) => count + 1, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
