// Footer Component
import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { GoldStreak } from '../common/GoldStreak';
import { useSiteConfig } from '@/hooks/useSiteConfig';

export const Footer = () => {
  const { brand, hasPincodePlaceholder } = useSiteConfig();
  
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
          {/* Brand & Contact */}
          <div className="lg:col-span-2">
            <Logo size="default" className="mb-6" />
            <p className="text-luxury-muted text-sm leading-relaxed max-w-sm font-body mb-6">
              Crafted for those who dare to be different. Premium denim, 
              exceptional craftsmanship, timeless style.
            </p>
            
            {/* Contact Information */}
            <div className="space-y-2 text-sm">
              <div>
                <p className="text-xs text-luxury-muted font-body">Email</p>
                <a href={`mailto:${brand?.email}`} className="text-luxury-accent hover:text-luxury-accentHover transition-colors font-body">
                  {brand?.email}
                </a>
              </div>
              <div>
                <p className="text-xs text-luxury-muted font-body">Phone</p>
                <a href={`tel:${brand?.phone}`} className="text-luxury-accent hover:text-luxury-accentHover transition-colors font-body">
                  {brand?.phone}
                </a>
              </div>
              {brand?.gst && (
                <div>
                  <p className="text-xs text-luxury-muted font-body">GST No.</p>
                  <p className="text-luxury-text font-body">{brand.gst}</p>
                </div>
              )}
            </div>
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
        <div className="mt-16 pt-8 border-t border-luxury-border space-y-6">
          {/* Address & Legal */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
            <div className="space-y-4 flex-1">
              <div>
                <p className="text-xs text-luxury-muted font-body mb-1">Physical Address</p>
                <p className="text-sm text-luxury-text font-body">
                  {brand?.address && `${brand.address}, ${brand.city}, ${brand.state} ${brand.pincode}`}
                </p>
                {hasPincodePlaceholder && (
                  <p className="text-xs text-yellow-600 mt-2 flex items-center gap-1">
                    ⚠ Update official pincode before going live.
                  </p>
                )}
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <Link to="#" className="text-xs text-luxury-muted hover:text-luxury-accent transition-colors font-body">
                Privacy Policy
              </Link>
              <Link to="#" className="text-xs text-luxury-muted hover:text-luxury-accent transition-colors font-body">
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-luxury-border pt-6">
            <p className="text-xs text-luxury-muted font-body">
              © 2026 {brand?.name || 'Signature'} Denim. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
