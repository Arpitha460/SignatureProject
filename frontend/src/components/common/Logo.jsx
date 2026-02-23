// Signature Denim Logo Component
import { motion } from 'framer-motion';

export const Logo = ({ size = 'default', className = '' }) => {
  const sizes = {
    small: {
      script: 'text-2xl',
      display: 'text-lg tracking-[0.3em]',
      gap: 'gap-0',
    },
    default: {
      script: 'text-4xl md:text-5xl',
      display: 'text-xl md:text-2xl tracking-[0.3em]',
      gap: 'gap-1',
    },
    large: {
      script: 'text-5xl md:text-7xl',
      display: 'text-2xl md:text-3xl tracking-[0.4em]',
      gap: 'gap-2',
    },
  };

  const currentSize = sizes[size] || sizes.default;

  return (
    <motion.div
      className={`flex flex-col items-center ${currentSize.gap} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      data-testid="logo-container"
    >
      <span
        className={`font-script text-luxury-accent ${currentSize.script} leading-none`}
        style={{ fontFamily: "'Pinyon Script', cursive" }}
        data-testid="logo-signature"
      >
        Signature
      </span>
      <span
        className={`font-display text-luxury-text ${currentSize.display} uppercase`}
        style={{ fontFamily: "'Cinzel', serif" }}
        data-testid="logo-denim"
      >
        Denim
      </span>
    </motion.div>
  );
};

export default Logo;
