/**
 * Business Rules Configuration
 * Centralized pricing, shipping, and policy rules
 * Per requirements.txt
 */

export const BUSINESS_RULES = {
  // Pricing Rules
  pricing: {
    gst_rate: 0.18, // 18% GST
    gst_inclusive: true, // Prices are inclusive of GST
    currency: 'INR',
    product_price_ranges: {
      ready_made_min: 1499,
      ready_made_max: 3999,
      custom_stitched_min: 2999,
      custom_stitched_max: 6999,
    },
    custom_charges: {
      embroidery_min: 500,
      embroidery_max: 1500,
      premium_fabric_upgrade: 1000,
      special_stitch_detailing: 500,
    },
  },

  // Shipping Rules
  shipping: {
    standard_cost: 99, // ₹99 flat shipping
    express_cost: 299, // ₹299 for express delivery
    free_shipping_threshold: 2500, // Free shipping above ₹2,500
    cod_additional_charge: 100, // ₹100 for Cash on Delivery
    processing_time_ready_made: '3-5 business days',
    processing_time_custom: '5-7 working days',
    stitching_time_custom: '5-7 working days',
  },

  // Return & Refund Rules
  returns: {
    ready_made_return_window_days: 7,
    ready_made_return_conditions: 'Unused with original tags',
    custom_return_eligible: false,
    custom_alteration_eligible: true,
    alteration_free_count: 1,
    alteration_request_window_days: 7,
    alteration_processing_time: '5-7 working days',
    refund_processing_time_days: '5-7 business days',
  },

  // Cancellation Rules
  cancellation: {
    standard_cancellation_window_hours: 24,
    custom_cancellation_eligible_after_production_start: false,
  },

  // Custom Design Restrictions
  custom_design: {
    restricted_content: [
      'Copyrighted brand logos',
      'Trademarked graphics',
      'Offensive content',
      'Hate speech',
      'Religiously sensitive material',
      'Illegal imagery',
    ],
    embroidery_allowed_areas: [
      'back pockets',
      'sleeves',
      'collars',
      'waistbands',
    ],
    embroidery_requires_confirmation: true,
    measurement_accuracy_responsibility: 'customer',
  },

  // Fabric Options
  fabrics: {
    types: [
      '100% Cotton Denim',
      'Stretch Denim (Cotton + Elastane)',
      'Premium Selvedge Denim',
      'Organic Cotton Denim',
    ],
    wash_types: [
      'Raw Denim',
      'Stone Wash',
      'Acid Wash',
      'Vintage Fade',
      'Washed Black',
      'Washed Grey',
      'Distressed Finish',
    ],
    colors: [
      'Indigo Blue',
      'Light Blue',
      'Dark Blue',
      'Black',
      'Grey',
      'White',
    ],
  },

  // Product Categories
  categories: {
    men: ['Jeans', 'Cargo Pants', 'Shorts', 'Shirts', 'T-Shirts', 'Jackets'],
    women: [
      'Jeans',
      'Mom Fit',
      'Wide Leg',
      'Skirts',
      'Shorts',
      'Shirts',
      'T-Shirts',
      'Jackets',
      'Dresses',
    ],
  },

  // Measurement Rules
  measurements: {
    required_for_custom: true,
    customer_responsible_for_accuracy: true,
    not_responsible_for_fitting_issues_due_to_incorrect_measurements: true,
  },

  // Tax & Legal
  tax: {
    gst_number: '29IAKPD4782C1ZH',
    gst_inclusive_prices: true,
  },

  // Courier Partners
  couriers: ['Delhivery', 'Blue Dart'],

  // Payment Methods
  payment_methods: [
    { id: 'upi', name: 'UPI', cost_addition: 0 },
    { id: 'credit_card', name: 'Credit Card', cost_addition: 0 },
    { id: 'debit_card', name: 'Debit Card', cost_addition: 0 },
    { id: 'netbanking', name: 'Net Banking', cost_addition: 0 },
    { id: 'cod', name: 'Cash on Delivery', cost_addition: 100 },
  ],
};

/**
 * Calculate final price with all charges
 */
export const calculateFinalPrice = ({
  basePrice = 0,
  embroideryCharge = 0,
  fabricUpgradeCharge = 0,
  stitchDetailingCharge = 0,
  quantity = 1,
  includeGST = true,
}) => {
  const subtotal =
    (basePrice +
      embroideryCharge +
      fabricUpgradeCharge +
      stitchDetailingCharge) *
    quantity;

  const gst = includeGST ? subtotal * BUSINESS_RULES.pricing.gst_rate : 0;

  return {
    subtotal,
    gst,
    total: subtotal + gst,
  };
};

/**
 * Calculate shipping based on order amount and type
 */
export const calculateShippingCost = (orderAmount, shippingType = 'standard') => {
  // Free shipping above threshold
  if (orderAmount >= BUSINESS_RULES.shipping.free_shipping_threshold && orderAmount > 0) {
    return 0;
  }

  // Return appropriate shipping cost
  return shippingType === 'express'
    ? BUSINESS_RULES.shipping.express_cost
    : BUSINESS_RULES.shipping.standard_cost;
};

/**
 * Calculate order total with all charges
 */
export const calculateOrderTotal = ({
  subtotal = 0,
  gst = 0,
  shipping = 0,
  paymentMethod = 'upi',
}) => {
  let total = subtotal + gst + shipping;

  // Add COD charge if applicable
  if (paymentMethod === 'cod') {
    total += BUSINESS_RULES.shipping.cod_additional_charge;
  }

  return total;
};

/**
 * Check if item is eligible for return
 */
export const isItemEligibleForReturn = (item) => {
  if (item.isCustomBuild) {
    return false; // Custom items are not eligible
  }

  return true; // Ready-made items are eligible (within 7 days)
};

/**
 * Check if item is eligible for free alteration
 */
export const isItemEligibleForFreeAlteration = (item) => {
  if (!item.isCustomBuild) {
    return false; // Only custom items eligible
  }

  return true; // One-time free alteration available
};

/**
 * Check if order is eligible for free shipping
 */
export const isEligibleForFreeShipping = (orderAmount) => {
  return orderAmount >= BUSINESS_RULES.shipping.free_shipping_threshold;
};

/**
 * Validate custom design for restricted content
 * (This should be enhanced with more robust validation)
 */
export const validateCustomDesign = (designText) => {
  const restrictedKeywords = [
    'logo',
    'trademark',
    'offensive',
    'hate',
    'illegal',
  ];

  const lowerText = designText.toLowerCase();

  for (const keyword of restrictedKeywords) {
    if (lowerText.includes(keyword)) {
      return {
        valid: false,
        reason: `Design contains potentially restricted content: "${keyword}"`,
      };
    }
  }

  return { valid: true };
};

export default BUSINESS_RULES;
