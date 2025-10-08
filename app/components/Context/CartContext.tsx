

"use client";

import React, { createContext, useContext, useEffect, useState, useMemo } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart doit être utilisé dans un CartProvider");
  return context;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Charger depuis localStorage
  useEffect(() => {
    const raw = localStorage.getItem("cart_v1");
    if (raw) setCart(JSON.parse(raw));
  }, []);

  // Sauvegarder dans localStorage
  useEffect(() => {
    localStorage.setItem("cart_v1", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: Omit<CartItem, "quantity">, qty = 1) => {
    setCart(prev => {
      const found = prev.find(p => p.id === item.id);
      if (found) return prev.map(p => p.id === item.id ? { ...p, quantity: p.quantity + qty } : p);
      return [...prev, { ...item, quantity: qty }];
    });
  };

  const increment = (id: string) =>
    setCart(prev => prev.map(p => p.id === id ? { ...p, quantity: p.quantity + 1 } : p));

  const decrement = (id: string) =>
    setCart(prev => prev.map(p => p.id === id ? { ...p, quantity: p.quantity - 1 } : p).filter(p => p.quantity > 0));

  const removeFromCart = (id: string) =>
    setCart(prev => prev.filter(p => p.id !== id));

  const clearCart = () => setCart([]);

  const totalItems = useMemo(() => cart.reduce((acc, p) => acc + p.quantity, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((acc, p) => acc + p.quantity * p.price, 0), [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, increment, decrement, removeFromCart, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};
