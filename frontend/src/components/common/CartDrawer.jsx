// CartDrawer Component - Slide-in cart panel
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { CartItem } from './CartItem';

export const CartDrawer = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    isCartOpen,
    closeCart,
    calculateSubtotal,
    calculateGST,
    calculateShipping,
    calculateTotal,
    FREE_SHIPPING_THRESHOLD,
  } = useCart();

  const subtotal = calculateSubtotal();
  const gst = calculateGST();
  const shipping = calculateShipping();
  const total = calculateTotal();
  const freeShippingRemaining = FREE_SHIPPING_THRESHOLD - subtotal;

  const handleGoToCart = () => {
    closeCart();
    navigate('/cart');
  };

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={closeCart}
            data-testid="cart-backdrop"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-[400px] bg-luxury-surface border-l border-luxury-border z-50 flex flex-col"
            data-testid="cart-drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-luxury-border">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-luxury-accent" />
                <h2 className="text-sm tracking-[0.2em] uppercase text-luxury-text font-body">
                  Your Cart
                </h2>
                <span className="text-xs text-luxury-muted">
                  ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
                </span>
              </div>
              <button
                onClick={closeCart}
                className="p-2 text-luxury-muted hover:text-luxury-text transition-colors"
                data-testid="close-cart-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingBag className="w-16 h-16 text-luxury-muted/30 mb-4" />
                  <p className="text-luxury-muted font-body">Your cart is empty</p>
                  <button
                    onClick={() => {
                      closeCart();
                      navigate('/men');
                    }}
                    className="mt-6 text-sm text-luxury-accent hover:underline"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {cartItems.map((item) => (
                    <CartItem
                      key={`${item.id}-${item.size}-${item.isCustomBuild ? 'custom' : 'standard'}`}
                      item={item}
                      compact
                    />
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer - Price Summary */}
            {cartItems.length > 0 && (
              <div className="border-t border-luxury-border p-6 space-y-4">
                {/* Free Shipping Progress */}
                {freeShippingRemaining > 0 && (
                  <div className="bg-luxury-bg/50 p-3 border border-luxury-border">
                    <div className="flex items-center gap-2 text-xs text-luxury-muted mb-2">
                      <Truck className="w-4 h-4" />
                      <span>Add ₹{freeShippingRemaining.toLocaleString()} more for free shipping</span>
                    </div>
                    <div className="h-1 bg-luxury-border rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-luxury-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                )}

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-luxury-muted font-body">Subtotal</span>
                    <span className="text-luxury-text">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-luxury-muted font-body">GST (18%)</span>
                    <span className="text-luxury-text">₹{gst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-luxury-muted font-body">Shipping</span>
                    <span className={shipping === 0 ? 'text-green-500' : 'text-luxury-text'}>
                      {shipping === 0 ? 'Free' : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-luxury-border flex justify-between">
                    <span className="text-luxury-text font-body">Total</span>
                    <span className="text-xl text-luxury-accent font-display">
                      ₹{total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 pt-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCheckout}
                    className="w-full flex items-center justify-center gap-3 bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg py-4 transition-colors duration-300"
                    data-testid="drawer-checkout-btn"
                  >
                    <span className="text-xs tracking-[0.2em] uppercase font-body">Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                  
                  <button
                    onClick={handleGoToCart}
                    className="w-full py-3 border border-luxury-border text-luxury-muted hover:text-luxury-text hover:border-luxury-accent transition-colors duration-300 text-xs tracking-[0.15em] uppercase font-body"
                    data-testid="drawer-view-cart-btn"
                  >
                    View Full Cart
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
