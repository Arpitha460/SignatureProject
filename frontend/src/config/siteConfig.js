/**
 * Site Configuration - Centralized brand and contact info
 * Stored in localStorage and editable from Admin Dashboard
 */

const DEFAULT_SITE_CONFIG = {
  brand: {
    name: 'Signature',
    tagline: 'Crafted Excellence in Denim',
    email: 'contact@signature.com',
    phone: '+91 9876543210',
    gst: '27AABCT1234H1Z0',
    address: 'Plot 42, Business Park',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '5600XX', // Placeholder for now
    socialLinks: {
      instagram: 'https://instagram.com/signature',
      facebook: 'https://facebook.com/signature',
      twitter: 'https://twitter.com/signature',
    },
  },
};

const STORAGE_KEY = 'signature_site_config';

/**
 * Get site configuration from localStorage or return default
 */
export const getSiteConfig = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading site config from localStorage:', error);
  }
  return DEFAULT_SITE_CONFIG;
};

/**
 * Update site configuration in localStorage
 */
export const setSiteConfig = (config) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    // Dispatch event for other components to listen for config changes
    window.dispatchEvent(new CustomEvent('siteConfigUpdated', { detail: config }));
    return true;
  } catch (error) {
    console.error('Error saving site config to localStorage:', error);
    return false;
  }
};

/**
 * Update specific brand field
 */
export const updateBrandField = (fieldName, value) => {
  const config = getSiteConfig();
  config.brand[fieldName] = value;
  return setSiteConfig(config);
};

/**
 * Check if pincode is non-numeric (placeholder)
 */
export const isPincodePlaceholder = (pincode) => {
  return /[^0-9]/.test(pincode);
};

/**
 * Initialize configuration if not exists
 */
export const initializeConfig = () => {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    setSiteConfig(DEFAULT_SITE_CONFIG);
  }
};

export default {
  DEFAULT_SITE_CONFIG,
  getSiteConfig,
  setSiteConfig,
  updateBrandField,
  isPincodePlaceholder,
  initializeConfig,
};
