import { useState, useEffect } from 'react';
import { getProducts, getOffers, calculateDiscountedPrice, ensureInitialProducts } from '@/lib/storage';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    // Seed initial products on first load if needed
    ensureInitialProducts();
    setProducts(getProducts());
    setOffers(getOffers());
  }, []);

  const getProductsByCategory = (category) => {
    return products.filter(p => p.category === category && p.isActive !== false);
  };

  const getProductPrice = (product) => {
    return calculateDiscountedPrice(product.basePrice || 0, offers, product.id, product.collectionTag);
  };

  const getApplicableOffers = (productId, collectionId) => {
    return offers.filter(o => {
      const now = new Date();
      const start = new Date(o.startDate);
      const end = new Date(o.endDate);
      return now >= start && now <= end && (
        o.appliesTo === 'all' || 
        (o.appliesTo === 'product' && o.productId === productId) || 
        (o.appliesTo === 'collection' && o.collectionId === collectionId)
      );
    });
  };

  return {
    products,
    offers,
    getProductsByCategory,
    getProductPrice,
    getApplicableOffers,
  };
};

export default useProducts;
