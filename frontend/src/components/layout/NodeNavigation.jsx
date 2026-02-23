// Node Navigation Panel Component - Core Homepage Experience
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';
import { Logo } from '../common/Logo';
import { ImagePlaceholder } from '../common/ImagePlaceholder';
import { menCategories } from '@/data/menProducts';
import { womenCategories } from '@/data/womenProducts';

export const NodeNavigation = () => {
  const navigate = useNavigate();
  const [activePanel, setActivePanel] = useState(null);
  const [hoveredPanel, setHoveredPanel] = useState(null);

  const handlePanelClick = (panelId) => {
    setActivePanel(activePanel === panelId ? null : panelId);
  };

  const handleCategoryClick = (gender, category) => {
    navigate(`/${gender}/${category.slug}`);
  };

  const getPanelClasses = (panelId) => {
    const isActive = activePanel === panelId;
    const isOther = activePanel && activePanel !== panelId;
    
    return `
      relative cursor-pointer overflow-hidden
      transition-all duration-700 ease-luxury
      ${isActive ? 'flex-[3]' : isOther ? 'flex-[0.5] opacity-50' : 'flex-1'}
      ${isOther ? 'blur-[2px]' : ''}
      hover:opacity-100 hover:blur-0
    `;
  };

  const PanelContent = ({ panelId, title, categories, gender }) => {
    const isActive = activePanel === panelId;
    
    return (
      <div className="absolute inset-0 flex flex-col">
        {/* Background */}
        <div className="absolute inset-0">
          {gender ? (
            <ImagePlaceholder type="model" label={`${title} Model`} aspectRatio="" className="h-full" />
          ) : (
            <div className="h-full bg-gradient-to-b from-luxury-surface to-luxury-bg" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg via-luxury-bg/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Panel Title */}
            <h2 
              className="font-display text-3xl md:text-4xl lg:text-5xl tracking-[0.3em] uppercase text-luxury-text mb-6"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              {title}
            </h2>

            {/* Categories - Show when active */}
            <AnimatePresence>
              {isActive && categories && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-3 mt-8"
                >
                  {categories.map((category, index) => (
                    <motion.button
                      key={category.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCategoryClick(gender, category);
                      }}
                      className="group flex items-center gap-4 text-left w-full"
                      data-testid={`nav-category-${category.id}`}
                    >
                      <span className="text-luxury-muted group-hover:text-luxury-accent transition-colors duration-300 font-body text-sm md:text-base tracking-wide">
                        {category.name}
                      </span>
                      <ArrowRight className="w-4 h-4 text-luxury-accent opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300" />
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Brand Content - Show when center is active */}
            <AnimatePresence>
              {isActive && panelId === 'brand' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8 mt-8"
                >
                  <p className="text-luxury-muted font-body text-sm md:text-base leading-relaxed max-w-md">
                    Born from a passion for exceptional craftsmanship, Signature Denim represents 
                    the pinnacle of luxury denim. Each piece is meticulously crafted for those 
                    who appreciate the art of timeless style.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/design');
                      }}
                      className="group flex items-center justify-center gap-3 bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg px-8 py-4 transition-all duration-300"
                      data-testid="design-yours-btn"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span className="text-xs tracking-[0.2em] uppercase font-body">Design Yours</span>
                    </button>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/men/pants');
                      }}
                      className="group flex items-center justify-center gap-3 border border-luxury-accent text-luxury-accent hover:bg-luxury-accent hover:text-luxury-bg px-8 py-4 transition-all duration-300"
                      data-testid="explore-collection-btn"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span className="text-xs tracking-[0.2em] uppercase font-body">Explore Collection</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Vertical Label - Shows when collapsed */}
        {activePanel && activePanel !== panelId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <span 
              className="font-display text-xl tracking-[0.4em] uppercase text-luxury-text/60 transform -rotate-90 whitespace-nowrap"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              {title}
            </span>
          </motion.div>
        )}
      </div>
    );
  };

  return (
    <div 
      className="flex flex-col md:flex-row h-screen w-full overflow-hidden"
      data-testid="node-navigation"
    >
      {/* MEN Panel */}
      <motion.div
        className={getPanelClasses('men')}
        onClick={() => handlePanelClick('men')}
        onMouseEnter={() => setHoveredPanel('men')}
        onMouseLeave={() => setHoveredPanel(null)}
        layout
        data-testid="panel-men"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-bg to-[#162032]" />
        <PanelContent 
          panelId="men" 
          title="Men" 
          categories={menCategories}
          gender="men"
        />
      </motion.div>

      {/* CENTER - Brand Panel */}
      <motion.div
        className={`${getPanelClasses('brand')} border-x border-white/5`}
        onClick={() => handlePanelClick('brand')}
        onMouseEnter={() => setHoveredPanel('brand')}
        onMouseLeave={() => setHoveredPanel(null)}
        layout
        data-testid="panel-brand"
      >
        <div className="absolute inset-0 bg-luxury-bg" />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <Logo size={activePanel === 'brand' ? 'large' : 'default'} />
        </div>
        <PanelContent 
          panelId="brand" 
          title="Signature" 
          categories={null}
          gender={null}
        />
      </motion.div>

      {/* WOMEN Panel */}
      <motion.div
        className={getPanelClasses('women')}
        onClick={() => handlePanelClick('women')}
        onMouseEnter={() => setHoveredPanel('women')}
        onMouseLeave={() => setHoveredPanel(null)}
        layout
        data-testid="panel-women"
      >
        <div className="absolute inset-0 bg-gradient-to-bl from-luxury-bg to-[#162032]" />
        <PanelContent 
          panelId="women" 
          title="Women" 
          categories={womenCategories}
          gender="women"
        />
      </motion.div>
    </div>
  );
};

export default NodeNavigation;
