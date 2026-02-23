// Image Placeholder Component - Returns consistent placeholder for missing images
import { ImageIcon } from 'lucide-react';

export const ImagePlaceholder = ({ 
  type = 'product', 
  label = 'Product Image',
  className = '',
  aspectRatio = 'aspect-[3/4]'
}) => {
  const backgrounds = {
    product: 'bg-gradient-to-br from-luxury-surface to-luxury-bg',
    hero: 'bg-gradient-to-br from-[#162032] to-luxury-bg',
    model: 'bg-gradient-to-b from-luxury-surfaceHighlight to-luxury-surface',
    texture: 'bg-[#1A2436]',
  };

  return (
    <div 
      className={`${backgrounds[type]} ${aspectRatio} w-full flex flex-col items-center justify-center ${className}`}
      data-testid={`placeholder-${type}`}
    >
      <ImageIcon className="w-12 h-12 text-luxury-muted/30 mb-3" />
      <span className="text-xs tracking-[0.15em] uppercase text-luxury-muted/50">
        {label}
      </span>
    </div>
  );
};

// Asset loader utility - attempts to load from assets folder, falls back to placeholder
export const getAssetPath = (folder, filename) => {
  // This will return the path structure for images
  // When real images are added, they will be loaded from this path
  return `/assets/${folder}/${filename}`;
};

// Check if image exists (for runtime checking)
export const useImageLoader = (src, fallbackType = 'product') => {
  // In production, this would check if image exists
  // For now, always return placeholder state
  return {
    loaded: false,
    error: true,
    fallbackType,
  };
};

export default ImagePlaceholder;
