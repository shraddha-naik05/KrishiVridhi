/**
 * Donation Image Helper
 * Maps donation product names to local asset paths
 * Falls back to Unsplash if local image not found
 * Uses the same product image matching logic for accuracy
 */

import { getProductImage } from './productImages';

export const getDonationImage = (donation) => {
  // If donation has a product name, clean it and use product image helper
  if (donation.productName) {
    // Clean up product name (remove words like "surplus", "excess", "extra", "donation")
    const cleanProductName = donation.productName
      .toLowerCase()
      .replace(/\b(surplus|excess|extra|donation|leftover)\b/gi, '')
      .trim()
      .replace(/\s+/g, ' '); // Normalize spaces
    
    // Try to infer category from product name if not provided
    let inferredCategory = donation.category || 'fruits';
    if (!donation.category) {
      const nameLower = cleanProductName.toLowerCase();
      
      if (nameLower.includes('vegetable') || nameLower.includes('tomato') || nameLower.includes('carrot') || 
          nameLower.includes('onion') || nameLower.includes('potato') || nameLower.includes('spinach') ||
          nameLower.includes('pepper') || nameLower.includes('cauliflower') || nameLower.includes('broccoli') ||
          nameLower.includes('cucumber')) {
        inferredCategory = 'vegetables';
      } else if (nameLower.includes('rice') || nameLower.includes('wheat') || nameLower.includes('grain') || 
                 nameLower.includes('quinoa')) {
        inferredCategory = 'grains';
      } else if (nameLower.includes('milk') || nameLower.includes('curd') || nameLower.includes('dairy')) {
        inferredCategory = 'dairy';
      } else if (nameLower.includes('spice') || nameLower.includes('turmeric') || nameLower.includes('chili') ||
                 nameLower.includes('coriander')) {
        inferredCategory = 'spices';
      }
    }
    
    // Create a mock product object to use the product image helper
    const mockProduct = {
      name: cleanProductName,
      category: inferredCategory,
      images: donation.images || [],
    };
    
    const productImg = getProductImage(mockProduct);
    // If it's a local asset (not Unsplash), use it
    if (productImg && productImg.startsWith('/assets/')) {
      return productImg;
    }
  }
  
  // Fallback: Use Unsplash with donation-specific query
  const query = encodeURIComponent(
    `${donation.productName || ''} donation food surplus charity`.trim()
  );
  return `https://source.unsplash.com/700x500/?${query || 'food%20donation'}`;
};

