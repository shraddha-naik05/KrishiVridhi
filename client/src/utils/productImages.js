// client/src/utils/productImages.js
// Clean, deterministic product image selection following project priorities.

function normalizeProductName(name) {
  if (!name) return '';
  return name.toString().toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, ' ');
}

// Helper to infer category from product name
function inferCategoryFromName(normalizedName) {
  const fruitKeywords = ['apple', 'banana', 'mango', 'orange', 'grape', 'pomegranate', 'watermelon', 'papaya', 'guava', 'pineapple', 'strawberry', 'kiwi', 'cherry', 'litchi', 'plum', 'peach', 'blueberry', 'sapota', 'muskmelon'];
  const vegetableKeywords = ['tomato', 'carrot', 'potato', 'onion', 'broccoli', 'cauliflower', 'cucumber', 'pepper', 'spinach'];
  const grainKeywords = ['wheat', 'rice', 'quinoa'];
  const dairyKeywords = ['milk', 'curd', 'yogurt'];
  
  for (const kw of fruitKeywords) {
    if (normalizedName.includes(kw)) return 'fruits';
  }
  for (const kw of vegetableKeywords) {
    if (normalizedName.includes(kw)) return 'vegetables';
  }
  for (const kw of grainKeywords) {
    if (normalizedName.includes(kw)) return 'grains';
  }
  for (const kw of dairyKeywords) {
    if (normalizedName.includes(kw)) return 'dairy';
  }
  return null;
}

// Helper function to try multiple path variations (handles double extensions)
function tryAssetPath(basePath) {
  // Remove double extensions if present
  const cleanPath = basePath.replace(/(\.(jpg|jpeg|png|svg))+/ig, '.$2');
  return cleanPath;
}

// Category asset lists (local assets under client/public/assets/...)
// Updated to match actual file names including double extensions
export function getCategoryAssets(category) {
  const c = (category || '').toString().toLowerCase().trim();
  const map = {
    fruits: [
      '/assets/fruits/fresh-mangoes.jpg.jpg',
      '/assets/fruits/organic-bananas.jpg.jpg',
      '/assets/fruits/fresh-apples.jpg.jpg',
      '/assets/fruits/sweet-oranges.jpg.jpg',
      '/assets/fruits/fresh-pomegranates.jpg.jpg',
      '/assets/fruits/ripe-papayas.jpg.jpg',
      '/assets/fruits/fresh-guavas.jpg.jpg',
      '/assets/fruits/sweet-watermelons.jpg.jpg',
      '/assets/fruits/fresh-grapes.jpg.jpg',
      '/assets/fruits/sweet-muskmelon.jpg.jpg',
      '/assets/fruits/fresh-plums.jpg.jpg',
      '/assets/fruits/sweet-litchis.jpg.jpg',
      '/assets/fruits/fresh-sapotas.jpg.jpg',
      '/assets/fruits/ripe-kiwis.jpg.jpg.jpg',
      '/assets/fruits/ripe-kiwis.jpg.jpg',
      '/assets/fruits/fresh-strawberries.jpg.jpg',
      '/assets/fruits/fresh-blueberries.jpg.jpg',
      '/assets/fruits/fresh-cherries.jpg.jpg',
      '/assets/fruits/ripe-peaches.jpg.jpg',
      '/assets/fruits/sweet-pineapples.jpg.jpg',
    ],
    vegetables: [
      '/assets/vegetables/organic-tomatoes.jpg.jpg',
      '/assets/vegetables/fresh-carrots.jpg.jpg',
      '/assets/vegetables/organic-spinach.jpg.jpg',
      '/assets/vegetables/fresh-onions.jpg.jpg',
      '/assets/vegetables/organic-potatoes.jpg.jpg',
      '/assets/vegetables/green-bell-peppers.jpg.jpg',
      '/assets/vegetables/fresh-cucumbers.jpg.jpg',
      '/assets/vegetables/fresh-cauliflowers.jpg.jpg',
      '/assets/vegetables/fresh-broccoli.jpg.jpg',
    ],
    grains: [
      '/assets/grains/organic-wheat.jpg.jpg',
      '/assets/grains/basmati-rice.jpg.jpg',
      '/assets/grains/organic-brown-rice.jpg.jpg',
      '/assets/grains/organic-quinoa.jpg.jpg',
    ],
    dairy: [
      '/assets/dairy/fresh-milk.jpg.jpg',
      '/assets/dairy/fresh-curd.jpg.jpg',
    ],
    pulses: [
      '/assets/pulses/yellow-lentils.jpg.jpg',
    ],
    spicies: [
      '/assets/spicies/turmeric-powde.jpg.jpg',
      '/assets/spicies/red-chilli-powder.jpg.jpg',
    ],
    spices: [
      '/assets/spicies/turmeric-powde.jpg.jpg',
      '/assets/spicies/red-chilli-powder.jpg.jpg',
    ],
  };

  // Normalize entries to collapse accidental double extensions
  const list = map[c] || [];
  return list.map(p => p.replace(/(\.(jpg|jpeg|png|svg))+/ig, '.$2'));
}

// Main selection function following the exact priority rules requested.
export function getProductImage(product = {}) {
  // Ensure product is an object
  if (!product || typeof product !== 'object') {
    const q = encodeURIComponent('produce');
    return `https://source.unsplash.com/600x400/?${q}`;
  }

  // PRIORITY 1 — Use DB-stored image if it explicitly references local assets
  if (product.images && Array.isArray(product.images) && product.images.length > 0 && product.images[0]) {
    const raw = product.images[0].toString();
    // If already an absolute assets path, use it (try both single and double extension)
    if (raw.startsWith('/assets/')) {
      // Try the path as-is first
      return raw;
    }

    // If it contains a path like 'fruits/fresh-apples.jpg', prepend /assets/
    if (/^[a-zA-Z0-9_-]+\/.+\.(jpg|jpeg|png|svg)(\.jpg)?$/i.test(raw)) {
      return `/assets/${raw}`;
    }

    // If it's just a filename like 'fresh-apples.jpg', try to map using category or keywords
    if (/^[^\/]+\.(jpg|jpeg|png|svg)(\.jpg)?$/i.test(raw)) {
      const filename = raw;
      const category = (product.category || '').toString().toLowerCase().trim();
      
      // Prefer category folder if available - try both single and double extension
      if (category && ['fruits', 'vegetables', 'grains', 'dairy', 'pulses', 'spices', 'spicies'].includes(category)) {
        // Try with double extension first (common issue), then single
        return `/assets/${category}/${filename}`;
      }

      // Fallback: try to detect by keywords inside filename
      const lowered = filename.toLowerCase();
      const categoryMap = {
        apple: 'fruits', banana: 'fruits', mango: 'fruits', grape: 'fruits',
        tomato: 'vegetables', carrot: 'vegetables', potato: 'vegetables', onion: 'vegetables',
        wheat: 'grains', rice: 'grains', quinoa: 'grains',
        dal: 'pulses', lentil: 'pulses',
        milk: 'dairy', curd: 'dairy', yogurt: 'dairy',
      };
      
      for (const [kw, cat] of Object.entries(categoryMap)) {
        if (lowered.includes(kw)) return `/assets/${cat}/${filename}`;
      }

      // As a last attempt assume fruits
      return `/assets/fruits/${filename}`;
    }
  }

  // Normalize name and category for matching
  const name = (product.name || '').toString();
  const normalized = normalizeProductName(name);
  const category = (product.category || '').toString().toLowerCase().trim();
  
  // Debug logging (can be removed in production)
  // console.log('Product:', name, 'Category:', category, 'Normalized:', normalized);

  // Helper to try both single and double extension versions
  function tryLocalAsset(basePath) {
    // If path already has double extension, return as-is
    if (/\.(jpg|jpeg|png|svg)\.(jpg|jpeg)$/i.test(basePath)) {
      return basePath;
    }
    // Try double extension version first (many files have this issue)
    const doubleExt = basePath.replace(/(\.(jpg|jpeg|png|svg))+/ig, '.$2');
    return doubleExt;
  }

  // Normalizes an asset path by collapsing repeated extensions and ensuring a single extension
  function normalizeAssetPath(p) {
    if (!p || typeof p !== 'string') return p;
    // Collapse repeated image extensions like '.jpg.jpg' -> '.jpg' and also handle '.jpg.jpg.jpg'
    return p.replace(/(\.(jpg|jpeg|png|svg))+/ig, '.$2');
  }

  // PRIORITY 2 — Keyword-based local asset mapping (updated with actual file names)
  const keywordMap = {
    apple: '/assets/fruits/fresh-apples.jpg',
    apples: '/assets/fruits/fresh-apples.jpg',
    banana: '/assets/fruits/organic-bananas.jpg',
    bananas: '/assets/fruits/organic-bananas.jpg',
    mango: '/assets/fruits/fresh-mangoes.jpg.jpg',
    mangoes: '/assets/fruits/fresh-mangoes.jpg.jpg',
    grapes: '/assets/fruits/fresh-grapes.jpg',
    grape: '/assets/fruits/fresh-grapes.jpg',
    pomegranate: '/assets/fruits/fresh-pomegranates.jpg.jpg',
    pomegranates: '/assets/fruits/fresh-pomegranates.jpg.jpg',
    sapota: '/assets/fruits/fresh-sapotas.jpg.jpg',
    sapotas: '/assets/fruits/fresh-sapotas.jpg.jpg',
    strawberry: '/assets/fruits/fresh-strawberries.jpg',
    strawberries: '/assets/fruits/fresh-strawberries.jpg',
    blueberry: '/assets/fruits/fresh-blueberries.jpg',
    blueberries: '/assets/fruits/fresh-blueberries.jpg',
    cherry: '/assets/fruits/fresh-cherries.jpg',
    cherries: '/assets/fruits/fresh-cherries.jpg',
    peach: '/assets/fruits/ripe-peaches.jpg',
    peaches: '/assets/fruits/ripe-peaches.jpg',
    pineapple: '/assets/fruits/sweet-pineapples.jpg',
    pineapples: '/assets/fruits/sweet-pineapples.jpg',
    orange: '/assets/fruits/sweet-oranges.jpg',
    oranges: '/assets/fruits/sweet-oranges.jpg',
    watermelon: '/assets/fruits/sweet-watermelons.jpg',
    watermelons: '/assets/fruits/sweet-watermelons.jpg',
    papaya: '/assets/fruits/ripe-papayas.jpg.jpg',
    papayas: '/assets/fruits/ripe-papayas.jpg.jpg',
    guava: '/assets/fruits/fresh-guavas.jpg.jpg',
    guavas: '/assets/fruits/fresh-guavas.jpg.jpg',
    plum: '/assets/fruits/fresh-plums.jpg.jpg',
    plums: '/assets/fruits/fresh-plums.jpg.jpg',
    litchi: '/assets/fruits/sweet-litchis.jpg.jpg',
    litchis: '/assets/fruits/sweet-litchis.jpg.jpg',
    muskmelon: '/assets/fruits/sweet-muskmelon.jpg.jpg',
    muskmelons: '/assets/fruits/sweet-muskmelon.jpg.jpg',
    kiwi: '/assets/fruits/ripe-kiwis.svg',
    kiwis: '/assets/fruits/ripe-kiwis.svg',
    tomato: '/assets/vegetables/organic-tomatoes.jpg.jpg',
    tomatoes: '/assets/vegetables/organic-tomatoes.jpg.jpg',
    carrot: '/assets/vegetables/fresh-carrots.jpg',
    carrots: '/assets/vegetables/fresh-carrots.jpg',
    potato: '/assets/vegetables/organic-potatoes.jpg.jpg',
    potatoes: '/assets/vegetables/organic-potatoes.jpg.jpg',
    onion: '/assets/vegetables/fresh-onions.jpg.jpg',
    onions: '/assets/vegetables/fresh-onions.jpg.jpg',
    broccoli: '/assets/vegetables/fresh-broccoli.jpg',
    cauliflower: '/assets/vegetables/fresh-cauliflowers.jpg.jpg',
    cauliflowers: '/assets/vegetables/fresh-cauliflowers.jpg.jpg',
    cucumber: '/assets/vegetables/fresh-cucumbers.jpg.jpg',
    cucumbers: '/assets/vegetables/fresh-cucumbers.jpg.jpg',
    pepper: '/assets/vegetables/green-bell-peppers.jpg',
    peppers: '/assets/vegetables/green-bell-peppers.jpg',
    spinach: '/assets/vegetables/organic-spinach.jpg',
    wheat: '/assets/grains/organic-wheat.jpg',
    rice: '/assets/grains/basmati-rice.jpg',
    quinoa: '/assets/grains/organic-quinoa.jpg.jpg',
    dal: '/assets/pulses/yellow-lentils.jpg.jpg',
    lentil: '/assets/pulses/yellow-lentils.jpg.jpg',
    lentils: '/assets/pulses/yellow-lentils.jpg.jpg',
    milk: '/assets/dairy/fresh-milk.jpg',
    curd: '/assets/dairy/fresh-curd.jpg',
    yogurt: '/assets/dairy/fresh-curd.jpg',
    turmeric: '/assets/spicies/turmeric-powde.jpg.jpg',
    chilli: '/assets/spicies/red-chilli-powder.jpg.jpg',
    chili: '/assets/spicies/red-chilli-powder.jpg.jpg',
  };

  // Try keyword matching first
  for (const [kw, path] of Object.entries(keywordMap)) {
    if (!kw) continue;
    // Check if normalized name contains the keyword
    if (normalized.includes(kw)) {
      return normalizeAssetPath(path);
    }
  }

  // PRIORITY 3 — Category-based assets (ALWAYS try this before Unsplash)
  // This ensures fruits, vegetables, grains use local assets even if keyword doesn't match
  const validCategories = ['fruits', 'vegetables', 'grains', 'dairy', 'pulses', 'spices', 'spicies'];
  const normalizedCategory = category ? category.toLowerCase().trim() : '';
  
  if (normalizedCategory && validCategories.includes(normalizedCategory)) {
    try {
      const catAssets = getCategoryAssets(normalizedCategory);
      if (catAssets && Array.isArray(catAssets) && catAssets.length > 0) {
        // Return first asset from category - ensures local assets are always used
        // This is critical: fruits, vegetables, grains should ALWAYS use local assets
        return normalizeAssetPath(catAssets[0]);
      }
    } catch (e) {
      console.warn('Error getting category assets for', normalizedCategory, ':', e);
      // ignore and fall through
    }
  }
  
  // Additional check: if category is one of the main categories but no assets found,
  // try to infer from product name and use category assets
  if (!normalizedCategory || !validCategories.includes(normalizedCategory)) {
    // Try to infer category from product name if category is missing
    const inferredCategory = inferCategoryFromName(normalized);
    if (inferredCategory && validCategories.includes(inferredCategory)) {
      try {
        const catAssets = getCategoryAssets(inferredCategory);
        if (catAssets && Array.isArray(catAssets) && catAssets.length > 0) {
            return normalizeAssetPath(catAssets[0]);
        }
      } catch (e) {
        // ignore
      }
    }
  }

  // PRIORITY 4 — Unsplash fallback using exact product name
  if (name && name.trim().length > 0) {
    const q = encodeURIComponent(`${name}-food`);
    return `https://source.unsplash.com/600x400/?${q}`;
  }

  // Final fallback
  const q = encodeURIComponent('produce');
  return `https://source.unsplash.com/600x400/?${q}`;
}
