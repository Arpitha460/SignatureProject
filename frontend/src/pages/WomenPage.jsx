// Women's Category Page
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Filter, ArrowLeft } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/common/ProductCard';
import { FilterSidebar } from '@/components/common/FilterSidebar';
import { ImagePlaceholder } from '@/components/common/ImagePlaceholder';
import { womenProducts, womenCategories, sizes, fits, colors } from '@/data/womenProducts';
import { useProducts } from '@/hooks/useProducts';

const WomenPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const { products: dynamicProducts, offers, getProductPrice, getApplicableOffers } = useProducts();
  
  const [products, setProducts] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    sizes: [],
    fits: [],
    colors: [],
  });
  const [customMeasurement, setCustomMeasurement] = useState(false);

  // Get current category info
  const currentCategory = womenCategories.find(c => c.slug === category);

  // Load products based on category
  useEffect(() => {
    if (!category) {
      return;
    }
    
    let productList = womenProducts[category] || [];
    
    // Merge with dynamic products from localStorage
    const dynamicInCategory = dynamicProducts.filter(p => p.category === category && p.isActive !== false);
    productList = [...productList, ...dynamicInCategory];
    
    // Apply filters
    let filtered = [...productList];
    
    if (selectedFilters.sizes.length > 0) {
      filtered = filtered.filter(p => 
        p.sizes ? p.sizes.some(s => selectedFilters.sizes.includes(s)) : true
      );
    }
    
    if (selectedFilters.colors.length > 0) {
      filtered = filtered.filter(p => 
        p.colors ? p.colors.some(c => selectedFilters.colors.includes(c)) : true
      );
    }
    
    setProducts(filtered);
  }, [category, selectedFilters, dynamicProducts]);

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'clear') {
      setSelectedFilters({ sizes: [], fits: [], colors: [] });
      return;
    }
    
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter(v => v !== value)
        : [...prev[filterType], value]
    }));
  };

  const handleProductClick = (product) => {
    console.log('Product clicked:', product);
  };

  // Render category landing page
  if (!category) {
    return (
      <div className="min-h-screen bg-luxury-bg" data-testid="women-landing">
        <Header />
        
        <main className="pt-24 pb-16">
          {/* Hero */}
          <section className="relative h-[60vh] flex items-center justify-center">
            <ImagePlaceholder type="hero" label="Women's Collection" aspectRatio="" className="absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg via-luxury-bg/50 to-transparent" />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 text-center"
            >
              <h1 
                className="font-display text-4xl md:text-5xl lg:text-6xl tracking-[0.3em] uppercase text-luxury-text mb-4"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                Women
              </h1>
              <p className="text-luxury-muted font-body">Elegance meets contemporary denim design</p>
            </motion.div>
          </section>

          {/* Categories Grid */}
          <section className="container mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {womenCategories.map((cat, index) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group cursor-pointer"
                  onClick={() => navigate(`/women/${cat.slug}`)}
                  data-testid={`women-category-${cat.id}`}
                >
                  <div className="relative overflow-hidden mb-4">
                    <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.6 }}>
                      <ImagePlaceholder type="product" label={cat.name} aspectRatio="aspect-[3/4]" />
                    </motion.div>
                    <div className="absolute inset-0 bg-luxury-accent/0 group-hover:bg-luxury-accent/10 transition-colors duration-500" />
                  </div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg tracking-wide text-luxury-text group-hover:text-luxury-accent transition-colors">
                      {cat.name}
                    </h3>
                    <ChevronRight className="w-5 h-5 text-luxury-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    );
  }

  // Render product grid
  return (
    <div className="min-h-screen bg-luxury-bg" data-testid="women-products">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Breadcrumb */}
        <div className="container mx-auto px-6 py-4">
          <nav className="flex items-center gap-2 text-sm text-luxury-muted">
            <Link to="/women" className="hover:text-luxury-accent transition-colors">Women</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-luxury-text">{currentCategory?.name}</span>
          </nav>
        </div>

        {/* Title & Filter Toggle */}
        <section className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate(-1)}
                className="text-luxury-muted hover:text-luxury-accent transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 
                className="font-display text-2xl md:text-3xl tracking-[0.2em] uppercase text-luxury-text"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                {currentCategory?.name}
              </h1>
              <span className="text-sm text-luxury-muted font-body">
                ({products.length} items)
              </span>
            </div>
            
            <button
              onClick={() => setIsFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 text-luxury-muted hover:text-luxury-accent transition-colors"
              data-testid="filter-toggle-btn"
            >
              <Filter className="w-5 h-5" />
              <span className="text-xs tracking-[0.15em] uppercase">Filters</span>
            </button>
          </div>
        </section>

        {/* Main Content */}
        <section className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Filter Sidebar - Hidden on mobile unless opened */}
            <div className="lg:w-72 lg:flex-shrink-0">
              <FilterSidebar
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                filters={{ sizes, fits, colors }}
                selectedFilters={selectedFilters}
                onFilterChange={handleFilterChange}
                customMeasurement={customMeasurement}
                onCustomMeasurementToggle={setCustomMeasurement}
              />
            </div>

            {/* Product Grid */}
            <div className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={category}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12"
                >
                  {products.map((product) => {
                    // Ensure product is valid before rendering
                    if (!product || !product.id) {
                      console.warn('WomenPage: Skipping invalid product', product);
                      return null;
                    }
                    return (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onClick={handleProductClick}
                        gender="women"
                      />
                    );
                  })}
                </motion.div>
              </AnimatePresence>
              
              {products.length === 0 && (
                <div className="py-20 text-center">
                  <p className="text-luxury-muted font-body">No products found matching your filters.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Design Your Own Section */}
        <section className="container mx-auto px-6 py-20 mt-16 border-t border-luxury-border">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 md:p-12 text-center"
          >
            <h2 
              className="font-display text-2xl md:text-3xl tracking-[0.2em] uppercase text-luxury-text mb-4"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              Design Your Own
            </h2>
            <p className="text-luxury-muted font-body text-sm mb-8 max-w-md mx-auto">
              Create a custom piece tailored to your unique style and measurements.
            </p>
            <button
              onClick={() => navigate('/design')}
              className="inline-flex items-center gap-3 bg-luxury-accent hover:bg-luxury-accentHover text-luxury-bg px-8 py-3 transition-colors duration-300"
              data-testid="design-section-btn"
            >
              <span className="text-xs tracking-[0.2em] uppercase font-body">Start Designing</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default WomenPage;
