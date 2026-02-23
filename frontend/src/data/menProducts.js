// Mock Product Data for Men's Collection
// Images are referenced from /src/assets/men/ - Replace with actual images later

export const menCategories = [
  { id: 'shirts', name: 'Shirts', slug: 'shirts' },
  { id: 'tshirts', name: 'T-Shirts', slug: 't-shirts' },
  { id: 'pants', name: 'Pants', slug: 'pants' },
  { id: 'jackets', name: 'Jackets', slug: 'jackets' },
  { id: 'shorts', name: 'Shorts', slug: 'shorts' },
];

export const pantsSubcategories = [
  { id: 'cargo', name: 'Cargo', slug: 'cargo' },
  { id: 'baggy', name: 'Baggy', slug: 'baggy' },
  { id: 'slim', name: 'Slim', slug: 'slim' },
  { id: 'classic', name: 'Classic', slug: 'classic' },
  { id: 'wide', name: 'Wide', slug: 'wide' },
];

export const sizes = ['28', '30', '32', '34', '36', '38', '40', '42'];
export const fits = ['Slim', 'Regular', 'Relaxed', 'Loose'];
export const colors = [
  { id: 'indigo', name: 'Indigo', hex: '#2E3A59' },
  { id: 'dark-wash', name: 'Dark Wash', hex: '#1A2433' },
  { id: 'medium-wash', name: 'Medium Wash', hex: '#4A5568' },
  { id: 'light-wash', name: 'Light Wash', hex: '#718096' },
  { id: 'black', name: 'Black', hex: '#1A1A1A' },
  { id: 'raw', name: 'Raw Denim', hex: '#2D3748' },
  { id: 'stone', name: 'Stone Wash', hex: '#5A6A7A' },
  { id: 'vintage', name: 'Vintage Blue', hex: '#3D4F6A' },
];

export const menProducts = {
  shirts: [
    { id: 'ms001', name: 'Oxford Classic', category: 'shirts', subcategory: null, price: 189, colors: ['indigo', 'dark-wash'], sizes: ['30', '32', '34', '36', '38'], image: 'shirt-1.jpg', description: 'Premium denim oxford shirt with signature stitching' },
    { id: 'ms002', name: 'Western Chambray', category: 'shirts', subcategory: null, price: 215, colors: ['medium-wash', 'light-wash'], sizes: ['30', '32', '34', '36', '38', '40'], image: 'shirt-2.jpg', description: 'Western-inspired chambray with pearl snaps' },
    { id: 'ms003', name: 'Utility Work Shirt', category: 'shirts', subcategory: null, price: 198, colors: ['dark-wash', 'black'], sizes: ['30', '32', '34', '36', '38'], image: 'shirt-3.jpg', description: 'Heavy-duty work shirt with reinforced stitching' },
    { id: 'ms004', name: 'Selvedge Button-Down', category: 'shirts', subcategory: null, price: 275, colors: ['indigo', 'raw'], sizes: ['30', '32', '34', '36'], image: 'shirt-4.jpg', description: 'Japanese selvedge denim button-down' },
    { id: 'ms005', name: 'Vintage Trucker Shirt', category: 'shirts', subcategory: null, price: 225, colors: ['vintage', 'stone'], sizes: ['30', '32', '34', '36', '38'], image: 'shirt-5.jpg', description: 'Vintage-inspired trucker shirt with distressed details' },
    { id: 'ms006', name: 'Slim Fit Denim Shirt', category: 'shirts', subcategory: null, price: 175, colors: ['dark-wash', 'medium-wash'], sizes: ['30', '32', '34', '36', '38', '40'], image: 'shirt-6.jpg', description: 'Modern slim fit denim shirt' },
    { id: 'ms007', name: 'Heavyweight Ranch Shirt', category: 'shirts', subcategory: null, price: 245, colors: ['indigo', 'black'], sizes: ['32', '34', '36', '38', '40'], image: 'shirt-7.jpg', description: '14oz heavyweight ranch-style shirt' },
    { id: 'ms008', name: 'Patch Pocket Work Shirt', category: 'shirts', subcategory: null, price: 195, colors: ['dark-wash', 'raw'], sizes: ['30', '32', '34', '36', '38'], image: 'shirt-8.jpg', description: 'Classic work shirt with patch pockets' },
  ],
  'tshirts': [
    { id: 'mt001', name: 'Signature Logo Tee', category: 'tshirts', subcategory: null, price: 85, colors: ['black', 'indigo'], sizes: ['30', '32', '34', '36', '38', '40'], image: 'tshirt-1.jpg', description: 'Premium cotton tee with embroidered logo' },
    { id: 'mt002', name: 'Heavyweight Pocket Tee', category: 'tshirts', subcategory: null, price: 95, colors: ['dark-wash', 'vintage'], sizes: ['30', '32', '34', '36', '38'], image: 'tshirt-2.jpg', description: 'Heavyweight cotton with chest pocket' },
    { id: 'mt003', name: 'Distressed Vintage Tee', category: 'tshirts', subcategory: null, price: 78, colors: ['stone', 'light-wash'], sizes: ['30', '32', '34', '36', '38', '40'], image: 'tshirt-3.jpg', description: 'Pre-washed vintage style tee' },
    { id: 'mt004', name: 'Raw Edge Tee', category: 'tshirts', subcategory: null, price: 88, colors: ['black', 'raw'], sizes: ['30', '32', '34', '36', '38'], image: 'tshirt-4.jpg', description: 'Minimal design with raw cut edges' },
    { id: 'mt005', name: 'Long Sleeve Heritage Tee', category: 'tshirts', subcategory: null, price: 105, colors: ['indigo', 'dark-wash'], sizes: ['30', '32', '34', '36', '38'], image: 'tshirt-5.jpg', description: 'Long sleeve heritage style tee' },
    { id: 'mt006', name: 'Slim Fit Essential Tee', category: 'tshirts', subcategory: null, price: 75, colors: ['black', 'medium-wash', 'vintage'], sizes: ['30', '32', '34', '36', '38', '40', '42'], image: 'tshirt-6.jpg', description: 'Essential slim fit tee in premium cotton' },
    { id: 'mt007', name: 'Henley Neck Tee', category: 'tshirts', subcategory: null, price: 92, colors: ['dark-wash', 'stone'], sizes: ['30', '32', '34', '36', '38'], image: 'tshirt-7.jpg', description: 'Classic henley neckline tee' },
    { id: 'mt008', name: 'Graphic Print Tee', category: 'tshirts', subcategory: null, price: 98, colors: ['black', 'indigo'], sizes: ['30', '32', '34', '36', '38', '40'], image: 'tshirt-8.jpg', description: 'Limited edition graphic print tee' },
  ],
  pants: {
    cargo: [
      { id: 'mpc001', name: 'Military Cargo', category: 'pants', subcategory: 'cargo', price: 285, colors: ['dark-wash', 'black'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'cargo-1.jpg', description: 'Military-inspired cargo with multiple pockets' },
      { id: 'mpc002', name: 'Urban Tactical', category: 'pants', subcategory: 'cargo', price: 298, colors: ['indigo', 'raw'], sizes: ['28', '30', '32', '34', '36'], image: 'cargo-2.jpg', description: 'Urban tactical cargo with tapered leg' },
      { id: 'mpc003', name: 'Classic 6-Pocket', category: 'pants', subcategory: 'cargo', price: 265, colors: ['dark-wash', 'stone'], sizes: ['30', '32', '34', '36', '38', '40'], image: 'cargo-3.jpg', description: 'Classic 6-pocket cargo design' },
      { id: 'mpc004', name: 'Slim Cargo Jogger', category: 'pants', subcategory: 'cargo', price: 245, colors: ['black', 'vintage'], sizes: ['28', '30', '32', '34', '36'], image: 'cargo-4.jpg', description: 'Slim fit cargo with jogger cuff' },
      { id: 'mpc005', name: 'Heavyweight Workwear Cargo', category: 'pants', subcategory: 'cargo', price: 315, colors: ['raw', 'indigo'], sizes: ['30', '32', '34', '36', '38'], image: 'cargo-5.jpg', description: '14oz heavyweight workwear cargo' },
      { id: 'mpc006', name: 'Ripstop Cargo', category: 'pants', subcategory: 'cargo', price: 275, colors: ['dark-wash', 'black'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'cargo-6.jpg', description: 'Durable ripstop fabric cargo' },
      { id: 'mpc007', name: 'Vintage Washed Cargo', category: 'pants', subcategory: 'cargo', price: 258, colors: ['vintage', 'medium-wash'], sizes: ['30', '32', '34', '36', '38'], image: 'cargo-7.jpg', description: 'Vintage washed cargo with worn-in feel' },
      { id: 'mpc008', name: 'Premium Selvedge Cargo', category: 'pants', subcategory: 'cargo', price: 385, colors: ['indigo', 'raw'], sizes: ['30', '32', '34', '36'], image: 'cargo-8.jpg', description: 'Japanese selvedge cargo pants' },
    ],
    baggy: [
      { id: 'mpb001', name: 'Wide Leg Baggy', category: 'pants', subcategory: 'baggy', price: 245, colors: ['dark-wash', 'vintage'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'baggy-1.jpg', description: 'Relaxed wide leg baggy jeans' },
      { id: 'mpb002', name: '90s Baggy Fit', category: 'pants', subcategory: 'baggy', price: 265, colors: ['light-wash', 'stone'], sizes: ['28', '30', '32', '34', '36'], image: 'baggy-2.jpg', description: '90s inspired baggy fit' },
      { id: 'mpb003', name: 'Carpenter Baggy', category: 'pants', subcategory: 'baggy', price: 275, colors: ['indigo', 'raw'], sizes: ['30', '32', '34', '36', '38'], image: 'baggy-3.jpg', description: 'Carpenter style baggy jeans' },
      { id: 'mpb004', name: 'Skater Baggy', category: 'pants', subcategory: 'baggy', price: 235, colors: ['dark-wash', 'black'], sizes: ['28', '30', '32', '34', '36'], image: 'baggy-4.jpg', description: 'Skater-inspired baggy jeans' },
      { id: 'mpb005', name: 'Distressed Baggy', category: 'pants', subcategory: 'baggy', price: 255, colors: ['vintage', 'medium-wash'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'baggy-5.jpg', description: 'Distressed baggy jeans' },
      { id: 'mpb006', name: 'Heavyweight Baggy', category: 'pants', subcategory: 'baggy', price: 295, colors: ['raw', 'indigo'], sizes: ['30', '32', '34', '36'], image: 'baggy-6.jpg', description: '14oz heavyweight baggy jeans' },
      { id: 'mpb007', name: 'Pleated Baggy', category: 'pants', subcategory: 'baggy', price: 285, colors: ['dark-wash', 'stone'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'baggy-7.jpg', description: 'Pleated front baggy jeans' },
      { id: 'mpb008', name: 'Canvas Baggy', category: 'pants', subcategory: 'baggy', price: 248, colors: ['black', 'vintage'], sizes: ['28', '30', '32', '34', '36'], image: 'baggy-8.jpg', description: 'Heavy canvas baggy pants' },
    ],
    slim: [
      { id: 'mps001', name: 'Signature Slim', category: 'pants', subcategory: 'slim', price: 225, colors: ['dark-wash', 'indigo', 'black'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'slim-1.jpg', description: 'Our signature slim fit jean' },
      { id: 'mps002', name: 'Selvedge Slim', category: 'pants', subcategory: 'slim', price: 325, colors: ['raw', 'indigo'], sizes: ['28', '30', '32', '34', '36'], image: 'slim-2.jpg', description: 'Japanese selvedge slim fit' },
      { id: 'mps003', name: 'Stretch Slim', category: 'pants', subcategory: 'slim', price: 195, colors: ['dark-wash', 'medium-wash', 'black'], sizes: ['28', '30', '32', '34', '36', '38', '40'], image: 'slim-3.jpg', description: 'Comfort stretch slim fit' },
      { id: 'mps004', name: 'Tapered Slim', category: 'pants', subcategory: 'slim', price: 235, colors: ['vintage', 'stone'], sizes: ['28', '30', '32', '34', '36'], image: 'slim-4.jpg', description: 'Tapered leg slim fit' },
      { id: 'mps005', name: 'Raw Slim', category: 'pants', subcategory: 'slim', price: 285, colors: ['raw', 'indigo'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'slim-5.jpg', description: 'Unwashed raw slim fit' },
      { id: 'mps006', name: 'Distressed Slim', category: 'pants', subcategory: 'slim', price: 245, colors: ['light-wash', 'vintage'], sizes: ['28', '30', '32', '34', '36'], image: 'slim-6.jpg', description: 'Distressed slim fit jean' },
      { id: 'mps007', name: 'Black Slim', category: 'pants', subcategory: 'slim', price: 215, colors: ['black'], sizes: ['28', '30', '32', '34', '36', '38', '40'], image: 'slim-7.jpg', description: 'Essential black slim fit' },
      { id: 'mps008', name: 'Coated Slim', category: 'pants', subcategory: 'slim', price: 265, colors: ['black', 'dark-wash'], sizes: ['28', '30', '32', '34', '36'], image: 'slim-8.jpg', description: 'Wax-coated slim fit jean' },
    ],
    classic: [
      { id: 'mpcl001', name: 'Classic Straight', category: 'pants', subcategory: 'classic', price: 215, colors: ['dark-wash', 'medium-wash', 'indigo'], sizes: ['28', '30', '32', '34', '36', '38', '40'], image: 'classic-1.jpg', description: 'Timeless straight leg classic' },
      { id: 'mpcl002', name: '5-Pocket Classic', category: 'pants', subcategory: 'classic', price: 198, colors: ['dark-wash', 'vintage'], sizes: ['30', '32', '34', '36', '38', '40'], image: 'classic-2.jpg', description: 'Traditional 5-pocket design' },
      { id: 'mpcl003', name: 'Heavyweight Classic', category: 'pants', subcategory: 'classic', price: 275, colors: ['raw', 'indigo'], sizes: ['30', '32', '34', '36', '38'], image: 'classic-3.jpg', description: '14oz heavyweight classic' },
      { id: 'mpcl004', name: 'Relaxed Classic', category: 'pants', subcategory: 'classic', price: 205, colors: ['medium-wash', 'stone'], sizes: ['28', '30', '32', '34', '36', '38', '40'], image: 'classic-4.jpg', description: 'Relaxed fit classic jean' },
      { id: 'mpcl005', name: 'Button Fly Classic', category: 'pants', subcategory: 'classic', price: 225, colors: ['indigo', 'dark-wash'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'classic-5.jpg', description: 'Traditional button fly classic' },
      { id: 'mpcl006', name: 'Selvedge Classic', category: 'pants', subcategory: 'classic', price: 345, colors: ['raw', 'indigo'], sizes: ['30', '32', '34', '36'], image: 'classic-6.jpg', description: 'Premium selvedge classic' },
      { id: 'mpcl007', name: 'Vintage Classic', category: 'pants', subcategory: 'classic', price: 235, colors: ['vintage', 'light-wash'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'classic-7.jpg', description: 'Vintage-washed classic jean' },
      { id: 'mpcl008', name: 'Essential Classic', category: 'pants', subcategory: 'classic', price: 185, colors: ['dark-wash', 'black', 'medium-wash'], sizes: ['28', '30', '32', '34', '36', '38', '40', '42'], image: 'classic-8.jpg', description: 'Everyday essential classic' },
    ],
    wide: [
      { id: 'mpw001', name: 'Wide Leg Trouser', category: 'pants', subcategory: 'wide', price: 265, colors: ['dark-wash', 'indigo'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'wide-1.jpg', description: 'Elegant wide leg trouser' },
      { id: 'mpw002', name: 'Palazzo Wide', category: 'pants', subcategory: 'wide', price: 285, colors: ['black', 'vintage'], sizes: ['28', '30', '32', '34', '36'], image: 'wide-2.jpg', description: 'Palazzo-inspired wide leg' },
      { id: 'mpw003', name: 'Japanese Wide', category: 'pants', subcategory: 'wide', price: 325, colors: ['raw', 'indigo'], sizes: ['30', '32', '34', '36'], image: 'wide-3.jpg', description: 'Japanese-style wide leg' },
      { id: 'mpw004', name: 'Cropped Wide', category: 'pants', subcategory: 'wide', price: 245, colors: ['medium-wash', 'stone'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'wide-4.jpg', description: 'Cropped wide leg jean' },
      { id: 'mpw005', name: 'High Waist Wide', category: 'pants', subcategory: 'wide', price: 275, colors: ['dark-wash', 'vintage'], sizes: ['28', '30', '32', '34', '36'], image: 'wide-5.jpg', description: 'High waisted wide leg' },
      { id: 'mpw006', name: 'Pleated Wide', category: 'pants', subcategory: 'wide', price: 295, colors: ['indigo', 'black'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'wide-6.jpg', description: 'Pleated front wide leg' },
      { id: 'mpw007', name: 'Sailor Wide', category: 'pants', subcategory: 'wide', price: 258, colors: ['dark-wash', 'raw'], sizes: ['28', '30', '32', '34', '36'], image: 'wide-7.jpg', description: 'Sailor-inspired wide leg' },
      { id: 'mpw008', name: 'Flare Wide', category: 'pants', subcategory: 'wide', price: 248, colors: ['vintage', 'light-wash'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'wide-8.jpg', description: 'Retro flare wide leg' },
    ],
  },
  jackets: [
    { id: 'mj001', name: 'Classic Trucker', category: 'jackets', subcategory: null, price: 325, colors: ['dark-wash', 'indigo', 'black'], sizes: ['30', '32', '34', '36', '38', '40'], image: 'jacket-1.jpg', description: 'Iconic trucker jacket design' },
    { id: 'mj002', name: 'Sherpa Lined', category: 'jackets', subcategory: null, price: 385, colors: ['dark-wash', 'vintage'], sizes: ['30', '32', '34', '36', '38'], image: 'jacket-2.jpg', description: 'Warm sherpa-lined trucker' },
    { id: 'mj003', name: 'Raw Selvedge Jacket', category: 'jackets', subcategory: null, price: 445, colors: ['raw', 'indigo'], sizes: ['32', '34', '36', '38'], image: 'jacket-3.jpg', description: 'Premium raw selvedge jacket' },
    { id: 'mj004', name: 'Oversized Trucker', category: 'jackets', subcategory: null, price: 345, colors: ['vintage', 'stone'], sizes: ['30', '32', '34', '36', '38', '40'], image: 'jacket-4.jpg', description: 'Modern oversized fit trucker' },
    { id: 'mj005', name: 'Workwear Chore Coat', category: 'jackets', subcategory: null, price: 365, colors: ['dark-wash', 'black'], sizes: ['30', '32', '34', '36', '38'], image: 'jacket-5.jpg', description: 'Classic chore coat design' },
    { id: 'mj006', name: 'Biker Denim Jacket', category: 'jackets', subcategory: null, price: 398, colors: ['black', 'dark-wash'], sizes: ['30', '32', '34', '36', '38'], image: 'jacket-6.jpg', description: 'Moto-inspired denim jacket' },
    { id: 'mj007', name: 'Quilted Liner Jacket', category: 'jackets', subcategory: null, price: 425, colors: ['indigo', 'vintage'], sizes: ['32', '34', '36', '38', '40'], image: 'jacket-7.jpg', description: 'Quilted liner for warmth' },
    { id: 'mj008', name: 'Cropped Trucker', category: 'jackets', subcategory: null, price: 295, colors: ['dark-wash', 'medium-wash'], sizes: ['30', '32', '34', '36', '38'], image: 'jacket-8.jpg', description: 'Contemporary cropped trucker' },
  ],
  shorts: [
    { id: 'msh001', name: 'Classic 7" Short', category: 'shorts', subcategory: null, price: 125, colors: ['dark-wash', 'medium-wash', 'light-wash'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'short-1.jpg', description: 'Classic 7-inch inseam short' },
    { id: 'msh002', name: 'Relaxed Bermuda', category: 'shorts', subcategory: null, price: 135, colors: ['vintage', 'stone'], sizes: ['28', '30', '32', '34', '36', '38', '40'], image: 'short-2.jpg', description: 'Relaxed bermuda length' },
    { id: 'msh003', name: 'Distressed Cut-Off', category: 'shorts', subcategory: null, price: 115, colors: ['light-wash', 'vintage'], sizes: ['28', '30', '32', '34', '36'], image: 'short-3.jpg', description: 'Distressed cut-off shorts' },
    { id: 'msh004', name: 'Slim 5" Short', category: 'shorts', subcategory: null, price: 118, colors: ['dark-wash', 'black'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'short-4.jpg', description: 'Slim fit 5-inch inseam' },
    { id: 'msh005', name: 'Cargo Short', category: 'shorts', subcategory: null, price: 145, colors: ['dark-wash', 'stone', 'black'], sizes: ['28', '30', '32', '34', '36', '38', '40'], image: 'short-5.jpg', description: 'Utility cargo shorts' },
    { id: 'msh006', name: 'Selvedge Short', category: 'shorts', subcategory: null, price: 165, colors: ['raw', 'indigo'], sizes: ['28', '30', '32', '34', '36'], image: 'short-6.jpg', description: 'Premium selvedge shorts' },
    { id: 'msh007', name: 'Carpenter Short', category: 'shorts', subcategory: null, price: 138, colors: ['medium-wash', 'vintage'], sizes: ['28', '30', '32', '34', '36', '38'], image: 'short-7.jpg', description: 'Workwear carpenter shorts' },
    { id: 'msh008', name: 'Athletic Short', category: 'shorts', subcategory: null, price: 128, colors: ['dark-wash', 'black'], sizes: ['28', '30', '32', '34', '36', '38', '40'], image: 'short-8.jpg', description: 'Athletic fit with stretch' },
  ],
};

export const fabrics = [
  { id: 'japanese-selvedge', name: 'Japanese Selvedge', price: 150, description: 'Premium 14oz Japanese selvedge denim' },
  { id: 'italian-stretch', name: 'Italian Stretch', price: 120, description: 'Soft Italian cotton with 2% elastane' },
  { id: 'raw-denim', name: 'Raw Denim', price: 100, description: 'Unwashed 12oz raw denim' },
  { id: 'organic-cotton', name: 'Organic Cotton', price: 130, description: 'Certified organic cotton denim' },
  { id: 'heavyweight', name: 'Heavyweight', price: 140, description: 'Ultra-durable 16oz heavyweight denim' },
];

export default menProducts;
