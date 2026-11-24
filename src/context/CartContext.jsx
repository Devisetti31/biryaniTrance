import React, { createContext, useContext, useState, useEffect } from 'react';
import './CartContext.css';

const CART_STORAGE_KEY = 'saffron_vine_demo_cart_v1';
const ORDERS_STORAGE_KEY = 'biryanitrans_placed_orders_v1';

const CartContext = createContext(undefined);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [lastAddedMessage, setLastAddedMessage] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage write errors
    }
  }, [orders]);

  const addToCart = (item, quantity = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.item.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { item, quantity }];
    });

    setLastAddedMessage(`Added ${quantity} × ${item.name} to your table order`);
  };

  useEffect(() => {
    if (!lastAddedMessage) return;
    const timer = setTimeout(() => {
      setLastAddedMessage(null);
    }, 3000);
    return () => clearTimeout(timer);
  }, [lastAddedMessage]);

  const removeFromCart = (itemId) => {
    setItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId ? { ...entry, quantity } : entry
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = items.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
  const estimatedTax = +(subtotal * 0.085).toFixed(2);
  const estimatedTotal = +(subtotal + estimatedTax).toFixed(2);

  const placeOrder = (customerName) => {
    const randomTable = Math.floor(Math.random() * 10) + 1;
    const trimmedName = customerName.trim() || 'Walk-In Guest';
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      customerName: trimmedName,
      tableNumber: randomTable,
      totalItems,
      subtotal,
      dishes: [...items],
      placedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setItems([]);
    return newOrder;
  };

  const removeOrder = (orderId) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  const clearOrders = () => {
    setOrders([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        orders,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        placeOrder,
        removeOrder,
        clearOrders,
        totalItems,
        subtotal,
        estimatedTax,
        estimatedTotal,
        lastAddedMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
};
