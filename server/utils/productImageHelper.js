// server/utils/productImageHelper.js
// Helper function to generate product image paths based on name and category

function getProductImagePath(name, category) {
  const nameLower = (name || '').toString().trim().toLowerCase();
  const normalizedName = nameLower.replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim();
  
  // Comprehensive mapping matching client-side EXACTLY
  const imageMap = {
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
  
  // Direct exact match first
  if (imageMap[normalizedName]) {
    return imageMap[normalizedName];
  }
  
  // Extract main product word
  const nameWords = normalizedName.split(' ');
  const commonPrefixes = ['fresh', 'organic', 'sweet', 'ripe', 'green', 'red', 'yellow', 'bell'];
  const significantWords = nameWords.filter(w => w.length > 2 && !commonPrefixes.includes(w));
  const mainProductWord = significantWords.length > 0 
    ? significantWords[significantWords.length - 1] 
    : nameWords[nameWords.length - 1];
  
  // Match by main product word
  for (const [key, path] of Object.entries(imageMap)) {
    const keyWords = key.split(' ');
    const significantKeyWords = keyWords.filter(w => w.length > 2 && !commonPrefixes.includes(w));
    const mainKeyWord = significantKeyWords.length > 0 
      ? significantKeyWords[significantKeyWords.length - 1] 
      : keyWords[keyWords.length - 1];
    
    // Exact match
    if (mainKeyWord === mainProductWord) {
      return path;
    }
    
    // Singular/plural match
    const mainKeySingular = mainKeyWord.replace(/s$/, '');
    const mainNameSingular = mainProductWord.replace(/s$/, '');
    if (mainKeySingular === mainNameSingular && mainKeySingular.length > 2) {
      return path;
    }
  }
  
  // Category fallback
  const categoryMap = {
    fruits: '/assets/categories/fruits.jpg',
    vegetables: '/assets/categories/vegetables.jpg',
    grains: '/assets/categories/grains.jpg',
    dairy: '/assets/categories/dairy.jpg',
    spices: '/assets/categories/spices.jpg',
    pulses: '/assets/categories/pulses.jpg',
  };
  
  const categoryLower = (category || '').toString().trim().toLowerCase();
  if (categoryLower && categoryMap[categoryLower]) {
    return categoryMap[categoryLower];
  }
  
  // Final fallback - return null to indicate no match found
  return null;
}

module.exports = { getProductImagePath };

