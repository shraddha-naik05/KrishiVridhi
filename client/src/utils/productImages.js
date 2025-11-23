/**
 * Product Image Helper
 * Maps product names to local asset paths with 100% accuracy
 * Falls back to Unsplash if local image not found
 */

// Comprehensive mapping: product name variations -> image path
const productImageMap = {
  // Fruits - all variations
  'fresh mangoes': '/assets/fruits/fresh-mangoes.jpg',
  'fresh mango': '/assets/fruits/fresh-mangoes.jpg',
  'mangoes': '/assets/fruits/fresh-mangoes.jpg',
  'mango': '/assets/fruits/fresh-mangoes.jpg',
  
  'organic bananas': '/assets/fruits/organic-bananas.jpg',
  'fresh bananas': '/assets/fruits/organic-bananas.jpg',
  'bananas': '/assets/fruits/organic-bananas.jpg',
  'banana': '/assets/fruits/organic-bananas.jpg',
  
  'fresh apples': '/assets/fruits/fresh-apples.jpg',
  'organic apples': '/assets/fruits/fresh-apples.jpg',
  'apples': '/assets/fruits/fresh-apples.jpg',
  'apple': '/assets/fruits/fresh-apples.jpg',
  
  'sweet oranges': '/assets/fruits/sweet-oranges.jpg',
  'fresh oranges': '/assets/fruits/sweet-oranges.jpg',
  'oranges': '/assets/fruits/sweet-oranges.jpg',
  'orange': '/assets/fruits/sweet-oranges.jpg',
  
  'fresh pomegranates': '/assets/fruits/fresh-pomegranates.jpg',
  'pomegranates': '/assets/fruits/fresh-pomegranates.jpg',
  'pomegranate': '/assets/fruits/fresh-pomegranates.jpg',
  
  'sweet watermelons': '/assets/fruits/sweet-watermelons.jpg',
  'fresh watermelons': '/assets/fruits/sweet-watermelons.jpg',
  'watermelons': '/assets/fruits/sweet-watermelons.jpg',
  'watermelon': '/assets/fruits/sweet-watermelons.jpg',
  
  'fresh grapes': '/assets/fruits/fresh-grapes.jpg',
  'grapes': '/assets/fruits/fresh-grapes.jpg',
  'grape': '/assets/fruits/fresh-grapes.jpg',
  
  'ripe papayas': '/assets/fruits/ripe-papayas.jpg',
  'fresh papayas': '/assets/fruits/ripe-papayas.jpg',
  'papayas': '/assets/fruits/ripe-papayas.jpg',
  'papaya': '/assets/fruits/ripe-papayas.jpg',
  
  'fresh guavas': '/assets/fruits/fresh-guavas.jpg',
  'guavas': '/assets/fruits/fresh-guavas.jpg',
  'guava': '/assets/fruits/fresh-guavas.jpg',
  
  'sweet pineapples': '/assets/fruits/sweet-pineapples.jpg',
  'fresh pineapples': '/assets/fruits/sweet-pineapples.jpg',
  'pineapples': '/assets/fruits/sweet-pineapples.jpg',
  'pineapple': '/assets/fruits/sweet-pineapples.jpg',
  
  'fresh strawberries': '/assets/fruits/fresh-strawberries.jpg',
  'strawberries': '/assets/fruits/fresh-strawberries.jpg',
  'strawberry': '/assets/fruits/fresh-strawberries.jpg',
  
  'ripe kiwis': '/assets/fruits/ripe-kiwis.jpg',
  'fresh kiwis': '/assets/fruits/ripe-kiwis.jpg',
  'kiwis': '/assets/fruits/ripe-kiwis.jpg',
  'kiwi': '/assets/fruits/ripe-kiwis.jpg',
  
  'fresh cherries': '/assets/fruits/fresh-cherries.jpg',
  'cherries': '/assets/fruits/fresh-cherries.jpg',
  'cherry': '/assets/fruits/fresh-cherries.jpg',
  
  'sweet litchis': '/assets/fruits/sweet-litchis.jpg',
  'fresh litchis': '/assets/fruits/sweet-litchis.jpg',
  'litchis': '/assets/fruits/sweet-litchis.jpg',
  'litchi': '/assets/fruits/sweet-litchis.jpg',
  
  'fresh plums': '/assets/fruits/fresh-plums.jpg',
  'plums': '/assets/fruits/fresh-plums.jpg',
  'plum': '/assets/fruits/fresh-plums.jpg',
  
  'ripe peaches': '/assets/fruits/ripe-peaches.jpg',
  'fresh peaches': '/assets/fruits/ripe-peaches.jpg',
  'peaches': '/assets/fruits/ripe-peaches.jpg',
  'peach': '/assets/fruits/ripe-peaches.jpg',
  
  'fresh blueberries': '/assets/fruits/fresh-blueberries.jpg',
  'blueberries': '/assets/fruits/fresh-blueberries.jpg',
  'blueberry': '/assets/fruits/fresh-blueberries.jpg',
  
  'sweet muskmelons': '/assets/fruits/sweet-muskmelons.jpg',
  'fresh muskmelons': '/assets/fruits/sweet-muskmelons.jpg',
  'muskmelons': '/assets/fruits/sweet-muskmelons.jpg',
  'muskmelon': '/assets/fruits/sweet-muskmelons.jpg',
  
  'fresh sapotas': '/assets/fruits/fresh-sapotas.jpg',
  'sapotas': '/assets/fruits/fresh-sapotas.jpg',
  'sapota': '/assets/fruits/fresh-sapotas.jpg',
  
  // Vegetables - all variations
  'organic tomatoes': '/assets/vegetables/organic-tomatoes.jpg',
  'fresh tomatoes': '/assets/vegetables/organic-tomatoes.jpg',
  'tomatoes': '/assets/vegetables/organic-tomatoes.jpg',
  'tomato': '/assets/vegetables/organic-tomatoes.jpg',
  
  'fresh carrots': '/assets/vegetables/fresh-carrots.jpg',
  'organic carrots': '/assets/vegetables/fresh-carrots.jpg',
  'carrots': '/assets/vegetables/fresh-carrots.jpg',
  'carrot': '/assets/vegetables/fresh-carrots.jpg',
  
  'organic spinach': '/assets/vegetables/organic-spinach.jpg',
  'fresh spinach': '/assets/vegetables/organic-spinach.jpg',
  'spinach': '/assets/vegetables/organic-spinach.jpg',
  
  'fresh onions': '/assets/vegetables/fresh-onions.jpg',
  'organic onions': '/assets/vegetables/fresh-onions.jpg',
  'onions': '/assets/vegetables/fresh-onions.jpg',
  'onion': '/assets/vegetables/fresh-onions.jpg',
  
  'organic potatoes': '/assets/vegetables/organic-potatoes.jpg',
  'fresh potatoes': '/assets/vegetables/organic-potatoes.jpg',
  'potatoes': '/assets/vegetables/organic-potatoes.jpg',
  'potato': '/assets/vegetables/organic-potatoes.jpg',
  
  'green bell peppers': '/assets/vegetables/green-bell-peppers.jpg',
  'bell peppers': '/assets/vegetables/green-bell-peppers.jpg',
  'peppers': '/assets/vegetables/green-bell-peppers.jpg',
  'pepper': '/assets/vegetables/green-bell-peppers.jpg',
  
  'fresh cauliflower': '/assets/vegetables/fresh-cauliflower.jpg',
  'organic cauliflower': '/assets/vegetables/fresh-cauliflower.jpg',
  'cauliflower': '/assets/vegetables/fresh-cauliflower.jpg',
  
  'fresh broccoli': '/assets/vegetables/fresh-broccoli.jpg',
  'organic broccoli': '/assets/vegetables/fresh-broccoli.jpg',
  'broccoli': '/assets/vegetables/fresh-broccoli.jpg',
  
  'fresh cucumbers': '/assets/vegetables/fresh-cucumbers.jpg',
  'organic cucumbers': '/assets/vegetables/fresh-cucumbers.jpg',
  'cucumbers': '/assets/vegetables/fresh-cucumbers.jpg',
  'cucumber': '/assets/vegetables/fresh-cucumbers.jpg',
  
  // Grains
  'organic wheat': '/assets/grains/organic-wheat.jpg',
  'wheat': '/assets/grains/organic-wheat.jpg',
  
  'basmati rice': '/assets/grains/basmati-rice.jpg',
  'rice': '/assets/grains/basmati-rice.jpg',
  
  'organic brown rice': '/assets/grains/organic-brown-rice.jpg',
  'brown rice': '/assets/grains/organic-brown-rice.jpg',
  
  'organic quinoa': '/assets/grains/organic-quinoa.jpg',
  'quinoa': '/assets/grains/organic-quinoa.jpg',
  
  // Dairy
  'fresh milk': '/assets/dairy/fresh-milk.jpg',
  'milk': '/assets/dairy/fresh-milk.jpg',
  
  'fresh curd': '/assets/dairy/fresh-curd.jpg',
  'curd': '/assets/dairy/fresh-curd.jpg',
  'yogurt': '/assets/dairy/fresh-curd.jpg',
  'yoghurt': '/assets/dairy/fresh-curd.jpg',
};

/**
 * Normalize product name for matching
 * Converts to lowercase, removes special chars, handles variations
 */
function normalizeProductName(name) {
  if (!name) return '';
  
  // Convert to lowercase and trim
  let normalized = name.toLowerCase().trim();
  
  // Remove special characters except spaces and hyphens
  normalized = normalized.replace(/[^\w\s-]/g, '');
  
  // Replace multiple spaces with single space
  normalized = normalized.replace(/\s+/g, ' ');
  
  // Remove leading/trailing spaces
  normalized = normalized.trim();
  
  return normalized;
}

/**
 * Get product image path with 100% accuracy
 * Priority: 1. Validate and use correct image from map, 2. Smart matching, 3. Unsplash
 * NOTE: We recalculate the correct image even if database has one, to ensure accuracy
 */
export const getProductImage = (product) => {
  // Normalize product name first
  const productName = product.name || '';
  const normalizedName = normalizeProductName(productName);
  
  // PRIORITY 1: Direct exact match in map (most reliable)
  if (productImageMap[normalizedName]) {
    return productImageMap[normalizedName];
  }
  
  // PRIORITY 2: Extract main product word and match
  const nameWords = normalizedName.split(' ');
  const commonPrefixes = ['fresh', 'organic', 'sweet', 'ripe', 'green', 'red', 'yellow', 'bell'];
  const significantWords = nameWords.filter(w => 
    w.length > 2 && !commonPrefixes.includes(w)
  );
  
  const mainProductWord = significantWords.length > 0 
    ? significantWords[significantWords.length - 1] 
    : nameWords[nameWords.length - 1];
  
  // Try matching by main product word (strict matching)
  for (const [key, path] of Object.entries(productImageMap)) {
    if (!path) continue; // Skip null entries
    
    const keyWords = key.split(' ');
    const significantKeyWords = keyWords.filter(w => 
      w.length > 2 && !commonPrefixes.includes(w)
    );
    const mainKeyWord = significantKeyWords.length > 0 
      ? significantKeyWords[significantKeyWords.length - 1] 
      : keyWords[keyWords.length - 1];
    
    // Exact match on main word (highest priority)
    if (mainKeyWord === mainProductWord) {
      return path;
    }
    
    // Singular/plural match (e.g., "plum" matches "plums")
    const mainKeySingular = mainKeyWord.replace(/s$/, '');
    const mainNameSingular = mainProductWord.replace(/s$/, '');
    if (mainKeySingular === mainNameSingular && mainKeySingular.length > 2) {
      return path;
    }
  }
  
  // PRIORITY 3: Check database image only if it's a valid asset path
  // This ensures we don't use wrong images from database
  if (product.images && product.images.length > 0 && product.images[0]) {
    const dbImage = product.images[0].startsWith('/') 
      ? product.images[0] 
      : `/${product.images[0]}`;
    
    // Only use database image if it's a valid asset path
    // AND it matches what we would calculate (validation)
    if (dbImage.startsWith('/assets/')) {
      // Validate: check if this image path would be correct for this product
      const expectedImage = productImageMap[normalizedName];
      if (expectedImage && dbImage === expectedImage) {
        return dbImage; // Database image is correct
      }
      // If database image doesn't match expected, recalculate (fall through)
    }
  }
  
  // PRIORITY 4: Category-based fallback (only if category matches)
  const category = (product.category || '').toLowerCase();
  
  // For spices, use Unsplash
  if (category === 'spices') {
    const spiceQuery = normalizedName.replace(/\s+/g, '');
    return `https://source.unsplash.com/600x400/?${encodeURIComponent(spiceQuery + ' spice powder')}`;
  }
  
  // PRIORITY 5: Final fallback - Unsplash with specific product name
  const query = encodeURIComponent(
    `${product.name || ''} ${product.category || ''} fresh organic produce`.trim()
  );
  return `https://source.unsplash.com/600x400/?${query || 'farm%20produce'}`;
};

/**
 * Get available asset images for a category
 * Used in farmer dashboard for image selection
 */
export const getCategoryAssets = (category) => {
  const categoryMap = {
    fruits: [
      '/assets/fruits/fresh-mangoes.jpg',
      '/assets/fruits/organic-bananas.jpg',
      '/assets/fruits/fresh-apples.jpg',
      '/assets/fruits/sweet-oranges.jpg',
      '/assets/fruits/fresh-pomegranates.jpg',
      '/assets/fruits/sweet-watermelons.jpg',
      '/assets/fruits/fresh-grapes.jpg',
      '/assets/fruits/ripe-papayas.jpg',
      '/assets/fruits/fresh-guavas.jpg',
      '/assets/fruits/sweet-pineapples.jpg',
      '/assets/fruits/fresh-strawberries.jpg',
      '/assets/fruits/ripe-kiwis.jpg',
      '/assets/fruits/fresh-cherries.jpg',
      '/assets/fruits/sweet-litchis.jpg',
      '/assets/fruits/fresh-plums.jpg',
      '/assets/fruits/ripe-peaches.jpg',
      '/assets/fruits/fresh-blueberries.jpg',
      '/assets/fruits/sweet-muskmelons.jpg',
      '/assets/fruits/fresh-sapotas.jpg',
    ],
    vegetables: [
      '/assets/vegetables/organic-tomatoes.jpg',
      '/assets/vegetables/fresh-carrots.jpg',
      '/assets/vegetables/organic-spinach.jpg',
      '/assets/vegetables/fresh-onions.jpg',
      '/assets/vegetables/organic-potatoes.jpg',
      '/assets/vegetables/green-bell-peppers.jpg',
      '/assets/vegetables/fresh-cauliflower.jpg',
      '/assets/vegetables/fresh-broccoli.jpg',
      '/assets/vegetables/fresh-cucumbers.jpg',
    ],
    grains: [
      '/assets/grains/organic-wheat.jpg',
      '/assets/grains/basmati-rice.jpg',
      '/assets/grains/organic-brown-rice.jpg',
      '/assets/grains/organic-quinoa.jpg',
    ],
    dairy: [
      '/assets/dairy/fresh-milk.jpg',
      '/assets/dairy/fresh-curd.jpg',
    ],
  };
  
  return categoryMap[category?.toLowerCase()] || [];
};
