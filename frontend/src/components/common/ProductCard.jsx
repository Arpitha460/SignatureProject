// Product Card Component
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ImagePlaceholder } from './ImagePlaceholder';
import { colors as menColors } from '@/data/menProducts';
import { colors as womenColors } from '@/data/womenProducts';

export const ProductCard = ({ product, onClick, gender = 'men' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const allColors = gender === 'men' ? menColors : womenColors;

  const getColorHex = (colorId) => {
    const color = allColors.find(c => c.id === colorId);
    return color?.hex || '#4A5568';
  };

  return (
    <motion.div
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick?.(product)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
      data-testid={`product-card-${product.id}`}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden mb-4">
        <ImagePlaceholder 
          type="product" 
          label={product.name}
          aspectRatio="aspect-[3/4]"
        />
        
        {/* Hover Overlay */}
        <motion.div
          className="absolute inset-0 bg-luxury-accent/10 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-xs tracking-[0.2em] uppercase text-luxury-text bg-luxury-bg/80 px-4 py-2">
            View Details
          </span>
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="font-body text-sm tracking-wide text-luxury-text group-hover:text-luxury-accent transition-colors duration-300">
          {product.name}
        </h3>
        
        <p className="text-luxury-accent font-body text-sm">
          ${product.price}
        </p>

        {/* Color Options */}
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
      </div>
    </motion.div>
  );
};

export default ProductCard;
