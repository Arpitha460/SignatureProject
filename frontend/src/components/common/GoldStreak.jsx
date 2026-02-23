// Gold Streak Animation Component
import { motion } from 'framer-motion';

export const GoldStreak = ({ className = '' }) => {
  return (
    <div className={`relative w-full h-[1px] overflow-hidden ${className}`} data-testid="gold-streak">
      <div className="absolute inset-0 bg-luxury-border" />
      <motion.div
        className="absolute inset-0 h-full"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, #C8A75E 40%, #D9B86F 50%, #C8A75E 60%, transparent 100%)',
        }}
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 3,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatDelay: 1,
        }}
      />
    </div>
  );
};

export default GoldStreak;
