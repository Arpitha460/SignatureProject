// Product Card Component - Updated with Add to Cart
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Check } from 'lucide-react';
import { ImagePlaceholder } from './ImagePlaceholder';
import { colors as menColors } from '@/data/menProducts';
import { colors as womenColors } from '@/data/womenProducts';
import { useCart } from '@/context/CartContext';

export const ProductCard = ({ product, onClick, gender = 'men' }) => {
  // Stability check: Ensure product is always defined
  if (!product) {
    console.error('ProductCard: Received undefined product', { product, gender });
    return null;
  }

  // Verify product object shape
  if (process.env.NODE_ENV === 'development') {
    console.log('ProductCard: Rendering product', {
      id: product.id,
      name: product.name,
      hasColors: Array.isArray(product.colors),
      colorCount: product.colors?.length || 0,
      hasSizes: Array.isArray(product.sizes),
      sizeCount: product.sizes?.length || 0,
    });
  }

  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[2] || '32');
  const [showSizeSelector, setShowSizeSelector] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  
  const { addToCart } = useCart();
  const allColors = gender === 'men' ? menColors : womenColors;

  const getColorHex = (colorId) => {
    const color = allColors.find(c => c.id === colorId);
    return color?.hex || '#4A5568';
  };

  const getColorInfo = (colorId) => {
    return allColors.find(c => c.id === colorId) || { id: colorId, name: colorId, hex: '#4A5568' };
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    
    if (!showSizeSelector) {
      setShowSizeSelector(true);
      return;
    }

    const cartItem = {
      id: product.id,
      name: product.name,
      image: product.image,
      category: product.category,
      size: selectedSize,
      color: getColorInfo(product.colors[0]),
      customMeasurements: null,
      isCustomBuild: false,
      price: product.price * 83, // Convert USD to INR (mock rate)
      quantity: 1,
    };

    addToCart(cartItem);
    setIsAdded(true);
    setShowSizeSelector(false);
    
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleSizeSelect = (e, size) => {
    e.stopPropagation();
    setSelectedSize(size);
  };

  return (
    <motion.div
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowSizeSelector(false);
      }}
      onClick={() => onClick?.(product)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.02 }}
      data-testid={`product-card-${product.id}`}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden mb-4">
        <ImagePlaceholder 
          type="product" 
          label={product.name}
          aspectRatio="aspect-[3/4]"
        />
        
        {/* Hover Overlay with Add to Cart */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-luxury-bg/90 via-luxury-bg/40 to-transparent flex flex-col items-center justify-end pb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Size Selector */}
          <AnimatePresence>
            {showSizeSelector && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex flex-wrap gap-1 justify-center mb-3 px-2"
                onClick={(e) => e.stopPropagation()}
              >
                {product.sizes?.slice(0, 6).map((size) => (
                  <button
                    key={size}
                    onClick={(e) => handleSizeSelect(e, size)}
                    className={`w-8 h-8 text-xs border transition-all ${
                      selectedSize === size
                        ? 'border-luxury-accent bg-luxury-accent text-luxury-bg'
                        : 'border-luxury-border text-luxury-text hover:border-luxury-accent'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className={`flex items-center gap-2 px-4 py-2 text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
              isAdded
                ? 'bg-green-600 text-white'
                : 'bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg'
            }`}
            data-testid={`add-to-cart-${product.id}`}
          >
            {isAdded ? (
              <>
                <Check className="w-3 h-3" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3 h-3" />
                <span>{showSizeSelector ? 'Confirm' : 'Add to Cart'}</span>
              </>
            )}
          </motion.button>
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="font-body text-sm tracking-wide text-luxury-text group-hover:text-luxury-accent transition-colors duration-300">
          {product.name}
        </h3>
        
        <p className="text-luxury-accent font-body text-sm">
          ₹{(product.price * 83).toLocaleString()}
        </p>

        {/* Color Options */}
        {product.colors && Array.isArray(product.colors) && (
          <motion.div 
            className="flex gap-2 pt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0.6 }}
            transition={{ duration: 0.3 }}
          >
            {product.colors.slice(0, 4).map((colorId) => (
              <div
                key={colorId}
                className="w-4 h-4 rounded-full border border-luxury-border"
                style={{ backgroundColor: getColorHex(colorId) }}
                title={colorId}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-luxury-muted">+{product.colors.length - 4}</span>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductCard;
