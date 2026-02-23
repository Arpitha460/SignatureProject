// CartItem Component - Individual cart item display
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, Sparkles } from 'lucide-react';
import { ImagePlaceholder } from '@/components/common/ImagePlaceholder';
import { useCart } from '@/context/CartContext';

export const CartItem = ({ item, compact = false }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (delta) => {
    const newQty = item.quantity + delta;
    if (newQty >= 1) {
      updateQuantity(item.id, item.size, newQty, item.isCustomBuild);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id, item.size, item.isCustomBuild);
  };

  if (compact) {
    // Compact version for cart drawer
    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex gap-4 py-4 border-b border-luxury-border"
        data-testid={`cart-item-${item.id}`}
      >
        {/* Image */}
        <div className="w-20 h-24 flex-shrink-0 relative">
          <ImagePlaceholder type="product" label={item.name} aspectRatio="" className="h-full" />
          {item.isCustomBuild && (
            <div className="absolute top-1 left-1 bg-luxury-accent px-1.5 py-0.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-luxury-bg" />
              <span className="text-[10px] uppercase text-luxury-bg font-body">Custom</span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <h4 className="text-sm text-luxury-text font-body truncate">{item.name}</h4>
            <p className="text-xs text-luxury-muted capitalize">{item.category}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-luxury-muted">Size: {item.size}</span>
              {item.color && (
                <>
                  <span className="text-luxury-muted">•</span>
                  <div 
                    className="w-3 h-3 rounded-full border border-luxury-border"
                    style={{ backgroundColor: item.color.hex }}
                    title={item.color.name}
                  />
                </>
              )}
            </div>
          </div>

          {/* Quantity & Price */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="w-6 h-6 flex items-center justify-center border border-luxury-border text-luxury-muted hover:border-luxury-accent hover:text-luxury-accent transition-colors"
                data-testid={`qty-decrease-${item.id}`}
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-6 text-center text-sm text-luxury-text">{item.quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="w-6 h-6 flex items-center justify-center border border-luxury-border text-luxury-muted hover:border-luxury-accent hover:text-luxury-accent transition-colors"
                data-testid={`qty-increase-${item.id}`}
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
            <span className="text-sm text-luxury-accent font-body">₹{(item.price * item.quantity).toLocaleString()}</span>
          </div>
        </div>

        {/* Remove Button */}
        <button
          onClick={handleRemove}
          className="self-start p-1 text-luxury-muted hover:text-destructive transition-colors"
          data-testid={`remove-item-${item.id}`}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </motion.div>
    );
  }

  // Full version for cart page
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-panel p-4 md:p-6"
      data-testid={`cart-item-${item.id}`}
    >
      <div className="flex gap-4 md:gap-6">
        {/* Image */}
        <div className="w-24 md:w-32 h-32 md:h-40 flex-shrink-0 relative">
          <ImagePlaceholder type="product" label={item.name} aspectRatio="" className="h-full" />
          {item.isCustomBuild && (
            <div className="absolute top-2 left-2 bg-luxury-accent px-2 py-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-luxury-bg" />
              <span className="text-xs uppercase text-luxury-bg font-body">Custom Build</span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-base md:text-lg text-luxury-text font-body">{item.name}</h3>
            <p className="text-sm text-luxury-muted capitalize mt-1">{item.category}</p>
            
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <span className="text-xs text-luxury-muted px-2 py-1 border border-luxury-border">
                Size: {item.size}
              </span>
              {item.color && (
                <span className="flex items-center gap-2 text-xs text-luxury-muted px-2 py-1 border border-luxury-border">
                  <div 
                    className="w-3 h-3 rounded-full border border-luxury-border"
                    style={{ backgroundColor: item.color.hex }}
                  />
                  {item.color.name}
                </span>
              )}
            </div>

            {/* Custom measurements */}
            {item.customMeasurements && (
              <div className="mt-3 p-2 bg-luxury-bg/50 border border-luxury-border">
                <p className="text-xs text-luxury-muted mb-1">Custom Measurements:</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(item.customMeasurements).map(([key, value]) => (
                    value && (
                      <span key={key} className="text-xs text-luxury-text">
                        {key}: {value}"
                      </span>
                    )
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Price & Actions */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="w-8 h-8 flex items-center justify-center border border-luxury-border text-luxury-muted hover:border-luxury-accent hover:text-luxury-accent transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-luxury-text">{item.quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="w-8 h-8 flex items-center justify-center border border-luxury-border text-luxury-muted hover:border-luxury-accent hover:text-luxury-accent transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
              
              <button
                onClick={handleRemove}
                className="ml-4 flex items-center gap-2 text-sm text-luxury-muted hover:text-destructive transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span className="hidden md:inline">Remove</span>
              </button>
            </div>

            <div className="text-right">
              <p className="text-xs text-luxury-muted">₹{item.price.toLocaleString()} each</p>
              <p className="text-lg text-luxury-accent font-body mt-1">
                ₹{(item.price * item.quantity).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CartItem;
