// Homepage - Signature Denim (Phase 2 - Enhanced Node Navigation)
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NodeContainer } from '@/components/common/NodeContainer';
import { Logo } from '@/components/common/Logo';
import { GoldStreak } from '@/components/common/GoldStreak';
import { ImagePlaceholder } from '@/components/common/ImagePlaceholder';

const HomePage = () => {
  const navigate = useNavigate();

  // New Collections data
  const newCollections = [
    { id: 'raw-series', name: 'Raw Series', description: 'Unwashed Japanese selvedge', image: 'collection-1.jpg' },
    { id: 'heritage', name: 'Heritage Collection', description: 'Timeless classics reimagined', image: 'collection-2.jpg' },
    { id: 'urban', name: 'Urban Edge', description: 'Contemporary city style', image: 'collection-3.jpg' },
  ];

  return (
    <div className="min-h-screen bg-luxury-bg grain-overlay" data-testid="homepage">
      {/* Hero Section with Quote */}
      <section className="relative h-screen flex flex-col">
        {/* Top Quote Area */}
        <div className="pt-16 md:pt-20 pb-6 md:pb-8 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-base md:text-lg lg:text-xl text-luxury-text/80 italic tracking-wide"
            style={{ fontFamily: "'Playfair Display', serif" }}
            data-testid="hero-quote"
          >
            "Crafted for Those Who Dare to Be Different"
          </motion.p>
        </div>

        {/* Gold Streak Animation */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mx-auto max-w-md w-full px-8"
        >
          <GoldStreak />
        </motion.div>

        {/* Logo */}
        <motion.div 
          className="py-4 md:py-6 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <Logo size="large" />
        </motion.div>

        {/* Node Navigation System - Enhanced Phase 2 */}
        <motion.div 
          className="flex-1 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <NodeContainer />
        </motion.div>
      </section>

      {/* New Collections Section */}
      <section 
        id="collections" 
        className="py-24 md:py-32 px-6 bg-luxury-surface"
        data-testid="collections-section"
      >
        <div className="container mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 
              className="font-display text-3xl md:text-4xl lg:text-5xl tracking-[0.2em] uppercase text-luxury-text mb-4"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              New Collections
            </h2>
            <p className="text-luxury-muted text-sm md:text-base font-body max-w-lg mx-auto">
              Discover our latest arrivals, crafted with uncompromising attention to detail
            </p>
          </motion.div>

          {/* Collections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {newCollections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group cursor-pointer"
                onClick={() => navigate('/men/pants')}
                data-testid={`collection-${collection.id}`}
              >
                {/* Collection Image */}
                <div className="relative overflow-hidden mb-6">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ImagePlaceholder 
                      type="hero" 
                      label={collection.name}
                      aspectRatio="aspect-[4/5]"
                    />
                  </motion.div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-luxury-accent/0 group-hover:bg-luxury-accent/10 transition-colors duration-500" />
                </div>

                {/* Collection Info */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-lg tracking-wide text-luxury-text group-hover:text-luxury-accent transition-colors duration-300">
                      {collection.name}
                    </h3>
                    <p className="text-sm text-luxury-muted font-body mt-1">
                      {collection.description}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-luxury-accent opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Your Own CTA */}
      <section className="py-24 md:py-32 px-6 bg-luxury-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <ImagePlaceholder type="texture" label="" aspectRatio="" className="h-full" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 container mx-auto text-center"
        >
          <h2 
            className="font-display text-3xl md:text-4xl lg:text-5xl tracking-[0.2em] uppercase text-luxury-text mb-6"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            Design Your Own
          </h2>
          <p className="text-luxury-muted text-sm md:text-base font-body max-w-lg mx-auto mb-10">
            Create a one-of-a-kind piece tailored to your exact specifications. 
            Choose your fabric, fit, and finish.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/design')}
            className="inline-flex items-center gap-3 bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg px-10 py-4 transition-colors duration-300"
            data-testid="design-cta-btn"
          >
            <span className="text-xs tracking-[0.2em] uppercase font-body">Start Designing</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
