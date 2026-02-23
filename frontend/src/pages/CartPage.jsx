// Cart Page - Full cart view with price breakdown
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowLeft, ArrowRight, Truck, Shield } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartItem } from '@/components/common/CartItem';
import { useCart } from '@/context/CartContext';

const CartPage = () => {
  const navigate = useNavigate();
  const {
    cartItems,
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

  return (
    <div className="min-h-screen bg-luxury-bg" data-testid="cart-page">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-luxury-muted mb-8">
            <button onClick={() => navigate(-1)} className="hover:text-luxury-accent transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-luxury-text">Shopping Cart</span>
          </nav>

          {cartItems.length === 0 ? (
            /* Empty Cart State */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <ShoppingBag className="w-24 h-24 text-luxury-muted/30 mx-auto mb-6" />
              <h1 
                className="font-display text-2xl md:text-3xl tracking-[0.2em] uppercase text-luxury-text mb-4"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                Your Cart is Empty
              </h1>
              <p className="text-luxury-muted font-body mb-8">
                Looks like you haven't added anything to your cart yet.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/men')}
                className="inline-flex items-center gap-3 bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg px-8 py-4 transition-colors duration-300"
              >
                <span className="text-xs tracking-[0.2em] uppercase font-body">Start Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ) : (
            /* Cart with Items */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-8">
                <div className="flex items-center justify-between mb-6">
                  <h1 
                    className="font-display text-2xl md:text-3xl tracking-[0.2em] uppercase text-luxury-text"
                    style={{ fontFamily: "'Cinzel', serif" }}
                  >
                    Shopping Cart
                  </h1>
                  <span className="text-sm text-luxury-muted font-body">
                    {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <AnimatePresence mode="popLayout">
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <CartItem
                        key={`${item.id}-${item.size}-${item.isCustomBuild ? 'custom' : 'standard'}`}
                        item={item}
                      />
                    ))}
                  </div>
                </AnimatePresence>

                {/* Continue Shopping */}
                <button
                  onClick={() => navigate('/men')}
                  className="mt-8 flex items-center gap-2 text-sm text-luxury-muted hover:text-luxury-accent transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Continue Shopping</span>
                </button>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-panel p-6 lg:p-8 sticky top-24"
                >
                  <h2 className="text-sm tracking-[0.2em] uppercase text-luxury-text font-body mb-6">
                    Order Summary
                  </h2>

                  {/* Free Shipping Progress */}
                  {freeShippingRemaining > 0 && (
                    <div className="bg-luxury-bg/50 p-4 border border-luxury-border mb-6">
                      <div className="flex items-center gap-2 text-xs text-luxury-muted mb-2">
                        <Truck className="w-4 h-4" />
                        <span>Add ₹{freeShippingRemaining.toLocaleString()} more for free shipping</span>
                      </div>
                      <div className="h-1.5 bg-luxury-border rounded-full overflow-hidden">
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
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-sm text-luxury-muted font-body">Subtotal</span>
                      <span className="text-sm text-luxury-text">₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-luxury-muted font-body">GST (18%)</span>
                      <span className="text-sm text-luxury-text">₹{gst.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-luxury-muted font-body">Shipping</span>
                      <span className={`text-sm ${shipping === 0 ? 'text-green-500' : 'text-luxury-text'}`}>
                        {shipping === 0 ? 'Free' : `₹${shipping}`}
                      </span>
                    </div>
                    <div className="pt-4 border-t border-luxury-border flex justify-between">
                      <span className="text-luxury-text font-body">Total</span>
                      <span className="text-2xl text-luxury-accent font-display" data-testid="cart-total">
                        ₹{total.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate('/checkout')}
                    className="w-full flex items-center justify-center gap-3 bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg py-4 transition-colors duration-300"
                    data-testid="checkout-btn"
                  >
                    <span className="text-xs tracking-[0.2em] uppercase font-body">Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                  {/* Trust Badges */}
                  <div className="mt-6 pt-6 border-t border-luxury-border">
                    <div className="flex items-center gap-3 text-xs text-luxury-muted">
                      <Shield className="w-4 h-4 text-luxury-accent" />
                      <span>Secure checkout with SSL encryption</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CartPage;
