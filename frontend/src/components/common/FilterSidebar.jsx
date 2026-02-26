// Filter Sidebar Component
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, ChevronUp } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export const FilterSidebar = ({ 
  isOpen, 
  onClose, 
  filters,
  selectedFilters,
  onFilterChange,
  onCustomMeasurementToggle,
  customMeasurement = false 
}) => {
  const [expandedSections, setExpandedSections] = useState(['size', 'fit', 'color']);

  const toggleSection = (section) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const FilterSection = ({ title, id, children }) => {
    const isExpanded = expandedSections.includes(id);
    
    return (
      <div className="border-b border-luxury-border py-5">
        <button
          className="w-full flex items-center justify-between text-luxury-text hover:text-luxury-accent transition-colors duration-300"
          onClick={() => toggleSection(id)}
          data-testid={`filter-section-${id}`}
        >
          <span className="text-xs tracking-[0.2em] uppercase font-body">{title}</span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
        
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-4 space-y-3">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`
          fixed lg:relative top-0 left-0 h-screen lg:h-auto w-full max-w-xs 
          glass-panel z-50 lg:z-auto lg:max-w-sm
          lg:block
          ${isOpen ? 'block' : 'hidden lg:block'}
        `}
        initial={{ x: '-100%' }}
        animate={{ x: isOpen || window.innerWidth >= 1024 ? 0 : '-100%' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        data-testid="filter-sidebar"
      >
        <div className="p-6 h-full overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-sm tracking-[0.2em] uppercase text-luxury-text font-body">
              Filters
            </h2>
            <button 
              onClick={onClose}
              className="lg:hidden text-luxury-muted hover:text-luxury-text transition-colors"
              data-testid="close-filters-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Size Filter */}
          {filters.sizes && (
            <FilterSection title="Size" id="size">
              <div className="grid grid-cols-4 gap-2">
                {filters.sizes.map((size) => (
                  <button
                    key={size}
                    className={`
                      py-2 text-xs tracking-wide border transition-all duration-300
                      ${selectedFilters.sizes?.includes(size)
                        ? 'border-luxury-accent bg-luxury-accent/10 text-luxury-accent'
                        : 'border-luxury-border text-luxury-muted hover:border-luxury-accent hover:text-luxury-text'
                      }
                    `}
                    onClick={() => onFilterChange('sizes', size)}
                    data-testid={`filter-size-${size}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </FilterSection>
          )}

          {/* Fit Filter */}
          {filters.fits && (
            <FilterSection title="Fit" id="fit">
              {filters.fits.map((fit) => (
                <div key={fit} className="flex items-center space-x-3">
                  <Checkbox
                    id={`fit-${fit}`}
                    checked={selectedFilters.fits?.includes(fit)}
                    onCheckedChange={() => onFilterChange('fits', fit)}
                    className="border-luxury-border data-[state=checked]:bg-luxury-accent data-[state=checked]:border-luxury-accent"
                  />
                  <Label 
                    htmlFor={`fit-${fit}`}
                    className="text-sm text-luxury-muted hover:text-luxury-text cursor-pointer transition-colors"
                  >
                    {fit}
                  </Label>
                </div>
              ))}
            </FilterSection>
          )}

          {/* Color Filter */}
          {filters.colors && (
            <FilterSection title="Color" id="color">
              <div className="grid grid-cols-2 gap-3">
                {filters.colors.map((color) => (
                  <button
                    key={color.id}
                    className={`
                      flex items-center gap-3 py-2 px-3 border transition-all duration-300
                      ${selectedFilters.colors?.includes(color.id)
                        ? 'border-luxury-accent bg-luxury-accent/10'
                        : 'border-luxury-border hover:border-luxury-accent'
                      }
                    `}
                    onClick={() => onFilterChange('colors', color.id)}
                    data-testid={`filter-color-${color.id}`}
                  >
                    <div 
                      className="w-4 h-4 rounded-full border border-luxury-border"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-xs text-luxury-muted">{color.name}</span>
                  </button>
                ))}
              </div>
            </FilterSection>
          )}

          {/* Custom Measurement Toggle */}
          <div className="py-6 border-b border-luxury-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-luxury-text font-body">
                  Custom Measurement
                </p>
                <p className="text-xs text-luxury-muted mt-1">
                  Made to your exact specifications
                </p>
              </div>
              <Switch
                checked={customMeasurement}
                onCheckedChange={onCustomMeasurementToggle}
                className="data-[state=checked]:bg-luxury-accent"
                data-testid="custom-measurement-toggle"
              />
            </div>
          </div>

          {/* Clear Filters */}
          <button
            className="w-full mt-6 py-3 text-xs tracking-[0.2em] uppercase text-luxury-muted hover:text-luxury-accent border border-luxury-border hover:border-luxury-accent transition-all duration-300"
            onClick={() => onFilterChange('clear')}
            data-testid="clear-filters-btn"
          >
            Clear All Filters
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default FilterSidebar;
