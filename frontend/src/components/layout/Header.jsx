// Header Component - Updated with cart functionality
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Search, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '../common/Logo';
import { useCart } from '@/context/CartContext';

export const Header = ({ transparent = false }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { openCart, getCartCount } = useCart();
  const { currentUser, logout } = useAuth();
  
  const cartCount = getCartCount();

  const navLinks = [
    { label: 'Men', href: '/men' },
    { label: 'Women', href: '/women' },
    { label: 'Design Yours', href: '/design' },
    { label: 'Collections', href: '/#collections' },
  ];

  return (
    <header 
      className={`
        fixed top-0 left-0 right-0 z-40 
        ${transparent ? 'bg-transparent' : 'glass-panel'}
      `}
      data-testid="header"
    >
      {/* Thin animated gold strip for premium accent (non-hero alteration) */}
      <div className="w-full bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent">
        <div className="h-[3px] mx-auto max-w-7xl animate-[goldStrip_4s_linear_infinite] bg-gradient-to-r from-yellow-400 to-yellow-600" />
      </div>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-luxury-text hover:text-luxury-accent transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Navigation - Left */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-xs tracking-[0.15em] uppercase text-luxury-muted hover:text-luxury-accent transition-colors duration-300 font-body"
                data-testid={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Center Logo */}
          <Link to="/" className="absolute left-1/2 transform -translate-x-1/2">
            <Logo size="small" />
          </Link>

          {/* Desktop Navigation - Right */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-xs tracking-[0.15em] uppercase text-luxury-muted hover:text-luxury-accent transition-colors duration-300 font-body"
                data-testid={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button 
              className="text-luxury-muted hover:text-luxury-accent transition-colors duration-300"
              data-testid="search-btn"
            >
              <Search className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              {currentUser ? (
                <>
                  {currentUser.role === 'admin' && (
                    <button onClick={() => navigate('/admin')} className="text-xs text-luxury-muted hover:text-luxury-accent">Admin</button>
                  )}
                  <button onClick={() => logout()} className="text-xs text-luxury-muted hover:text-luxury-accent">Logout</button>
                </>
              ) : (
                <button onClick={() => navigate('/login')} className="text-luxury-muted hover:text-luxury-accent transition-colors duration-300" data-testid="account-btn">
                  <User className="w-5 h-5" />
                </button>
              )}
            </div>
            <button 
              onClick={openCart}
              className="text-luxury-muted hover:text-luxury-accent transition-colors duration-300 relative"
              data-testid="cart-btn"
            >
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-luxury-accent text-luxury-bg text-[10px] flex items-center justify-center px-1"
                    data-testid="cart-count"
                  >
                    {cartCount > 99 ? '99+' : cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden glass-panel border-t border-luxury-border"
          >
            <nav className="container mx-auto px-6 py-8 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block text-sm tracking-[0.15em] uppercase text-luxury-text hover:text-luxury-accent transition-colors duration-300 font-body"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/cart"
                className="block text-sm tracking-[0.15em] uppercase text-luxury-text hover:text-luxury-accent transition-colors duration-300 font-body"
                onClick={() => setIsMenuOpen(false)}
              >
                Cart ({cartCount})
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
