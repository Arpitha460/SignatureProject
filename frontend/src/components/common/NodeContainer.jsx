// NodeContainer - Container managing all node panels with slide transitions
import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';
import { NodePanel } from './NodePanel';
import { Logo } from './Logo';
import { menCategories } from '@/data/menProducts';
import { womenCategories } from '@/data/womenProducts';

export const NodeContainer = () => {
  const navigate = useNavigate();
  
  // State management
  const [hoveredNode, setHoveredNode] = useState(null);
  const [activeNode, setActiveNode] = useState(null);
  const [isExiting, setIsExiting] = useState(false);
  const [exitDirection, setExitDirection] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState(null);

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle hover - only on desktop
  const handleHover = useCallback((nodeId) => {
    if (!isExiting && !isMobile) {
      setHoveredNode(nodeId);
    }
  }, [isExiting, isMobile]);

  const handleLeave = useCallback(() => {
    if (!isExiting && !isMobile) {
      setHoveredNode(null);
    }
  }, [isExiting, isMobile]);

  // Handle click with slide animation
  const handleClick = useCallback((nodeId) => {
    if (isExiting) return;

    // Mobile: accordion toggle
    if (isMobile) {
      if (expandedMobile === nodeId) {
        // Second tap - trigger navigation for men/women
        if (nodeId === 'men' || nodeId === 'women') {
          setIsExiting(true);
          setExitDirection(nodeId);
          setTimeout(() => {
            navigate(`/${nodeId}`);
          }, 600);
        }
        // Center stays expanded, no navigation
      } else {
        // First tap - expand the panel
        setExpandedMobile(nodeId);
      }
      return;
    }

    // Desktop: trigger slide animation then navigate
    setActiveNode(nodeId);
    setIsExiting(true);
    setExitDirection(nodeId);

    // Navigate after animation completes
    if (nodeId === 'men' || nodeId === 'women') {
      setTimeout(() => {
        navigate(`/${nodeId}`);
      }, 600);
    } else if (nodeId === 'center') {
      // Center panel expands but stays on page
      setTimeout(() => {
        setIsExiting(false);
        setExitDirection(null);
        setActiveNode('center');
      }, 600);
    }
  }, [isExiting, isMobile, expandedMobile, navigate]);

  // Handle category click (for expanded state)
  const handleCategoryClick = useCallback((e, gender, category) => {
    e.stopPropagation();
    setIsExiting(true);
    setExitDirection(gender);
    setTimeout(() => {
      navigate(`/${gender}/${category.slug}`);
    }, 500);
  }, [navigate]);

  // Handle CTA button clicks
  const handleDesignClick = useCallback((e) => {
    e.stopPropagation();
    setIsExiting(true);
    setExitDirection('center');
    setTimeout(() => {
      navigate('/design');
    }, 500);
  }, [navigate]);

  const handleExploreClick = useCallback((e) => {
    e.stopPropagation();
    setIsExiting(true);
    setExitDirection('men');
    setTimeout(() => {
      navigate('/men/pants');
    }, 500);
  }, [navigate]);

  // Reset center expansion
  const handleResetCenter = useCallback(() => {
    setActiveNode(null);
    setExpandedMobile(null);
  }, []);

  // Determine if content should show for a panel
  const shouldShowContent = (panelId) => {
    // Desktop: show on hover or when it's the active expanded panel
    if (!isMobile) {
      return hoveredNode === panelId || activeNode === panelId;
    }
    // Mobile: show when expanded
    return expandedMobile === panelId;
  };

  // Check if other panels are hovered (for blur effect)
  const isOtherHovered = hoveredNode !== null && !isMobile;

  // Category list component
  const CategoryList = ({ categories, gender }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="space-y-3 mt-6"
    >
      {categories.map((category, index) => (
        <motion.button
          key={`${gender}-${category.id}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.08 }}
          onClick={(e) => handleCategoryClick(e, gender, category)}
          className="group flex items-center gap-4 text-left w-full py-1"
          data-testid={`node-category-${category.id}`}
        >
          <span className="text-luxury-muted group-hover:text-luxury-accent transition-colors duration-300 font-body text-sm md:text-base tracking-wide">
            {category.name}
          </span>
          <ArrowRight className="w-4 h-4 text-luxury-accent opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300" />
        </motion.button>
      ))}
      
      {/* Mobile tap hint */}
      {isMobile && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs text-luxury-muted/60 mt-4 pt-4 border-t border-luxury-border"
        >
          Tap panel again to browse all {gender === 'men' ? "men's" : "women's"} items
        </motion.p>
      )}
    </motion.div>
  );

  // Brand content for center panel
  const BrandContent = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 mt-6"
    >
      <p className="text-luxury-muted font-body text-sm md:text-base leading-relaxed max-w-md">
        Born from a passion for exceptional craftsmanship, Signature Denim represents 
        the pinnacle of luxury denim. Each piece is meticulously crafted for those 
        who appreciate the art of timeless style.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 pt-2">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDesignClick}
          className="group flex items-center justify-center gap-3 bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg px-8 py-4 transition-all duration-300"
          data-testid="node-design-btn"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-xs tracking-[0.2em] uppercase font-body">Design Yours</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleExploreClick}
          className="group flex items-center justify-center gap-3 border border-luxury-accent text-luxury-accent hover:bg-luxury-accent hover:text-luxury-bg px-8 py-4 transition-all duration-300"
          data-testid="node-explore-btn"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="text-xs tracking-[0.2em] uppercase font-body">Explore Collection</span>
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <div 
      className={`
        flex w-full overflow-hidden
        ${isMobile ? 'flex-col' : 'flex-row h-full'}
      `}
      data-testid="node-container"
    >
      {/* MEN Panel */}
      <NodePanel
        id="men"
        title="Men"
        isHovered={hoveredNode === 'men'}
        isOtherHovered={isOtherHovered && hoveredNode !== 'men'}
        isActive={activeNode === 'men'}
        isExiting={isExiting}
        exitDirection={exitDirection}
        onHover={handleHover}
        onLeave={handleLeave}
        onClick={handleClick}
        isMobile={isMobile}
        isExpanded={expandedMobile === 'men'}
      >
        <motion.h2 
          className="font-display text-3xl md:text-4xl lg:text-5xl tracking-[0.3em] uppercase text-luxury-text"
          style={{ fontFamily: "'Cinzel', serif" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Men
        </motion.h2>
        
        <AnimatePresence mode="wait">
          {shouldShowContent('men') && (
            <CategoryList key="men-categories" categories={menCategories} gender="men" />
          )}
        </AnimatePresence>
      </NodePanel>

      {/* CENTER Panel - Signature */}
      <NodePanel
        id="center"
        title="Signature"
        isHovered={hoveredNode === 'center'}
        isOtherHovered={isOtherHovered && hoveredNode !== 'center'}
        isActive={activeNode === 'center'}
        isExiting={isExiting}
        exitDirection={exitDirection}
        onHover={handleHover}
        onLeave={handleLeave}
        onClick={handleClick}
        isMobile={isMobile}
        isExpanded={expandedMobile === 'center'}
      >
        <div className="flex flex-col items-center justify-center text-center">
          <Logo size={shouldShowContent('center') ? 'large' : 'default'} />
          
          <AnimatePresence mode="wait">
            {shouldShowContent('center') && (
              <BrandContent key="brand-content" />
            )}
          </AnimatePresence>

          {activeNode === 'center' && !isMobile && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={handleResetCenter}
              className="mt-8 text-xs tracking-[0.15em] uppercase text-luxury-muted hover:text-luxury-accent transition-colors"
              data-testid="reset-center-btn"
            >
              ← Back to Navigation
            </motion.button>
          )}
        </div>
      </NodePanel>

      {/* WOMEN Panel */}
      <NodePanel
        id="women"
        title="Women"
        isHovered={hoveredNode === 'women'}
        isOtherHovered={isOtherHovered && hoveredNode !== 'women'}
        isActive={activeNode === 'women'}
        isExiting={isExiting}
        exitDirection={exitDirection}
        onHover={handleHover}
        onLeave={handleLeave}
        onClick={handleClick}
        isMobile={isMobile}
        isExpanded={expandedMobile === 'women'}
      >
        <motion.h2 
          className="font-display text-3xl md:text-4xl lg:text-5xl tracking-[0.3em] uppercase text-luxury-text"
          style={{ fontFamily: "'Cinzel', serif" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Women
        </motion.h2>
        
        <AnimatePresence mode="wait">
          {shouldShowContent('women') && (
            <CategoryList key="women-categories" categories={womenCategories} gender="women" />
          )}
        </AnimatePresence>
      </NodePanel>
    </div>
  );
};

export default NodeContainer;
