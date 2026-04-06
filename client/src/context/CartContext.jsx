import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { userId } = useAuth();

  // 1. Fetch the exact cart state directly from the Flask database
  const fetchCart = useCallback(async () => {
    if (!userId) {
      setCart([]);
      return;
    }

    try {
      // Use a timestamp or cache-buster if needed to ensure fresh data
      const url = `http://localhost:3000/api/cart?userId=${userId}&t=${Date.now()}`;
      const response = await fetch(url);
      
      if (response.ok) {
        const data = await response.json();
        console.log("Fetched cart:", data.cart); // Debug log
        // Ensure we are setting an array even if data.cart is null
        localStorage.setItem('usename', data.username)
        setCart(data.cart || []); 
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  }, [userId]);

  // Sync with backend on login or whenever userId changes
  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // 2. Add to cart
  const addToCart = async (product, quantity = 1) => {
    if (!userId) return;

    try {
      const response = await fetch(`http://localhost:3000/api/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          productId: product.mid || product.id, 
          quantity,
          userId 
        }),
      });

      if (response.ok) {
        await fetchCart(); // Refresh display
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  // 3. Update quantity (Triggered by your Dropdown)
  const updateQuantity = async (id, quantity) => {
    if (!userId) return;

    // Local UI Optimization: Optional
    // You could update local state first for "snappy" feel, 
    // but fetchCart after response is safer for data integrity.

    try {
      const response = await fetch(`http://localhost:3000/api/cart/update`, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          productId: id, 
          quantity: parseInt(quantity), 
          userId
        }),
      });

      if (response.ok) {
        // This is what updates the display in Cart.jsx
        const data = await response.json();
        if (data.cart){
          setCart((prevCart) => 
            prevCart.map((item) => 
              String(item.id) === String(id) || String(item.mid) === String(id) 
                ? { ...item, qty: quantity } // <-- Use 'quantity' here!
                : item
            )
          ); // Update local state with new cart from backend
        }
        else{
          await fetchCart(); // Fallback to fetching entire cart if not returned
        }
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  // 4. Remove from cart
  const removeFromCart = async (id) => {
    if (!userId) return;

    try {
      const response = await fetch(`http://localhost:3000/api/cart/remove`, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: id, userId }),
      });

      if (response.ok) {
        await fetchCart();
      }
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const clearCart = async () => {
    if (!userId) return;
    try {
      const response = await fetch(`http://localhost:3000/api/cart/clear`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });
      if (response.ok) setCart([]);
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};