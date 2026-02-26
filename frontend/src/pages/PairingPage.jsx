// Pairing Page - Combine products for a complete look
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Check, ShoppingBag, ArrowRight, Trash2, Sparkles } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ImagePlaceholder } from '@/components/common/ImagePlaceholder';
import { menProducts, colors } from '@/data/menProducts';
import { useCart } from '@/context/CartContext';

const PairingPage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [customDesign, setCustomDesign] = useState(null);
  const [selectedPairings, setSelectedPairings] = useState([]);
  const [activeCategory, setActiveCategory] = useState('tshirts');
  const [showProductSelector, setShowProductSelector] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  // Load custom design from session if exists
  useEffect(() => {
    const storedDesign = sessionStorage.getItem('customDesign');
    if (storedDesign) {
      setCustomDesign(JSON.parse(storedDesign));
    }
  }, []);

  // Categories available for pairing
  const pairingCategories = [
    { id: 'tshirts', name: 'T-Shirts', products: menProducts['tshirts'] || [] },
    { id: 'jackets', name: 'Jackets', products: menProducts.jackets || [] },
    { id: 'shirts', name: 'Shirts', products: menProducts.shirts || [] },
  ];

  const addPairing = (product) => {
    if (!selectedPairings.find(p => p.id === product.id)) {
      setSelectedPairings([...selectedPairings, product]);
    }
    setShowProductSelector(false);
  };

  const removePairing = (productId) => {
    setSelectedPairings(selectedPairings.filter(p => p.id !== productId));
  };

  // Calculate total price (in INR)
  const basePrice = customDesign?.price || 29050; // ~$350 in INR
  const pairingTotal = selectedPairings.reduce((sum, p) => sum + (p.price * 83), 0);
  const totalPrice = basePrice + pairingTotal;

  const getColorInfo = (colorId) => {
    return colors.find(c => c.id === colorId) || { id: colorId, name: colorId, hex: '#4A5568' };
  };

  const handleAddAllToCart = () => {
    // Add custom design to cart
    if (customDesign) {
      const customItem = {
        id: `custom-${Date.now()}`,
        name: 'Custom Design Pants',
        image: customDesign.image,
        category: 'pants',
        size: customDesign.measurements?.waist || 'Custom',
        color: customDesign.color,
        customMeasurements: customDesign.measurements,
        isCustomBuild: true,
        price: basePrice,
        quantity: 1,
        fabric: customDesign.fabric,
        measurementCharge: customDesign.measurements ? 499 : 0,
        embroideryCharge: customDesign.embroidery?.enabled ? 299 : 0,
        embroidery: customDesign.embroidery || null,
        uploadedImage: customDesign.uploadedImage || customDesign.image || null,
      };
      addToCart(customItem);
    }

    // Add pairing items to cart
    selectedPairings.forEach(product => {
      const pairingItem = {
        id: product.id,
        name: product.name,
        image: product.image,
        category: product.category,
        size: product.sizes?.[2] || '32',
        color: getColorInfo(product.colors[0]),
        customMeasurements: null,
        isCustomBuild: false,
        price: product.price * 83, // Convert to INR
        quantity: 1,
      };
      addToCart(pairingItem);
    });

    setIsAdded(true);
    
    // Clear session and navigate after delay
    setTimeout(() => {
      sessionStorage.removeItem('customDesign');
      navigate('/cart');
    }, 1500);
  };

  // Embroidery handlers (basic drag by click/tap)
  const saveCustomDesign = (design) => {
    const next = { ...(customDesign || {}), ...design };
    setCustomDesign(next);
    sessionStorage.setItem('customDesign', JSON.stringify(next));
  };

  const handleUploadImage = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      saveCustomDesign({ image: e.target.result });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-luxury-bg" data-testid="pairing-page">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <h1 
              className="font-display text-3xl md:text-4xl tracking-[0.2em] uppercase text-luxury-text mb-4"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              Complete Your Look
            </h1>
            <p className="text-luxury-muted font-body text-sm md:text-base max-w-lg mx-auto">
              Pair your custom design with complementary pieces for a perfectly curated outfit
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Selected Items */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Main Product (Custom Design or Placeholder) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-panel p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs tracking-[0.2em] uppercase text-luxury-accent font-body">
                      Your Design
                    </span>
                    {customDesign && (
                      <span className="text-sm text-luxury-text">${customDesign.price}</span>
                    )}
                  </div>
                  
                  {customDesign?.image ? (
                    <img 
                      src={customDesign.image} 
                      alt="Your design" 
                      className="w-full aspect-[3/4] object-cover"
                      data-testid="custom-design-image"
                    />
                  ) : (
                    <ImagePlaceholder 
                      type="product" 
                      label="Custom Pants"
                      aspectRatio="aspect-[3/4]"
                    />
                  )}
                  
                  {customDesign && (
                    <div className="mt-4 space-y-2">
                      <p className="text-sm text-luxury-text font-body">Custom Pants</p>
                      {customDesign.fabric && (
                        <p className="text-xs text-luxury-muted">{customDesign.fabric.name}</p>
                      )}
                      {customDesign.color && (
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-4 h-4 rounded-full border border-luxury-border"
                            style={{ backgroundColor: customDesign.color.hex }}
                          />
                          <span className="text-xs text-luxury-muted">{customDesign.color.name}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Embroidery Controls */}
                  {customDesign && (
                    <div className="mt-6 p-4 border border-luxury-border rounded">
                      <h3 className="text-sm text-luxury-text mb-2">Embroidery / Personalisation</h3>
                      <div className="flex flex-col gap-3">
                        <label className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={customDesign?.embroidery?.enabled || false}
                            onChange={(e) => saveCustomDesign({ embroidery: { ...(customDesign.embroidery || {}), enabled: e.target.checked } })}
                          />
                          <span className="text-luxury-muted">Enable Embroidery (+ ₹299)</span>
                        </label>

                        {customDesign.embroidery?.enabled && (
                          <>
                            <input
                              type="text"
                              value={customDesign.embroidery?.text || ''}
                              onChange={(e) => saveCustomDesign({ embroidery: { ...(customDesign.embroidery || {}), text: e.target.value } })}
                              placeholder="Embroidery text"
                              className="w-full p-2 bg-transparent border border-luxury-border text-luxury-text"
                            />

                            <div className="flex items-center gap-2">
                              <label className="text-xs text-luxury-muted">Thread Color:</label>
                              <select
                                value={customDesign.embroidery?.color || '#000000'}
                                onChange={(e) => saveCustomDesign({ embroidery: { ...(customDesign.embroidery || {}), color: e.target.value } })}
                                className="bg-transparent border border-luxury-border p-2 text-luxury-text"
                              >
                                <option value="#000000">Black</option>
                                <option value="#ffffff">White</option>
                                <option value="#C8A75E">Gold</option>
                                <option value="#1F2937">Navy</option>
                                <option value="#B91C1C">Maroon</option>
                              </select>
                            </div>

                            <div>
                              <label className="text-xs text-luxury-muted">Upload Image (optional)</label>
                              <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e.target.files?.[0])} className="w-full mt-2 text-sm" />
                            </div>

                            <div className="mt-2">
                              <p className="text-xs text-luxury-muted mb-2">Tap/click on the preview to set placement (mobile fallback)</p>
                              <div className="relative bg-black/10 border border-luxury-border w-full aspect-[3/4]" onClick={(e) => {
                                // compute relative position
                                const rect = e.currentTarget.getBoundingClientRect();
                                const x = ((e.clientX - rect.left) / rect.width) * 100;
                                const y = ((e.clientY - rect.top) / rect.height) * 100;
                                saveCustomDesign({ embroidery: { ...(customDesign.embroidery || {}), x: Math.round(x), y: Math.round(y) } });
                              }}>
                                {customDesign.image ? (
                                  <img src={customDesign.image} alt="preview" className="w-full h-full object-cover" />
                                ) : (
                                  <ImagePlaceholder type="product" label="Preview" aspectRatio="aspect-[3/4]" />
                                )}

                                {customDesign.embroidery?.enabled && (customDesign.embroidery.x != null) && (
                                  <div style={{ left: `${customDesign.embroidery.x}%`, top: `${customDesign.embroidery.y}%` }} className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                                    <div style={{ color: customDesign.embroidery.color || '#000' }} className="text-sm font-bold">{customDesign.embroidery.text || '✦'}</div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Paired Items */}
                {selectedPairings.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="glass-panel p-6 relative"
                    data-testid={`paired-item-${product.id}`}
                  >
                    <button
                      onClick={() => removePairing(product.id)}
                      className="absolute top-4 right-4 p-2 bg-luxury-bg/80 hover:bg-destructive/20 text-luxury-muted hover:text-destructive transition-colors z-10"
                      data-testid={`remove-pairing-${product.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs tracking-[0.2em] uppercase text-luxury-muted font-body">
                        Pairing
                      </span>
                      <span className="text-sm text-luxury-text">₹{(product.price * 83).toLocaleString()}</span>
                    </div>
                    
                    <ImagePlaceholder 
                      type="product" 
                      label={product.name}
                      aspectRatio="aspect-[3/4]"
                    />
                    
                    <div className="mt-4">
                      <p className="text-sm text-luxury-text font-body">{product.name}</p>
                      <p className="text-xs text-luxury-muted capitalize">{product.category}</p>
                    </div>
                  </motion.div>
                ))}

                {/* Add Pairing Button */}
                {selectedPairings.length < 3 && (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    onClick={() => setShowProductSelector(true)}
                    className="glass-panel p-6 flex flex-col items-center justify-center aspect-[3/4] border-2 border-dashed border-luxury-border hover:border-luxury-accent transition-colors duration-300 group"
                    data-testid="add-pairing-btn"
                  >
                    <div className="w-16 h-16 rounded-full border-2 border-luxury-border group-hover:border-luxury-accent flex items-center justify-center mb-4 transition-colors duration-300">
                      <Plus className="w-8 h-8 text-luxury-muted group-hover:text-luxury-accent transition-colors duration-300" />
                    </div>
                    <span className="text-xs tracking-[0.2em] uppercase text-luxury-muted group-hover:text-luxury-accent transition-colors duration-300 font-body">
                      Add Pairing
                    </span>
                  </motion.button>
                )}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-panel p-8 sticky top-32"
              >
                <h2 className="text-sm tracking-[0.2em] uppercase text-luxury-text font-body mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  {/* Main item */}
                  <div className="flex justify-between text-sm pb-4 border-b border-luxury-border">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-luxury-accent" />
                      <div>
                        <p className="text-luxury-text font-body">Custom Design</p>
                        <p className="text-xs text-luxury-muted mt-1">Made to order</p>
                      </div>
                    </div>
                    <span className="text-luxury-text">₹{basePrice.toLocaleString()}</span>
                  </div>

                  {/* Paired items */}
                  {selectedPairings.map((product) => (
                    <div key={product.id} className="flex justify-between text-sm">
                      <div>
                        <p className="text-luxury-text font-body">{product.name}</p>
                        <p className="text-xs text-luxury-muted capitalize">{product.category}</p>
                      </div>
                      <span className="text-luxury-text">₹{(product.price * 83).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="pt-4 border-t border-luxury-border mb-8">
                  <div className="flex justify-between">
                    <span className="text-luxury-text font-body">Total</span>
                    <span className="text-xl text-luxury-accent font-display" data-testid="pairing-total">
                      ₹{totalPrice.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-luxury-muted mt-2">
                    {selectedPairings.length > 0 
                      ? `${selectedPairings.length + 1} items in your look`
                      : 'Add pairings for a complete look'
                    }
                  </p>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: isAdded ? 1 : 1.02 }}
                    whileTap={{ scale: isAdded ? 1 : 0.98 }}
                    onClick={handleAddAllToCart}
                    disabled={isAdded}
                    className={`w-full flex items-center justify-center gap-3 py-4 transition-colors duration-300 ${
                      isAdded 
                        ? 'bg-green-600 text-white' 
                        : 'bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg'
                    }`}
                    data-testid="add-to-cart-btn"
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-5 h-5" />
                        <span className="text-xs tracking-[0.2em] uppercase font-body">Added to Cart!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5" />
                        <span className="text-xs tracking-[0.2em] uppercase font-body">Add All to Cart</span>
                      </>
                    )}
                  </motion.button>
                  
                  <button
                    onClick={() => navigate('/design')}
                    className="w-full py-4 border border-luxury-border text-luxury-muted hover:text-luxury-text hover:border-luxury-accent transition-colors duration-300 text-xs tracking-[0.2em] uppercase font-body"
                    data-testid="back-to-design-btn"
                  >
                    Back to Design
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Product Selector Modal */}
      <AnimatePresence>
        {showProductSelector && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setShowProductSelector(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed inset-x-4 bottom-4 top-20 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:top-24 md:bottom-auto md:w-full md:max-w-3xl glass-panel z-50 overflow-hidden"
              data-testid="product-selector-modal"
            >
              <div className="p-6 border-b border-luxury-border flex items-center justify-between">
                <h3 className="text-sm tracking-[0.2em] uppercase text-luxury-text font-body">
                  Select a Pairing
                </h3>
                <button
                  onClick={() => setShowProductSelector(false)}
                  className="text-luxury-muted hover:text-luxury-text transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Category Tabs */}
              <div className="flex border-b border-luxury-border">
                {pairingCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex-1 py-4 text-xs tracking-[0.15em] uppercase font-body transition-colors ${
                      activeCategory === cat.id
                        ? 'text-luxury-accent border-b-2 border-luxury-accent'
                        : 'text-luxury-muted hover:text-luxury-text'
                    }`}
                    data-testid={`pairing-category-${cat.id}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Products Grid */}
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {pairingCategories
                    .find(c => c.id === activeCategory)
                    ?.products.slice(0, 8)
                    .map((product) => {
                      const isSelected = selectedPairings.find(p => p.id === product.id);
                      
                      return (
                        <motion.button
                          key={product.id}
                          whileHover={{ scale: 1.03 }}
                          onClick={() => addPairing(product)}
                          className={`text-left ${isSelected ? 'opacity-50 cursor-not-allowed' : ''}`}
                          disabled={isSelected}
                          data-testid={`pairing-product-${product.id}`}
                        >
                          <div className="relative">
                            <ImagePlaceholder 
                              type="product" 
                              label={product.name}
                              aspectRatio="aspect-square"
                            />
                            {isSelected && (
                              <div className="absolute inset-0 bg-luxury-bg/80 flex items-center justify-center">
                                <Check className="w-8 h-8 text-luxury-accent" />
                              </div>
                            )}
                          </div>
                          <p className="text-xs text-luxury-text font-body mt-2 truncate">{product.name}</p>
                          <p className="text-xs text-luxury-accent">₹{(product.price * 83).toLocaleString()}</p>
                        </motion.button>
                      );
                    })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default PairingPage;
