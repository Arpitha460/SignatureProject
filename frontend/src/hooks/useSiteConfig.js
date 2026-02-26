/**
 * useSiteConfig Hook - Access and update site configuration
 */

import { useState, useEffect, useCallback } from 'react';
import { getSiteConfig, setSiteConfig, isPincodePlaceholder } from '@/config/siteConfig';

export const useSiteConfig = () => {
  const [config, setConfig] = useState(getSiteConfig());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Listen for config updates from other components
  useEffect(() => {
    const handleConfigUpdate = (event) => {
      setConfig(event.detail);
    };

    window.addEventListener('siteConfigUpdated', handleConfigUpdate);
    return () => window.removeEventListener('siteConfigUpdated', handleConfigUpdate);
  }, []);

  const updateConfig = useCallback((newConfig) => {
    setLoading(true);
    setError(null);
    try {
      const success = setSiteConfig(newConfig);
      if (success) {
        setConfig(newConfig);
      } else {
        setError('Failed to save configuration');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateBrandField = useCallback((fieldName, value) => {
    const newConfig = { ...config, brand: { ...config.brand, [fieldName]: value } };
    updateConfig(newConfig);
  }, [config, updateConfig]);

  const hasPincodePlaceholder = isPincodePlaceholder(config.brand?.pincode || '');

  return {
    config,
    brand: config.brand,
    loading,
    error,
    updateConfig,
    updateBrandField,
    hasPincodePlaceholder,
  };
};

export default useSiteConfig;
