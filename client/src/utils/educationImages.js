// client/src/utils/educationImages.js
// Mapping for educational content images based on title and category

const categoryMap = {
  article: '/assets/learn/article.png',
  video: '/assets/learn/video.png',
  tutorial: '/assets/learn/tutorial.png',
};

// Comprehensive keyword-based image mapping
const keywordImageMap = {
  // Fruits
  mango: '/assets/fruits/fresh-mangoes.jpg',
  mangoes: '/assets/fruits/fresh-mangoes.jpg',
  banana: '/assets/fruits/organic-bananas.jpg',
  bananas: '/assets/fruits/organic-bananas.jpg',
  apple: '/assets/fruits/fresh-apples.jpg',
  apples: '/assets/fruits/fresh-apples.jpg',
  orange: '/assets/fruits/sweet-oranges.jpg',
  oranges: '/assets/fruits/sweet-oranges.jpg',
  pomegranate: '/assets/fruits/fresh-pomegranates.jpg',
  pomegranates: '/assets/fruits/fresh-pomegranates.jpg',
  watermelon: '/assets/fruits/sweet-watermelons.jpg',
  watermelons: '/assets/fruits/sweet-watermelons.jpg',
  grape: '/assets/fruits/fresh-grapes.jpg',
  grapes: '/assets/fruits/fresh-grapes.jpg',
  papaya: '/assets/fruits/ripe-papayas.jpg',
  papayas: '/assets/fruits/ripe-papayas.jpg',
  guava: '/assets/fruits/fresh-guavas.jpg',
  guavas: '/assets/fruits/fresh-guavas.jpg',
  pineapple: '/assets/fruits/sweet-pineapples.jpg',
  pineapples: '/assets/fruits/sweet-pineapples.jpg',
  strawberry: '/assets/fruits/fresh-strawberries.jpg',
  strawberries: '/assets/fruits/fresh-strawberries.jpg',
  
  // Vegetables
  tomato: '/assets/vegetables/organic-tomatoes.jpg',
  tomatoes: '/assets/vegetables/organic-tomatoes.jpg',
  carrot: '/assets/vegetables/fresh-carrots.jpg',
  carrots: '/assets/vegetables/fresh-carrots.jpg',
  potato: '/assets/vegetables/organic-potatoes.jpg',
  potatoes: '/assets/vegetables/organic-potatoes.jpg',
  onion: '/assets/vegetables/fresh-onions.jpg',
  onions: '/assets/vegetables/fresh-onions.jpg',
  spinach: '/assets/vegetables/organic-spinach.jpg',
  cauliflower: '/assets/vegetables/fresh-cauliflower.jpg',
  broccoli: '/assets/vegetables/fresh-broccoli.jpg',
  cucumber: '/assets/vegetables/fresh-cucumbers.jpg',
  cucumbers: '/assets/vegetables/fresh-cucumbers.jpg',
  pepper: '/assets/vegetables/green-bell-peppers.jpg',
  peppers: '/assets/vegetables/green-bell-peppers.jpg',
  
  // Grains
  rice: '/assets/grains/basmati-rice.jpg',
  wheat: '/assets/grains/organic-wheat.jpg',
  quinoa: '/assets/grains/organic-quinoa.jpg',
  
  // Dairy
  milk: '/assets/dairy/fresh-milk.jpg',
  curd: '/assets/dairy/fresh-curd.jpg',
  yogurt: '/assets/dairy/fresh-curd.jpg',
  yoghurt: '/assets/dairy/fresh-curd.jpg',
  
  // Farming techniques
  irrigation: 'https://source.unsplash.com/600x400/?drip+irrigation+farming',
  fertilizer: 'https://source.unsplash.com/600x400/?organic+fertilizer+compost',
  compost: 'https://source.unsplash.com/600x400/?compost+organic+farming',
  organic: 'https://source.unsplash.com/600x400/?organic+farming',
  pest: 'https://source.unsplash.com/600x400/?pest+control+farming',
  crop: 'https://source.unsplash.com/600x400/?crop+rotation+farming',
  soil: 'https://source.unsplash.com/600x400/?soil+health+agriculture',
  harvest: 'https://source.unsplash.com/600x400/?harvest+farming',
  seed: 'https://source.unsplash.com/600x400/?seed+planting+farming',
  planting: 'https://source.unsplash.com/600x400/?planting+farming',
  drone: 'https://source.unsplash.com/600x400/?drone+agriculture',
  precision: 'https://source.unsplash.com/600x400/?precision+agriculture',
  technology: 'https://source.unsplash.com/600x400/?agriculture+technology',
  sustainable: 'https://source.unsplash.com/600x400/?sustainable+farming',
  climate: 'https://source.unsplash.com/600x400/?climate+agriculture',
};

export function getEducationImage(item = {}) {
  const title = (item.title || '').toString().trim();
  const titleLower = title.toLowerCase();
  const category = (item.category || '').toString().trim().toLowerCase();
  
  // Use Unsplash directly with title for best matching
  // Clean title for better search results
  let query = title;
  
  // Remove common words that don't help with image search
  const stopWords = ['and', 'the', 'in', 'on', 'for', 'with', 'how', 'to', 'of', 'a', 'an'];
  const titleWords = titleLower.split(' ').filter(w => w.length > 2 && !stopWords.includes(w));
  
  // Use first 3-4 significant words for better image matching
  if (titleWords.length > 0) {
    query = titleWords.slice(0, 4).join(' ');
  }
  
  // Add category context if available
  if (category && category !== 'all') {
    query = query + ' ' + category;
  }
  
  // Add agriculture context for better results
  if (!query.includes('agriculture') && !query.includes('farming') && !query.includes('farm')) {
    query = query + ' agriculture';
  }
  
  const q = encodeURIComponent(query.trim() || 'agriculture learning');
  return `https://source.unsplash.com/600x400/?${q}`;
}

// Export alias for backward compatibility
export function getLearnImage(item = {}) {
  return getEducationImage(item);
}
