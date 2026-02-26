// Order Success Page - Order confirmation with animated success
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Package, Truck, ArrowRight, MapPin, Calendar } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const OrderSuccessPage = () => {
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {
    // Load order data from localStorage (persisted orders)
    const raw = localStorage.getItem('signature_denim_lastOrder') || localStorage.getItem('lastOrder');
    if (raw) {
      setOrderData(JSON.parse(raw));
    } else {
      // No order data, redirect to home
      navigate('/');
    }
  }, [navigate]);

  if (!orderData) {
    return null;
  }

  // Calculate estimated delivery (7 days from now)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 7);
  const formattedDeliveryDate = deliveryDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-luxury-bg" data-testid="order-success-page">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6 max-w-3xl">
          {/* Success Animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: 'spring',
              stiffness: 200,
              damping: 15,
              delay: 0.2 
            }}
            className="flex justify-center mb-8"
          >
            <div className="relative">
              {/* Outer ring animation */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-luxury-accent"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeOut'
                }}
              />
              
              {/* Success circle */}
              <motion.div
                className="w-24 h-24 rounded-full bg-luxury-accent flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                >
                  <Check className="w-12 h-12 text-luxury-bg" strokeWidth={3} />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mb-12"
          >
            <h1 
              className="font-display text-3xl md:text-4xl tracking-[0.2em] uppercase text-luxury-text mb-4"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              Order Confirmed
            </h1>
            <p className="text-luxury-muted font-body">
              Thank you for your purchase. Your order has been received.
            </p>
          </motion.div>

          {/* Order Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="glass-panel p-8 md:p-10 mb-8"
          >
            {/* Order ID */}
            <div className="text-center pb-6 border-b border-luxury-border mb-6">
              <p className="text-xs tracking-[0.2em] uppercase text-luxury-muted mb-2">Order ID</p>
              <p 
                className="text-2xl md:text-3xl text-luxury-accent font-display tracking-wider"
                data-testid="order-id"
              >
                {orderData.orderId}
              </p>
            </div>

            {/* Order Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Total Amount */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-luxury-border">
                  <Package className="w-5 h-5 text-luxury-accent" />
                </div>
                <div>
                  <p className="text-xs tracking-[0.15em] uppercase text-luxury-muted mb-1">Total Amount</p>
                  <p className="text-xl text-luxury-text font-body" data-testid="order-total">
                    ₹{orderData.total.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Estimated Delivery */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-luxury-border">
                  <Calendar className="w-5 h-5 text-luxury-accent" />
                </div>
                <div>
                  <p className="text-xs tracking-[0.15em] uppercase text-luxury-muted mb-1">Estimated Delivery</p>
                  <p className="text-sm text-luxury-text font-body" data-testid="delivery-date">
                    {formattedDeliveryDate}
                  </p>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="flex items-start gap-4 md:col-span-2">
                <div className="w-10 h-10 flex items-center justify-center border border-luxury-border">
                  <MapPin className="w-5 h-5 text-luxury-accent" />
                </div>
                <div>
                  <p className="text-xs tracking-[0.15em] uppercase text-luxury-muted mb-1">Shipping To</p>
                  <p className="text-sm text-luxury-text font-body">
                    {orderData.shippingInfo.fullName}<br />
                    {orderData.shippingInfo.address}<br />
                    {orderData.shippingInfo.city}, {orderData.shippingInfo.state} - {orderData.shippingInfo.pincode}
                  </p>
                </div>
              </div>
            </div>

            {/* Items Summary */}
            <div className="mt-8 pt-6 border-t border-luxury-border">
              <p className="text-xs tracking-[0.15em] uppercase text-luxury-muted mb-4">Items Ordered</p>
              <div className="space-y-2">
                {orderData.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-luxury-text">
                      {item.name} × {item.quantity}
                      {item.isCustomBuild && <span className="text-luxury-accent ml-2">(Custom)</span>}
                    </span>
                    <span className="text-luxury-muted">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                // Mock track order - just show alert
                alert('Order tracking will be available once shipped.');
              }}
              className="flex items-center justify-center gap-3 border border-luxury-accent text-luxury-accent hover:bg-luxury-accent hover:text-luxury-bg px-8 py-4 transition-colors duration-300"
              data-testid="track-order-btn"
            >
              <Truck className="w-4 h-4" />
              <span className="text-xs tracking-[0.2em] uppercase font-body">Track Order</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/')}
              className="flex items-center justify-center gap-3 bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg px-8 py-4 transition-colors duration-300"
              data-testid="continue-shopping-btn"
            >
              <span className="text-xs tracking-[0.2em] uppercase font-body">Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>

          {/* Email Confirmation Note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="text-center text-sm text-luxury-muted mt-8"
          >
            A confirmation email has been sent to{' '}
            <span className="text-luxury-text">{orderData.shippingInfo.email}</span>
          </motion.p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderSuccessPage;
