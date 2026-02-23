// NodePanel Component - Individual panel with hover/click effects
import { motion } from 'framer-motion';
import { ImagePlaceholder } from '@/components/common/ImagePlaceholder';

export const NodePanel = ({
  id,
  title,
  isHovered,
  isOtherHovered,
  isActive,
  isExiting,
  exitDirection,
  onHover,
  onLeave,
  onClick,
  children,
  isMobile = false,
  isExpanded = false,
}) => {
  // Determine panel state for blur/opacity
  const getBlurOpacity = () => {
    if (isExiting) {
      return exitDirection === id ? 1 : 0;
    }
    if (isOtherHovered && !isHovered) {
      return 0.5;
    }
    return 1;
  };

  const getScale = () => {
    if (isExiting && exitDirection === id) {
      return 1;
    }
    if ((isHovered || isExpanded) && !isMobile) {
      return 1.02;
    }
    return 1;
  };

  const getBlur = () => {
    if (isExiting && exitDirection !== id) {
      return 'blur(8px)';
    }
    if (isOtherHovered && !isHovered) {
      return 'blur(4px)';
    }
    return 'blur(0px)';
  };

  // Exit animation variants
  const exitVariants = {
    initial: { x: 0, flex: 1 },
    exitLeft: { 
      x: '-100%', 
      flex: 0,
      opacity: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    },
    exitRight: { 
      x: '100%', 
      flex: 0,
      opacity: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    },
    expand: {
      flex: 3,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    },
  };

  const getExitAnimation = () => {
    if (!isExiting) return 'initial';
    if (exitDirection === id) return 'expand';
    if (exitDirection === 'men' && id !== 'men') return 'exitRight';
    if (exitDirection === 'women' && id !== 'women') return 'exitLeft';
    if (exitDirection === 'center') {
      return id === 'men' ? 'exitLeft' : 'exitRight';
    }
    return 'initial';
  };

  // Background based on panel type
  const backgrounds = {
    men: 'bg-gradient-to-br from-luxury-bg via-[#0f1520] to-[#162032]',
    center: 'bg-luxury-bg',
    women: 'bg-gradient-to-bl from-luxury-bg via-[#0f1520] to-[#162032]',
  };

  // Mobile expanded height
  const getMobileHeight = () => {
    if (!isMobile) return 'h-full';
    if (isExpanded) return 'min-h-[50vh]';
    return 'min-h-[25vh]';
  };

  return (
    <motion.div
      className={`
        relative cursor-pointer overflow-hidden
        ${getMobileHeight()}
        ${backgrounds[id]}
        ${id === 'center' ? 'border-x border-white/5' : ''}
        transition-all duration-500 ease-luxury
      `}
      variants={!isMobile ? exitVariants : undefined}
      initial="initial"
      animate={!isMobile ? getExitAnimation() : undefined}
      style={{
        flex: isExiting || isMobile ? undefined : 1,
      }}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onLeave()}
      onClick={() => onClick(id)}
      data-testid={`node-panel-${id}`}
    >
      {/* Content wrapper with blur/opacity transitions */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end"
        animate={{
          opacity: isMobile ? 1 : getBlurOpacity(),
          filter: isMobile ? 'blur(0px)' : getBlur(),
          scale: isMobile ? 1 : getScale(),
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Background image placeholder */}
        {id !== 'center' && (
          <div className="absolute inset-0">
            <ImagePlaceholder 
              type="model" 
              label={`${title} Model`} 
              aspectRatio="" 
              className="h-full" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg via-luxury-bg/60 to-transparent" />
          </div>
        )}

        {/* Gold glow effect on hover (desktop only) */}
        {(isHovered || isExpanded) && !isMobile && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'radial-gradient(ellipse at center bottom, rgba(200, 167, 94, 0.15) 0%, transparent 70%)',
            }}
          />
        )}

        {/* Border glow on hover (desktop only) */}
        {(isHovered || isExpanded) && !isMobile && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              boxShadow: 'inset 0 0 60px rgba(200, 167, 94, 0.1)',
            }}
          />
        )}

        {/* Mobile expanded indicator */}
        {isMobile && isExpanded && (
          <motion.div
            className="absolute top-0 left-0 right-0 h-1 bg-luxury-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.4 }}
          />
        )}

        {/* Panel content */}
        <div className="relative z-10 p-6 md:p-8 lg:p-12">
          {children}
        </div>
      </motion.div>

      {/* Vertical label when collapsed during exit (desktop only) */}
      {!isMobile && isExiting && exitDirection !== id && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span 
            className="font-display text-xl tracking-[0.4em] uppercase text-luxury-text/40 transform -rotate-90 whitespace-nowrap"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            {title}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default NodePanel;
