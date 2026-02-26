// LocalStorage helpers for users, current user, and orders
const USERS_KEY = 'signature_denim_users';
const CURRENT_USER_KEY = 'signature_denim_currentUser';
const ORDERS_KEY = 'signature_denim_orders';

export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw || '[]');
  } catch (e) {
    console.error('getUsers parse error', e);
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users || []));
}

export function ensureDefaultAdmin() {
  const users = getUsers();
  const exists = users.find(u => u.email === 'admin@signature.com');
  if (!exists) {
    users.push({
      id: 'u-admin',
      name: 'Administrator',
      email: 'admin@signature.com',
      phone: '',
      password: 'admin123',
      role: 'admin'
    });
    saveUsers(users);
  }
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error('getCurrentUser parse error', e);
    return null;
  }
}

export function setCurrentUser(user) {
  if (!user) {
    localStorage.removeItem(CURRENT_USER_KEY);
    return;
  }
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

export function getOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw || '[]');
  } catch (e) {
    console.error('getOrders parse error', e);
    return [];
  }
}

export function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders || []));
}

export function addOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);
}

// Products management
const PRODUCTS_KEY = 'signature_denim_products';

export function getProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('getProducts parse error', e);
    return [];
  }
}

export function saveProducts(products) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products || []));
}

export function addProduct(product) {
  const products = getProducts();
  const newProd = { ...product, id: `p-${Date.now()}`, createdAt: new Date().toISOString() };
  products.push(newProd);
  saveProducts(products);
  return newProd;
}

export function updateProduct(productId, updates) {
  const products = getProducts();
  const idx = products.findIndex(p => p.id === productId);
  if (idx !== -1) {
    products[idx] = { ...products[idx], ...updates };
    saveProducts(products);
  }
}

export function deleteProduct(productId) {
  const products = getProducts();
  saveProducts(products.filter(p => p.id !== productId));
}

// Collections management
const COLLECTIONS_KEY = 'signature_denim_collections';

export function getCollections() {
  try {
    const raw = localStorage.getItem(COLLECTIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('getCollections parse error', e);
    return [];
  }
}

export function saveCollections(collections) {
  localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(collections || []));
}

export function addCollection(collection) {
  const collections = getCollections();
  const newColl = { ...collection, id: `c-${Date.now()}`, visible: true, createdAt: new Date().toISOString() };
  collections.push(newColl);
  saveCollections(collections);
  return newColl;
}

export function updateCollection(collectionId, updates) {
  const collections = getCollections();
  const idx = collections.findIndex(c => c.id === collectionId);
  if (idx !== -1) {
    collections[idx] = { ...collections[idx], ...updates };
    saveCollections(collections);
  }
}

export function deleteCollection(collectionId) {
  const collections = getCollections();
  saveCollections(collections.filter(c => c.id !== collectionId));
}

// Offers management
const OFFERS_KEY = 'signature_denim_offers';

export function getOffers() {
  try {
    const raw = localStorage.getItem(OFFERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('getOffers parse error', e);
    return [];
  }
}

export function saveOffers(offers) {
  localStorage.setItem(OFFERS_KEY, JSON.stringify(offers || []));
}

export function addOffer(offer) {
  const offers = getOffers();
  const newOffer = { ...offer, id: `o-${Date.now()}`, createdAt: new Date().toISOString() };
  offers.push(newOffer);
  saveOffers(offers);
  return newOffer;
}

export function updateOffer(offerId, updates) {
  const offers = getOffers();
  const idx = offers.findIndex(o => o.id === offerId);
  if (idx !== -1) {
    offers[idx] = { ...offers[idx], ...updates };
    saveOffers(offers);
  }
}

export function deleteOffer(offerId) {
  const offers = getOffers();
  saveOffers(offers.filter(o => o.id !== offerId));
}

// Apply offer to product price
export function calculateDiscountedPrice(basePrice, offers, productId, collectionId) {
  let finalPrice = basePrice;
  const activeOffers = offers.filter(o => {
    const now = new Date();
    const start = new Date(o.startDate);
    const end = new Date(o.endDate);
    return now >= start && now <= end && (o.appliesTo === 'all' || o.appliesTo === 'product' && o.productId === productId || o.appliesTo === 'collection' && o.collectionId === collectionId);
  });
  
  activeOffers.forEach(offer => {
    if (offer.type === 'percentage') {
      finalPrice = finalPrice * (1 - offer.value / 100);
    } else if (offer.type === 'flat') {
      finalPrice = finalPrice - offer.value;
    }
  });
  
  return Math.max(finalPrice, 0);
}

// Seed initial products from static data if none exist
export function ensureInitialProducts() {
  const existing = getProducts();
  if (existing.length > 0) return; // Already seeded
  
  const initialProducts = [
    { name: 'Custom Jeans', category: 'pants', basePrice: 5999, measurementCharge: 499, embroideryCharge: 299, isActive: true },
    { name: 'Classic T-Shirt', category: 'tshirts', basePrice: 1499, measurementCharge: 0, embroideryCharge: 299, isActive: true },
    { name: 'Denim Jacket', category: 'jackets', basePrice: 7999, measurementCharge: 499, embroideryCharge: 299, isActive: true },
    { name: 'Formal Shirt', category: 'shirts', basePrice: 2499, measurementCharge: 299, embroideryCharge: 299, isActive: true },
  ];
  
  initialProducts.forEach(p => addProduct(p));
}


export default {
  getUsers,
  saveUsers,
  ensureDefaultAdmin,
  getCurrentUser,
  setCurrentUser,
  getOrders,
  saveOrders,
  addOrder,
  getProducts,
  saveProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getCollections,
  saveCollections,
  addCollection,
  updateCollection,
  deleteCollection,
  getOffers,
  saveOffers,
  addOffer,
  updateOffer,
  deleteOffer,
  calculateDiscountedPrice,
};
