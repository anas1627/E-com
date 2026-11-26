import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('nexstore_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem('nexstore_coupon');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('nexstore_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Sync coupon to localStorage
  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('nexstore_coupon', JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem('nexstore_coupon');
    }
  }, [appliedCoupon]);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const addToCart = (product, quantity = 1) => {
    const qty = Math.max(1, parseInt(quantity) || 1);
    const existingIndex = cartItems.findIndex(item => item.id === product.id);

    if (existingIndex > -1) {
      const currentQty = cartItems[existingIndex].quantity;
      const newQty = currentQty + qty;

      if (product.stock !== undefined && newQty > product.stock) {
        showToast(`Cannot add more than available stock (${product.stock})`, 'error');
        return false;
      }

      const updated = [...cartItems];
      updated[existingIndex].quantity = newQty;
      setCartItems(updated);
    } else {
      if (product.stock !== undefined && qty > product.stock) {
        showToast(`Cannot add more than available stock (${product.stock})`, 'error');
        return false;
      }

      setCartItems(prev => [
        ...prev,
        {
          id: product.id,
          name: product.name,
          slug: product.slug,
          price: product.price,
          compare_price: product.compare_price,
          image: Array.isArray(product.images) ? product.images[0] : (product.image || ''),
          stock: product.stock,
          quantity: qty
        }
      ]);
    }

    showToast(`Added "${product.name}" to cart!`);
    return true;
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prev =>
      prev.map(item => {
        if (item.id === productId) {
          if (item.stock !== undefined && newQuantity > item.stock) {
            showToast(`Max available stock is ${item.stock}`, 'error');
            return item;
          }
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
    showToast('Item removed from cart', 'info');
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  // Calculations
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = Math.round(cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0) * 100) / 100;

  // Coupon discount calculation
  let discountAmount = 0;
  if (appliedCoupon && subtotal >= (appliedCoupon.minPurchase || 0)) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * (appliedCoupon.discountValue / 100)) * 100) / 100;
    } else {
      discountAmount = Math.min(appliedCoupon.discountValue, subtotal);
    }
  }

  // Free shipping threshold: ₹8,400
  const freeShippingThreshold = 8400;
  const shippingFee = subtotal > 0 ? (subtotal >= freeShippingThreshold ? 0 : 999) : 0;
  const taxableSubtotal = Math.max(0, subtotal - discountAmount);
  const tax = Math.round((taxableSubtotal * 0.08) * 100) / 100;
  const grandTotal = Math.round((taxableSubtotal + shippingFee + tax) * 100) / 100;

  const applyCoupon = async (code) => {
    try {
      const data = await api.validateCoupon(code, subtotal);
      if (data.success) {
        setAppliedCoupon({
          code: data.coupon.code,
          discountType: data.coupon.discountType,
          discountValue: data.coupon.discountValue,
          discountAmount: data.coupon.discountAmount
        });
        showToast(data.message);
        return { success: true };
      }
    } catch (err) {
      showToast(err.message || 'Invalid coupon code', 'error');
      return { success: false, message: err.message };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        discountAmount,
        shippingFee,
        tax,
        grandTotal,
        freeShippingThreshold,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        toastMessage,
        showToast
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
