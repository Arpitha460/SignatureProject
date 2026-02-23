// Footer Component
import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { GoldStreak } from '../common/GoldStreak';

export const Footer = () => {
  const footerLinks = {
    shop: [
      { label: 'Men', href: '/men' },
      { label: 'Women', href: '/women' },
      { label: 'New Arrivals', href: '/#collections' },
      { label: 'Design Your Own', href: '/design' },
    ],
    about: [
      { label: 'Our Story', href: '#' },
      { label: 'Craftsmanship', href: '#' },
      { label: 'Sustainability', href: '#' },
      { label: 'Careers', href: '#' },
    ],
    support: [
      { label: 'Contact Us', href: '#' },
      { label: 'Size Guide', href: '#' },
      { label: 'Shipping', href: '#' },
      { label: 'Returns', href: '#' },
    ],
  };

  return (
    <footer className="bg-luxury-surface border-t border-luxury-border" data-testid="footer">
      <GoldStreak />
      
      <div className="container mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 md:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo size="default" className="mb-6" />
            <p className="text-luxury-muted text-sm leading-relaxed max-w-sm font-body">
              Crafted for those who dare to be different. Premium denim, 
              exceptional craftsmanship, timeless style.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-luxury-text mb-6 font-body">
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link 
                    to={link.href}
                    className="text-sm text-luxury-muted hover:text-luxury-accent transition-colors duration-300 font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-luxury-text mb-6 font-body">
              About
            </h4>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link 
                    to={link.href}
                    className="text-sm text-luxury-muted hover:text-luxury-accent transition-colors duration-300 font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-luxury-text mb-6 font-body">
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link 
                    to={link.href}
                    className="text-sm text-luxury-muted hover:text-luxury-accent transition-colors duration-300 font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-luxury-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-luxury-muted font-body">
            © 2026 Signature Denim. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="#" className="text-xs text-luxury-muted hover:text-luxury-accent transition-colors font-body">
              Privacy Policy
            </Link>
            <Link to="#" className="text-xs text-luxury-muted hover:text-luxury-accent transition-colors font-body">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
