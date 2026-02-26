// Design Your Own Page
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Link as LinkIcon, X, Check, ChevronRight, Ruler, Palette, Layers, ShoppingBag } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ImagePlaceholder } from '@/components/common/ImagePlaceholder';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { fabrics, colors } from '@/data/menProducts';
import { useCart } from '@/context/CartContext';

const DesignPage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [designMode, setDesignMode] = useState('create'); // 'create' | 'upload'
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [selectedFabric, setSelectedFabric] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [measurements, setMeasurements] = useState({
    waist: '',
    hip: '',
    inseam: '',
    thigh: '',
    knee: '',
    ankle: '',
  });
  const [measurementMode, setMeasurementMode] = useState('standard'); // 'standard' | 'custom'
  const [selectedSize, setSelectedSize] = useState('M');
  const [measurementErrors, setMeasurementErrors] = useState({});
  const [productType, setProductType] = useState('pants');
  const [isAdded, setIsAdded] = useState(false);
  
  // Calculate price based on selections (in INR)
  const basePrice = 20750; // ~$250 in INR
  const fabricPrice = (selectedFabric?.price || 0) * 83;
  const customizationFee = 4150; // existing customization fee
  const measurementFee = measurementMode === 'custom' ? 499 : 0; // per requirements
  const totalPrice = basePrice + fabricPrice + customizationFee + measurementFee;

  const handleFileUpload = useCallback((event) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result);
        setDesignMode('upload');
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleUrlSubmit = () => {
    if (imageUrl.trim()) {
      setUploadedImage(imageUrl);
      setDesignMode('upload');
    }
  };

  const clearUpload = () => {
    setUploadedImage(null);
    setImageUrl('');
    setDesignMode('create');
  };

  const handleMeasurementChange = (field, value) => {
    setMeasurements(prev => ({ ...prev, [field]: value }));
  };

  const handleProceedToPairing = () => {
    // Store design in session/state and navigate to pairing
    const designData = {
      image: uploadedImage,
      fabric: selectedFabric,
      color: selectedColor,
      measurements,
      productType,
      price: totalPrice,
    };
    
    // In production, this would be stored in context/redux
    sessionStorage.setItem('customDesign', JSON.stringify(designData));
    navigate('/pairing');
  };

  const handleAddToCart = () => {
    // If in custom mode, validate required fields
    if (measurementMode === 'custom') {
      const requiredFields = [];
      if (productType === 'tops') requiredFields.push('bust','waist','hip','shoulder','sleeve','length');
      if (productType === 'pants') requiredFields.push('waist','hip','thigh','inseam','outseam');
      if (productType === 'dress') requiredFields.push('bust','waist','hip','shoulder','sleeve','length');

      const errors = {};
      requiredFields.forEach(f => {
        const v = measurements[f];
        if (!v || isNaN(Number(v))) {
          errors[f] = 'Required and must be a number';
        } else if (Number(v) < 10 || Number(v) > 300) {
          errors[f] = 'Value out of range';
        }
      });

      if (Object.keys(errors).length > 0) {
        setMeasurementErrors(errors);
        return;
      }
    }

    // Construct cart item with measurement separation
    const baseItemPrice = basePrice + fabricPrice + customizationFee; // excludes measurement fee
    const measurementChargeForItem = measurementMode === 'custom' ? 499 : 0;
    const sizeValue = measurementMode === 'standard' ? (selectedSize || 'M') : (measurements.waist || 'Custom');

    const cartItem = {
      id: `custom-${Date.now()}`,
      name: 'Custom Design',
      image: uploadedImage,
      category: productType,
      size: sizeValue,
      color: selectedColor,
      customMeasurements: measurementMode === 'custom' ? Object.fromEntries(Object.entries(measurements).filter(([k,v]) => v != null && v !== '')) : null,
      isCustomBuild: true,
      price: baseItemPrice,
      measurementCharge: measurementChargeForItem,
      embroideryCharge: 0,
      quantity: 1,
      fabric: selectedFabric,
    };

    addToCart(cartItem);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const MeasurementInput = ({ label, field, placeholder }) => (
    <div className="space-y-1">
      <Label className="text-xs tracking-[0.15em] uppercase text-luxury-muted">{label}</Label>
      <Input
        type="number"
        inputMode="numeric"
        pattern="[0-9]*"
        min="10"
        max="300"
        placeholder={placeholder}
        value={measurements[field] || ''}
        onChange={(e) => {
          const v = e.target.value.replace(/[^^0-9.]/g, '');
          handleMeasurementChange(field, v);
          // clear error for this field as user types
          setMeasurementErrors(prev => ({ ...prev, [field]: null }));
        }}
        className="bg-transparent border-luxury-border text-luxury-text placeholder:text-luxury-muted/50 focus:border-luxury-accent"
        data-testid={`measurement-${field}`}
      />
      {measurementErrors[field] && (
        <p className="text-xs text-destructive mt-1">{measurementErrors[field]}</p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-luxury-bg" data-testid="design-page">
      <Header />
      
      <main className="pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-6rem)]">
          {/* Preview Area */}
          <div className="lg:col-span-7 bg-[#0a0f18] relative flex items-center justify-center p-8 md:p-16">
            <div className="w-full max-w-lg">
              <AnimatePresence mode="wait">
                {uploadedImage ? (
                  <motion.div
                    key="uploaded"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative"
                  >
                    <img 
                      src={uploadedImage} 
                      alt="Your design" 
                      className="w-full aspect-[3/4] object-cover"
                      data-testid="uploaded-design-preview"
                    />
                    <button
                      onClick={clearUpload}
                      className="absolute top-4 right-4 p-2 bg-luxury-bg/80 hover:bg-luxury-bg text-luxury-text transition-colors"
                      data-testid="clear-upload-btn"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    
                    {/* Color Overlay Preview */}
                    {selectedColor && (
                      <div 
                        className="absolute inset-0 mix-blend-multiply opacity-30"
                        style={{ backgroundColor: selectedColor.hex }}
                      />
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-8"
                  >
                    <ImagePlaceholder 
                      type="product" 
                      label="Your Design Preview"
                      aspectRatio="aspect-[3/4]"
                    />
                    
                    {/* Upload Options */}
                    <div className="space-y-4">
                      <div className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          data-testid="file-upload-input"
                        />
                        <button className="w-full flex items-center justify-center gap-3 py-4 border border-dashed border-luxury-border hover:border-luxury-accent text-luxury-muted hover:text-luxury-accent transition-colors duration-300">
                          <Upload className="w-5 h-5" />
                          <span className="text-xs tracking-[0.15em] uppercase font-body">Upload Image</span>
                        </button>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-px bg-luxury-border" />
                        <span className="text-xs text-luxury-muted">or</span>
                        <div className="flex-1 h-px bg-luxury-border" />
                      </div>
                      
                      <div className="flex gap-2">
                        <Input
                          type="url"
                          placeholder="Paste image URL"
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          className="bg-transparent border-luxury-border text-luxury-text placeholder:text-luxury-muted/50 focus:border-luxury-accent flex-1"
                          data-testid="image-url-input"
                        />
                        <button
                          onClick={handleUrlSubmit}
                          className="px-4 bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg transition-colors"
                          data-testid="submit-url-btn"
                        >
                          <LinkIcon className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Controls Area */}
          <div className="lg:col-span-5 bg-luxury-surface p-8 lg:p-12 overflow-y-auto border-l border-white/5">
            <div className="max-w-md mx-auto space-y-8">
              {/* Title */}
              <div>
                <h1 
                  className="font-display text-2xl md:text-3xl tracking-[0.2em] uppercase text-luxury-text mb-2"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  Design Yours
                </h1>
                <p className="text-luxury-muted text-sm font-body">
                  Create a unique piece tailored to your vision
                </p>
              </div>

              {/* Tabs */}
              <Tabs defaultValue="fabric" className="w-full">
                <TabsList className="w-full bg-luxury-bg border border-luxury-border p-1 h-auto">
                  <TabsTrigger 
                    value="fabric" 
                    className="flex-1 data-[state=active]:bg-luxury-accent data-[state=active]:text-luxury-bg py-3 text-xs tracking-[0.1em] uppercase"
                  >
                    <Layers className="w-4 h-4 mr-2" />
                    Fabric
                  </TabsTrigger>
                  <TabsTrigger 
                    value="color" 
                    className="flex-1 data-[state=active]:bg-luxury-accent data-[state=active]:text-luxury-bg py-3 text-xs tracking-[0.1em] uppercase"
                  >
                    <Palette className="w-4 h-4 mr-2" />
                    Color
                  </TabsTrigger>
                  <TabsTrigger 
                    value="measurements" 
                    className="flex-1 data-[state=active]:bg-luxury-accent data-[state=active]:text-luxury-bg py-3 text-xs tracking-[0.1em] uppercase"
                  >
                    <Ruler className="w-4 h-4 mr-2" />
                    Size
                  </TabsTrigger>
                </TabsList>

                {/* Fabric Selection */}
                <TabsContent value="fabric" className="mt-6 space-y-4">
                  <p className="text-sm text-luxury-muted font-body">Select your premium fabric</p>
                  <div className="space-y-3">
                    {fabrics.map((fabric) => (
                      <motion.button
                        key={fabric.id}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => setSelectedFabric(fabric)}
                        className={`w-full p-4 text-left border transition-all duration-300 ${
                          selectedFabric?.id === fabric.id
                            ? 'border-luxury-accent bg-luxury-accent/10'
                            : 'border-luxury-border hover:border-luxury-accent'
                        }`}
                        data-testid={`fabric-${fabric.id}`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-luxury-text font-body">{fabric.name}</p>
                            <p className="text-xs text-luxury-muted mt-1">{fabric.description}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-luxury-accent">+${fabric.price}</span>
                            {selectedFabric?.id === fabric.id && (
                              <Check className="w-5 h-5 text-luxury-accent" />
                            )}
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </TabsContent>

                {/* Color Selection */}
                <TabsContent value="color" className="mt-6 space-y-4">
                  <p className="text-sm text-luxury-muted font-body">Choose your denim shade</p>
                  <div className="grid grid-cols-2 gap-3">
                    {colors.map((color) => (
                      <motion.button
                        key={color.id}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setSelectedColor(color)}
                        className={`p-4 flex items-center gap-3 border transition-all duration-300 ${
                          selectedColor?.id === color.id
                            ? 'border-luxury-accent bg-luxury-accent/10'
                            : 'border-luxury-border hover:border-luxury-accent'
                        }`}
                        data-testid={`color-${color.id}`}
                      >
                        <div 
                          className="w-6 h-6 rounded-full border border-luxury-border"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="text-sm text-luxury-text font-body">{color.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </TabsContent>

                {/* Measurements */}
                <TabsContent value="measurements" className="mt-6 space-y-4">
                  <div className="space-y-4">
                    <p className="text-sm text-luxury-muted font-body">Choose size mode</p>

                    <div className="flex items-center gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="measurementMode"
                          value="standard"
                          checked={measurementMode === 'standard'}
                          onChange={() => { setMeasurementMode('standard'); setMeasurementErrors({}); }}
                          className="cursor-pointer"
                        />
                        <span className="text-sm text-luxury-text">Standard Size</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="measurementMode"
                          value="custom"
                          checked={measurementMode === 'custom'}
                          onChange={() => { setMeasurementMode('custom'); setSelectedSize(null); }}
                          className="cursor-pointer"
                        />
                        <span className="text-sm text-luxury-text">Custom Measurement <span className="text-xs text-luxury-accent">(+ ₹499)</span></span>
                      </label>
                    </div>

                    {/* Standard Size Buttons */}
                    {measurementMode === 'standard' && (
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                        {['XS','S','M','L','XL','XXL'].map(sz => (
                          <button
                            key={sz}
                            onClick={() => setSelectedSize(sz)}
                            className={`py-2 text-sm tracking-wide border transition-all duration-200 ${selectedSize === sz ? 'border-luxury-accent bg-luxury-accent/10 text-luxury-accent' : 'border-luxury-border text-luxury-muted hover:border-luxury-accent hover:text-luxury-text'}`}
                            data-testid={`size-btn-${sz}`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Custom Measurement Form */}
                    {measurementMode === 'custom' && (
                      <div className="glass-panel p-4 border border-luxury-border">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm text-luxury-text font-body">Custom Measurements</h4>
                          <span className="text-xs bg-luxury-accent/10 text-luxury-accent px-2 py-1 rounded">Custom Stitching Charge + ₹499</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Fields depend on productType */}
                          {productType === 'tops' && (
                            <>
                              <MeasurementInput label="Bust" field="bust" placeholder="" />
                              <MeasurementInput label="Waist" field="waist" placeholder="" />
                              <MeasurementInput label="Hip" field="hip" placeholder="" />
                              <MeasurementInput label="Shoulder Width" field="shoulder" placeholder="" />
                              <MeasurementInput label="Sleeve Length" field="sleeve" placeholder="" />
                              <MeasurementInput label="Full Length" field="length" placeholder="" />
                            </>
                          )}

                          {productType === 'pants' && (
                            <>
                              <MeasurementInput label="Waist" field="waist" placeholder="" />
                              <MeasurementInput label="Hip" field="hip" placeholder="" />
                              <MeasurementInput label="Thigh" field="thigh" placeholder="" />
                              <MeasurementInput label="Inseam" field="inseam" placeholder="" />
                              <MeasurementInput label="Outseam" field="outseam" placeholder="" />
                            </>
                          )}

                          {productType === 'dress' && (
                            <>
                              <MeasurementInput label="Bust" field="bust" placeholder="" />
                              <MeasurementInput label="Waist" field="waist" placeholder="" />
                              <MeasurementInput label="Hip" field="hip" placeholder="" />
                              <MeasurementInput label="Shoulder" field="shoulder" placeholder="" />
                              <MeasurementInput label="Sleeve Length" field="sleeve" placeholder="" />
                              <MeasurementInput label="Dress Length" field="length" placeholder="" />
                              <MeasurementInput label="Armhole (optional)" field="armhole" placeholder="" />
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>

              {/* Price Summary */}
              <div className="glass-panel p-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-muted font-body">Base Price</span>
                  <span className="text-luxury-text">₹{basePrice.toLocaleString()}</span>
                </div>
                {selectedFabric && (
                  <div className="flex justify-between text-sm">
                    <span className="text-luxury-muted font-body">{selectedFabric.name}</span>
                    <span className="text-luxury-text">+₹{fabricPrice.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-muted font-body">Customization Fee</span>
                  <span className="text-luxury-text">+₹{customizationFee.toLocaleString()}</span>
                </div>
                <div className="pt-3 border-t border-luxury-border flex justify-between">
                  <span className="text-sm text-luxury-text font-body">Total</span>
                  <span className="text-lg text-luxury-accent font-display" data-testid="total-price">
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className={`w-full flex items-center justify-center gap-3 py-4 transition-colors duration-300 ${
                    isAdded
                      ? 'bg-green-600 text-white'
                      : 'bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg'
                  }`}
                  data-testid="add-design-to-cart-btn"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span className="text-xs tracking-[0.2em] uppercase font-body">Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span className="text-xs tracking-[0.2em] uppercase font-body">Add to Cart</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleProceedToPairing}
                  className="w-full flex items-center justify-center gap-3 border border-luxury-accent text-luxury-accent hover:bg-luxury-accent hover:text-luxury-bg py-4 transition-colors duration-300"
                  data-testid="proceed-to-pairing-btn"
                >
                  <span className="text-xs tracking-[0.2em] uppercase font-body">Add Pairing</span>
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
                
                <button
                  onClick={() => navigate('/men/pants')}
                  className="w-full py-4 border border-luxury-border text-luxury-muted hover:text-luxury-text hover:border-luxury-accent transition-colors duration-300 text-xs tracking-[0.2em] uppercase font-body"
                  data-testid="browse-collection-btn"
                >
                  Browse Collection Instead
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DesignPage;
