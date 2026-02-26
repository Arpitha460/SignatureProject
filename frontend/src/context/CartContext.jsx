// Cart Context - Global cart state management with localStorage persistence
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

// Cart item structure
// {
//   id: string,
//   name: string,
//   image: string,
//   category: string,
//   size: string,
//   color: { id, name, hex },
//   customMeasurements: object | null,
//   isCustomBuild: boolean,
//   price: number,
//   quantity: number
// }

const CART_STORAGE_KEY = 'signature_denim_cart';

// Business Rules - Pricing & Shipping (per requirements)
const GST_RATE = 0.18; // 18% GST (prices are inclusive)
const STANDARD_SHIPPING_COST = 99; // ₹99 flat shipping
const EXPRESS_SHIPPING_COST = 299; // ₹299 for express delivery
const FREE_SHIPPING_THRESHOLD = 2500; // Free shipping above ₹2,500
const COD_ADDITIONAL_CHARGE = 100; // ₹100 for Cash on Delivery
const CUSTOM_EMBROIDERY_MIN = 500;
const CUSTOM_EMBROIDERY_MAX = 1500;
const PREMIUM_FABRIC_UPGRADE = 1000;
const SPECIAL_STITCH_DETAILING = 500;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setCartItems(parsed);
        }
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
    }
    setIsLoaded(true);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
      } catch (error) {
        console.error('Error saving cart to localStorage:', error);
      }
    }
  }, [cartItems, isLoaded]);

  // Add item to cart
  const addToCart = useCallback((item) => {
    setCartItems((prev) => {
      // Check if item already exists (same id and size)
      const existingIndex = prev.findIndex(
        (i) => i.id === item.id && i.size === item.size && !i.isCustomBuild
      );

      if (existingIndex > -1 && !item.isCustomBuild) {
        // Update quantity if exists
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + (item.quantity || 1),
        };
        return updated;
      }

      // Add new item
      return [...prev, { ...item, quantity: item.quantity || 1 }];
    });

    // Open cart drawer when item added
    setIsCartOpen(true);
  }, []);

  // Remove item from cart
  const removeFromCart = useCallback((itemId, size, isCustomBuild = false) => {
    setCartItems((prev) => 
      prev.filter((item) => {
        if (isCustomBuild) {
          return !(item.id === itemId && item.isCustomBuild);
        }
        return !(item.id === itemId && item.size === size);
      })
    );
  }, []);

  // Update item quantity
  const updateQuantity = useCallback((itemId, size, newQuantity, isCustomBuild = false) => {
    if (newQuantity < 1) return;

    setCartItems((prev) =>
      prev.map((item) => {
        const match = isCustomBuild
          ? item.id === itemId && item.isCustomBuild
          : item.id === itemId && item.size === size;

        if (match) {
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  }, []);

  // Clear entire cart
  const clearCart = useCallback(() => {
    setCartItems([]);
    localStorage.removeItem(CART_STORAGE_KEY);
  }, []);

  // Calculate subtotal
  const calculateSubtotal = useCallback(() => {
    return cartItems.reduce((sum, item) => {
      const base = (item.price || 0) * (item.quantity || 1);
      const meas = (item.measurementCharge || 0) * (item.quantity || 1);
      const emb = (item.embroideryCharge || 0) * (item.quantity || 1);
      return sum + base + meas + emb;
    }, 0);
  }, [cartItems]);

  // Calculate GST
  const calculateGST = useCallback(() => {
    return Math.round(calculateSubtotal() * GST_RATE);
  }, [calculateSubtotal]);

  // Calculate shipping
  const calculateShipping = useCallback((shippingType = 'standard') => {
    const subtotal = calculateSubtotal();
    
    // Free shipping on orders above threshold
    if (subtotal >= FREE_SHIPPING_THRESHOLD && subtotal > 0) {
      return 0;
    }
    
    // Return appropriate shipping cost
    switch (shippingType) {
      case 'express':
        return EXPRESS_SHIPPING_COST;
      case 'standard':
      default:
        return subtotal > 0 ? STANDARD_SHIPPING_COST : 0;
    }
  }, [calculateSubtotal]);

  // Calculate total
  const calculateTotal = useCallback((shippingType = 'standard', paymentMethod = null) => {
    let total = calculateSubtotal() + calculateGST() + calculateShipping(shippingType);
    
    // Add COD charge if payment method is 'cod'
    if (paymentMethod === 'cod') {
      total += COD_ADDITIONAL_CHARGE;
    }
    
    return total;
  }, [calculateSubtotal, calculateGST, calculateShipping]);

  // Calculate COD charge
  const calculateCODCharge = useCallback((paymentMethod) => {
    return paymentMethod === 'cod' ? COD_ADDITIONAL_CHARGE : 0;
  }, []);

  // Get cart count
  const getCartCount = useCallback(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  // Toggle cart drawer
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const value = {
    cartItems,
    isCartOpen,
    isLoaded,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    calculateSubtotal,
    calculateGST,
    calculateShipping,
    calculateTotal,
    calculateCODCharge,
    getCartCount,
    openCart,
    closeCart,
    toggleCart,
    // Business Rule Constants
    FREE_SHIPPING_THRESHOLD,
    STANDARD_SHIPPING_COST,
    EXPRESS_SHIPPING_COST,
    COD_ADDITIONAL_CHARGE,
    GST_RATE,
    CUSTOM_EMBROIDERY_MIN,
    CUSTOM_EMBROIDERY_MAX,
    PREMIUM_FABRIC_UPGRADE,
    SPECIAL_STITCH_DETAILING,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;
