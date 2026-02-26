// Checkout Page - Mock checkout with shipping and payment
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CreditCard, Smartphone, Banknote, Shield, Check } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCart } from '@/context/CartContext';
import { useSiteConfig } from '@/hooks/useSiteConfig';
import { addOrder } from '@/lib/storage';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, calculateSubtotal, calculateGST, calculateShipping, calculateTotal, clearCart } = useCart();
  const { brand } = useSiteConfig();

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [transactionId, setTransactionId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState({});

  const subtotal = calculateSubtotal();
  const gst = calculateGST();
  const shipping = calculateShipping();
  const total = calculateTotal();

  // Redirect if cart is empty
  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleInputChange = (field, value) => {
    setShippingInfo(prev => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!shippingInfo.fullName.trim()) newErrors.fullName = 'Name is required';
    if (!shippingInfo.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(shippingInfo.email)) newErrors.email = 'Invalid email';
    if (!shippingInfo.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(shippingInfo.phone)) newErrors.phone = 'Invalid phone number';
    if (!shippingInfo.address.trim()) newErrors.address = 'Address is required';
    if (!shippingInfo.city.trim()) newErrors.city = 'City is required';
    if (!shippingInfo.state.trim()) newErrors.state = 'State is required';
    if (!shippingInfo.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(shippingInfo.pincode)) newErrors.pincode = 'Invalid pincode';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateOrderId = () => {
    const year = new Date().getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000);
    return `SD-${year}-${random}`;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) return;

    setIsProcessing(true);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const orderId = generateOrderId();
    const timestamp = new Date().toISOString();
    const orderData = {
      orderId,
      items: cartItems,
      shippingInfo,
      paymentMethod,
      transactionId: paymentMethod === 'cod' ? null : (transactionId || null),
      subtotal,
      gst,
      shipping,
      total,
      status: 'Processing',
      timestamp,
    };

    // Persist order in localStorage (orders[])
    addOrder(orderData);

    // Store lastOrder for success page convenience
    localStorage.setItem('signature_denim_lastOrder', JSON.stringify(orderData));

    // Clear cart
    clearCart();

    // Navigate to success page
    navigate('/order-success');
  };

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: Smartphone, description: 'Pay using any UPI app' },
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, description: 'Visa, Mastercard, RuPay' },
    { id: 'cod', name: 'Cash on Delivery', icon: Banknote, description: 'Pay when you receive' },
  ];

  const InputField = ({ label, field, type = 'text', placeholder }) => (
    <div className="space-y-2">
      <Label className="text-xs tracking-[0.1em] uppercase text-luxury-muted">{label}</Label>
      <Input
        type={type}
        value={shippingInfo[field]}
        onChange={(e) => handleInputChange(field, e.target.value)}
        placeholder={placeholder}
        className={`bg-transparent border-luxury-border text-luxury-text placeholder:text-luxury-muted/50 focus:border-luxury-accent ${errors[field] ? 'border-destructive' : ''}`}
        data-testid={`input-${field}`}
      />
      {errors[field] && (
        <p className="text-xs text-destructive">{errors[field]}</p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-luxury-bg" data-testid="checkout-page">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-luxury-muted mb-8">
            <button onClick={() => navigate('/cart')} className="hover:text-luxury-accent transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span>Cart</span>
            <ArrowRight className="w-3 h-3" />
            <span className="text-luxury-text">Checkout</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Checkout Form */}
            <div className="lg:col-span-7">
              <h1 
                className="font-display text-2xl md:text-3xl tracking-[0.2em] uppercase text-luxury-text mb-8"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                Checkout
              </h1>

              {/* Shipping Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-6 md:p-8 mb-6"
              >
                <h2 className="text-sm tracking-[0.2em] uppercase text-luxury-text font-body mb-6">
                  Shipping Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <InputField label="Full Name" field="fullName" placeholder="John Doe" />
                  </div>
                  <InputField label="Email" field="email" type="email" placeholder="john@example.com" />
                  <InputField label="Phone" field="phone" type="tel" placeholder="9876543210" />
                  <div className="md:col-span-2">
                    <InputField label="Address" field="address" placeholder="123 Main Street, Apt 4B" />
                  </div>
                  <InputField label="City" field="city" placeholder="Mumbai" />
                  <InputField label="State" field="state" placeholder="Maharashtra" />
                  <InputField label="Pincode" field="pincode" placeholder="400001" />
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-panel p-6 md:p-8"
              >
                <h2 className="text-sm tracking-[0.2em] uppercase text-luxury-text font-body mb-6">
                  Payment Method
                </h2>

                <div className="space-y-3">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    const isSelected = paymentMethod === method.id;
                    
                    return (
                      <motion.button
                        key={method.id}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full p-4 flex items-center gap-4 border transition-all duration-300 ${
                          isSelected 
                            ? 'border-luxury-accent bg-luxury-accent/10' 
                            : 'border-luxury-border hover:border-luxury-accent'
                        }`}
                        data-testid={`payment-${method.id}`}
                      >
                        <div className={`w-10 h-10 flex items-center justify-center border ${
                          isSelected ? 'border-luxury-accent' : 'border-luxury-border'
                        }`}>
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-luxury-accent' : 'text-luxury-muted'}`} />
                        </div>
                        <div className="text-left flex-1">
                          <p className={`text-sm font-body ${isSelected ? 'text-luxury-accent' : 'text-luxury-text'}`}>
                            {method.name}
                          </p>
                          <p className="text-xs text-luxury-muted">{method.description}</p>
                        </div>
                        {isSelected && (
                          <Check className="w-5 h-5 text-luxury-accent" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {paymentMethod !== 'cod' && (
                  <div className="mt-4">
                    <Label className="text-xs tracking-[0.1em] uppercase text-luxury-muted">Transaction ID</Label>
                    <Input
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="Enter transaction ID"
                      className="bg-transparent border-luxury-border text-luxury-text"
                    />
                  </div>
                )}

                <p className="text-xs text-luxury-muted mt-4 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Your payment information is secure and encrypted
                </p>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-panel p-6 lg:p-8 sticky top-24"
              >
                <h2 className="text-sm tracking-[0.2em] uppercase text-luxury-text font-body mb-6">
                  Order Summary
                </h2>

                {/* Items Preview */}
                <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex justify-between items-center py-2 border-b border-luxury-border">
                      <div>
                        <p className="text-sm text-luxury-text font-body">{item.name}</p>
                        <p className="text-xs text-luxury-muted">
                          Size: {item.size} × {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm text-luxury-text">₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 pt-4 border-t border-luxury-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-luxury-muted">Subtotal</span>
                    <span className="text-luxury-text">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-luxury-muted">GST (18%)</span>
                    <span className="text-luxury-text">₹{gst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-luxury-muted">Shipping</span>
                    <span className={shipping === 0 ? 'text-green-500' : 'text-luxury-text'}>
                      {shipping === 0 ? 'Free' : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="pt-4 border-t border-luxury-border flex justify-between">
                    <span className="text-luxury-text font-body">Total</span>
                    <span className="text-2xl text-luxury-accent font-display">
                      ₹{total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Seller Information */}
                <div className="mt-8 pt-6 border-t border-luxury-border space-y-3">
                  <h3 className="text-xs tracking-[0.15em] uppercase text-luxury-muted font-body">Seller Information</h3>
                  <div className="text-xs space-y-2">
                    <p className="text-luxury-text">
                      <span className="text-luxury-muted">Seller: </span>{brand?.name}
                    </p>
                    {brand?.gst && (
                      <p className="text-luxury-text">
                        <span className="text-luxury-muted">GST No: </span>{brand.gst}
                      </p>
                    )}
                    <p className="text-luxury-text">
                      <span className="text-luxury-muted">Email: </span>
                      <a href={`mailto:${brand?.email}`} className="text-luxury-accent hover:underline">
                        {brand?.email}
                      </a>
                    </p>
                    <p className="text-luxury-text">
                      <span className="text-luxury-muted">Phone: </span>
                      <a href={`tel:${brand?.phone}`} className="text-luxury-accent hover:underline">
                        {brand?.phone}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Place Order Button */}
                <motion.button
                  whileHover={{ scale: isProcessing ? 1 : 1.02 }}
                  whileTap={{ scale: isProcessing ? 1 : 0.98 }}
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className={`w-full mt-8 flex items-center justify-center gap-3 py-4 transition-colors duration-300 ${
                    isProcessing 
                      ? 'bg-luxury-accent/50 cursor-not-allowed' 
                      : 'bg-luxury-accent hover:bg-luxury-accentHover'
                  } text-luxury-bg`}
                  data-testid="place-order-btn"
                >
                  {isProcessing ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-luxury-bg border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      />
                      <span className="text-xs tracking-[0.2em] uppercase font-body">Processing...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-xs tracking-[0.2em] uppercase font-body">Place Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>

                <p className="text-xs text-center text-luxury-muted mt-4">
                  By placing this order, you agree to our Terms & Conditions
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
