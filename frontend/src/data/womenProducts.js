// Mock Product Data for Women's Collection
// Images are referenced from /src/assets/women/ - Replace with actual images later

export const womenCategories = [
  { id: 'jeans', name: 'Jeans', slug: 'jeans' },
  { id: 'dresses', name: 'Dresses', slug: 'dresses' },
  { id: 'skirts', name: 'Skirts', slug: 'skirts' },
  { id: 'tops', name: 'Tops', slug: 'tops' },
];

export const sizes = ['24', '25', '26', '27', '28', '29', '30', '31', '32'];
export const fits = ['Skinny', 'Slim', 'Regular', 'Relaxed', 'Boyfriend'];
export const colors = [
  { id: 'indigo', name: 'Indigo', hex: '#2E3A59' },
  { id: 'dark-wash', name: 'Dark Wash', hex: '#1A2433' },
  { id: 'medium-wash', name: 'Medium Wash', hex: '#4A5568' },
  { id: 'light-wash', name: 'Light Wash', hex: '#718096' },
  { id: 'black', name: 'Black', hex: '#1A1A1A' },
  { id: 'white', name: 'White', hex: '#F5F5F5' },
  { id: 'stone', name: 'Stone Wash', hex: '#5A6A7A' },
  { id: 'vintage', name: 'Vintage Blue', hex: '#3D4F6A' },
];

export const womenProducts = {
  jeans: [
    { id: 'wj001', name: 'High Rise Skinny', category: 'jeans', subcategory: null, price: 225, colors: ['dark-wash', 'black', 'indigo'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'jean-1.jpg', description: 'Figure-flattering high rise skinny' },
    { id: 'wj002', name: 'Vintage Mom Jean', category: 'jeans', subcategory: null, price: 198, colors: ['vintage', 'light-wash', 'stone'], sizes: ['24', '25', '26', '27', '28', '29', '30', '31'], image: 'jean-2.jpg', description: 'Classic 90s mom jean style' },
    { id: 'wj003', name: 'Wide Leg Crop', category: 'jeans', subcategory: null, price: 215, colors: ['medium-wash', 'dark-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'jean-3.jpg', description: 'Cropped wide leg silhouette' },
    { id: 'wj004', name: 'Bootcut Classic', category: 'jeans', subcategory: null, price: 205, colors: ['dark-wash', 'indigo', 'black'], sizes: ['24', '25', '26', '27', '28', '29', '30', '31', '32'], image: 'jean-4.jpg', description: 'Timeless bootcut design' },
    { id: 'wj005', name: 'Straight Leg Raw', category: 'jeans', subcategory: null, price: 275, colors: ['indigo', 'dark-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'jean-5.jpg', description: 'Raw selvedge straight leg' },
    { id: 'wj006', name: 'Boyfriend Relaxed', category: 'jeans', subcategory: null, price: 195, colors: ['vintage', 'light-wash', 'medium-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30', '31'], image: 'jean-6.jpg', description: 'Relaxed boyfriend fit' },
    { id: 'wj007', name: 'Distressed Skinny', category: 'jeans', subcategory: null, price: 235, colors: ['light-wash', 'vintage'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'jean-7.jpg', description: 'Artfully distressed skinny' },
    { id: 'wj008', name: 'Flare 70s Style', category: 'jeans', subcategory: null, price: 245, colors: ['dark-wash', 'indigo', 'vintage'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'jean-8.jpg', description: 'Retro-inspired flare jean' },
    { id: 'wj009', name: 'High Waist Palazzo', category: 'jeans', subcategory: null, price: 265, colors: ['dark-wash', 'black'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'jean-9.jpg', description: 'Dramatic palazzo-style jean' },
    { id: 'wj010', name: 'Cropped Slim', category: 'jeans', subcategory: null, price: 185, colors: ['medium-wash', 'vintage', 'stone'], sizes: ['24', '25', '26', '27', '28', '29', '30', '31'], image: 'jean-10.jpg', description: 'Versatile cropped slim fit' },
  ],
  dresses: [
    { id: 'wd001', name: 'Denim Shirt Dress', category: 'dresses', subcategory: null, price: 285, colors: ['dark-wash', 'medium-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'dress-1.jpg', description: 'Classic denim shirt dress' },
    { id: 'wd002', name: 'Fitted Mini Dress', category: 'dresses', subcategory: null, price: 265, colors: ['black', 'dark-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'dress-2.jpg', description: 'Sleek fitted mini dress' },
    { id: 'wd003', name: 'A-Line Midi', category: 'dresses', subcategory: null, price: 298, colors: ['indigo', 'vintage'], sizes: ['24', '25', '26', '27', '28', '29', '30', '31'], image: 'dress-3.jpg', description: 'Elegant A-line midi dress' },
    { id: 'wd004', name: 'Pinafore Dress', category: 'dresses', subcategory: null, price: 245, colors: ['dark-wash', 'light-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'dress-4.jpg', description: 'Playful pinafore style' },
    { id: 'wd005', name: 'Wrap Denim Dress', category: 'dresses', subcategory: null, price: 275, colors: ['medium-wash', 'dark-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'dress-5.jpg', description: 'Flattering wrap silhouette' },
    { id: 'wd006', name: 'Slip Dress Layer', category: 'dresses', subcategory: null, price: 225, colors: ['indigo', 'black'], sizes: ['24', '25', '26', '27', '28', '29', '30', '31'], image: 'dress-6.jpg', description: 'Minimal slip dress style' },
    { id: 'wd007', name: 'Belted Safari Dress', category: 'dresses', subcategory: null, price: 315, colors: ['dark-wash', 'stone'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'dress-7.jpg', description: 'Safari-inspired belted dress' },
    { id: 'wd008', name: 'Strappy Maxi', category: 'dresses', subcategory: null, price: 345, colors: ['vintage', 'dark-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'dress-8.jpg', description: 'Flowing strappy maxi dress' },
  ],
  skirts: [
    { id: 'wsk001', name: 'Classic A-Line Mini', category: 'skirts', subcategory: null, price: 145, colors: ['dark-wash', 'black', 'medium-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'skirt-1.jpg', description: 'Timeless A-line mini skirt' },
    { id: 'wsk002', name: 'Button Front Midi', category: 'skirts', subcategory: null, price: 175, colors: ['indigo', 'dark-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30', '31'], image: 'skirt-2.jpg', description: 'Button-front midi length' },
    { id: 'wsk003', name: 'Pencil Skirt', category: 'skirts', subcategory: null, price: 165, colors: ['black', 'dark-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'skirt-3.jpg', description: 'Sophisticated pencil skirt' },
    { id: 'wsk004', name: 'Flared Maxi', category: 'skirts', subcategory: null, price: 195, colors: ['vintage', 'light-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'skirt-4.jpg', description: 'Bohemian flared maxi' },
    { id: 'wsk005', name: 'Wrap Mini Skirt', category: 'skirts', subcategory: null, price: 138, colors: ['dark-wash', 'medium-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'skirt-5.jpg', description: 'Chic wrap mini style' },
    { id: 'wsk006', name: 'High Waist Slit', category: 'skirts', subcategory: null, price: 185, colors: ['black', 'indigo'], sizes: ['24', '25', '26', '27', '28', '29', '30', '31'], image: 'skirt-6.jpg', description: 'High waist with thigh slit' },
    { id: 'wsk007', name: 'Paperbag Waist', category: 'skirts', subcategory: null, price: 158, colors: ['vintage', 'stone', 'light-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'skirt-7.jpg', description: 'Trendy paperbag waist' },
    { id: 'wsk008', name: 'Pleated Mini', category: 'skirts', subcategory: null, price: 168, colors: ['dark-wash', 'medium-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'skirt-8.jpg', description: 'Pleated schoolgirl style' },
  ],
  tops: [
    { id: 'wt001', name: 'Denim Button-Up', category: 'tops', subcategory: null, price: 175, colors: ['dark-wash', 'medium-wash', 'light-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'top-1.jpg', description: 'Classic denim button-up blouse' },
    { id: 'wt002', name: 'Cropped Western', category: 'tops', subcategory: null, price: 165, colors: ['vintage', 'stone'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'top-2.jpg', description: 'Western-inspired crop top' },
    { id: 'wt003', name: 'Bustier Top', category: 'tops', subcategory: null, price: 145, colors: ['black', 'dark-wash'], sizes: ['24', '25', '26', '27', '28', '29'], image: 'top-3.jpg', description: 'Structured denim bustier' },
    { id: 'wt004', name: 'Puff Sleeve Blouse', category: 'tops', subcategory: null, price: 185, colors: ['indigo', 'light-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'top-4.jpg', description: 'Romantic puff sleeve style' },
    { id: 'wt005', name: 'Tie Front Top', category: 'tops', subcategory: null, price: 138, colors: ['dark-wash', 'vintage'], sizes: ['24', '25', '26', '27', '28', '29', '30', '31'], image: 'top-5.jpg', description: 'Playful tie-front crop' },
    { id: 'wt006', name: 'Oversized Shirt', category: 'tops', subcategory: null, price: 168, colors: ['medium-wash', 'stone', 'dark-wash'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'top-6.jpg', description: 'Relaxed oversized fit' },
    { id: 'wt007', name: 'Fitted Vest', category: 'tops', subcategory: null, price: 125, colors: ['black', 'indigo'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'top-7.jpg', description: 'Sleek fitted denim vest' },
    { id: 'wt008', name: 'Off Shoulder Top', category: 'tops', subcategory: null, price: 155, colors: ['light-wash', 'vintage'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'top-8.jpg', description: 'Feminine off-shoulder style' },
    { id: 'wt009', name: 'Long Sleeve Fitted', category: 'tops', subcategory: null, price: 148, colors: ['dark-wash', 'black'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'top-9.jpg', description: 'Fitted long sleeve shirt' },
    { id: 'wt010', name: 'Embroidered Blouse', category: 'tops', subcategory: null, price: 198, colors: ['indigo', 'vintage'], sizes: ['24', '25', '26', '27', '28', '29', '30'], image: 'top-10.jpg', description: 'Artisan embroidered top' },
  ],
};

export const fabrics = [
  { id: 'japanese-selvedge', name: 'Japanese Selvedge', price: 150, description: 'Premium 14oz Japanese selvedge denim' },
  { id: 'italian-stretch', name: 'Italian Stretch', price: 120, description: 'Soft Italian cotton with 2% elastane' },
  { id: 'raw-denim', name: 'Raw Denim', price: 100, description: 'Unwashed 12oz raw denim' },
  { id: 'organic-cotton', name: 'Organic Cotton', price: 130, description: 'Certified organic cotton denim' },
  { id: 'lightweight', name: 'Lightweight', price: 110, description: 'Breathable 8oz lightweight denim' },
];

export default womenProducts;
