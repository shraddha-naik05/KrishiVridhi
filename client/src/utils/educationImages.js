/**
 * Educational Content Image Helper
 * Maps educational content to appropriate images
 * Uses local assets for agriculture-related content
 */

// Local asset images for educational content
const educationImageMap = {
  // Tutorial images
  'tutorial': [
    '/assets/vegetables/organic-tomatoes.jpg',
    '/assets/fruits/fresh-apples.jpg',
    '/assets/grains/organic-wheat.jpg',
  ],
  // Article images
  'article': [
    '/assets/vegetables/fresh-carrots.jpg',
    '/assets/fruits/sweet-oranges.jpg',
    '/assets/grains/basmati-rice.jpg',
  ],
  // Video images
  'video': [
    '/assets/vegetables/organic-spinach.jpg',
    '/assets/fruits/fresh-grapes.jpg',
    '/assets/dairy/fresh-milk.jpg',
  ],
};

/**
 * Get educational content image
 * Priority: 1. Content thumbnail, 2. Category-based local asset, 3. Unsplash
 */
export const getEducationImage = (content) => {
  // First priority: Use thumbnail from database if available
  if (content.thumbnail && content.thumbnail.startsWith('http')) {
    return content.thumbnail;
  }
  
  if (content.thumbnail && content.thumbnail.startsWith('/assets/')) {
    return content.thumbnail;
  }
  
  // Second priority: Use category-based local asset
  const category = (content.category || 'tutorial').toLowerCase();
  if (educationImageMap[category] && educationImageMap[category].length > 0) {
    // Use a deterministic selection based on content ID or title
    const index = (content._id || content.title || '').length % educationImageMap[category].length;
    return educationImageMap[category][index];
  }
  
  // Third priority: Try to match with product images if title contains product name
  if (content.title) {
    const titleLower = content.title.toLowerCase();
    const productCategories = ['fruits', 'vegetables', 'grains', 'dairy'];
    
    for (const cat of productCategories) {
      if (titleLower.includes(cat.slice(0, -1))) { // Remove 's' from plural
        // Use first image from that category
        const categoryImages = {
          fruits: '/assets/fruits/fresh-apples.jpg',
          vegetables: '/assets/vegetables/organic-tomatoes.jpg',
          grains: '/assets/grains/organic-wheat.jpg',
          dairy: '/assets/dairy/fresh-milk.jpg',
        };
        return categoryImages[cat] || educationImageMap.tutorial[0];
      }
    }
  }
  
  // Final fallback: Unsplash with educational content query
  const query = encodeURIComponent(
    `${content.title || ''} ${content.category || 'agriculture'} learning education`.trim()
  );
  return `https://source.unsplash.com/800x600/?${query || 'agriculture%20training'}`;
};

