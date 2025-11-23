# Assets Setup Guide - Krishi Vridhi Marketplace

## Overview
The marketplace now uses local product images stored in `client/public/assets/` organized by category. All images are automatically linked to products in the database.

## Folder Structure
```
client/public/assets/
├── fruits/          # Fruit product images
├── vegetables/      # Vegetable product images  
├── grains/          # Grain product images
└── dairy/           # Dairy product images
```

## Required Images

### Fruits (19 images needed)
- fresh-mangoes.jpg
- organic-bananas.jpg
- fresh-apples.jpg
- sweet-oranges.jpg
- fresh-pomegranates.jpg
- sweet-watermelons.jpg
- fresh-grapes.jpg
- ripe-papayas.jpg
- fresh-guavas.jpg
- sweet-pineapples.jpg
- fresh-strawberries.jpg
- ripe-kiwis.jpg
- fresh-cherries.jpg
- sweet-litchis.jpg
- fresh-plums.jpg
- ripe-peaches.jpg
- fresh-blueberries.jpg
- sweet-muskmelons.jpg
- fresh-sapotas.jpg

### Vegetables (9 images needed)
- organic-tomatoes.jpg
- fresh-carrots.jpg
- organic-spinach.jpg
- fresh-onions.jpg
- organic-potatoes.jpg
- green-bell-peppers.jpg
- fresh-cauliflower.jpg
- fresh-broccoli.jpg
- fresh-cucumbers.jpg

### Grains (4 images needed)
- organic-wheat.jpg
- basmati-rice.jpg
- organic-brown-rice.jpg
- organic-quinoa.jpg

### Dairy (2 images needed)
- fresh-milk.jpg
- fresh-curd.jpg

## How It Works

### 1. Image Storage
- Images are stored in `client/public/assets/` organized by category
- Server serves static files from `client/public/` automatically
- Images are referenced as: `/assets/fruits/fresh-mangoes.jpg`

### 2. Database Integration
- Product model has `images: [String]` field
- Seed script automatically maps product names to asset paths
- When farmers add products, they can select from available category images
- Selected images are saved to MongoDB in the `images` array

### 3. Frontend Display
- `client/src/utils/productImages.js` contains mapping logic
- Priority order:
  1. Database `images[0]` (if exists)
  2. Local asset map (by product name)
  3. Category-based fallback
  4. Unsplash fallback (if no local image)

### 4. Farmer Dashboard
- When creating/editing products, farmers see image selector
- Images are filtered by selected category
- Selected image path is saved to database
- Images appear immediately in marketplace

## Setup Instructions

### Step 1: Add Images
1. Create the folder structure:
   ```bash
   mkdir -p client/public/assets/{fruits,vegetables,grains,dairy}
   ```

2. Add product images to respective folders
   - Use clear, high-quality images
   - Recommended size: 600x400px or larger
   - Formats: .jpg, .jpeg, .png, .webp
   - Naming: lowercase with hyphens (e.g., `fresh-mangoes.jpg`)

### Step 2: Verify Server Configuration
The server is already configured to serve static files:
```javascript
// server/server.js
app.use(express.static('client/public'));
```

### Step 3: Seed Database
Run the seed script to populate products with image paths:
```bash
cd server
npm run seed
```

### Step 4: Test
1. Start server: `cd server && npm start`
2. Start client: `cd client && npm start`
3. Visit marketplace - products should display local images
4. Login as farmer - add product and select image
5. Verify image appears in marketplace

## Image Naming Convention
- Use lowercase
- Replace spaces with hyphens
- Match product names from database
- Examples:
  - "Fresh Mangoes" → `fresh-mangoes.jpg`
  - "Organic Tomatoes" → `organic-tomatoes.jpg`
  - "Basmati Rice" → `basmati-rice.jpg`

## Adding New Products
When adding new products:
1. Add image to appropriate category folder
2. Update `productImageMap` in `client/src/utils/productImages.js`
3. Update `getProductImage` function in `server/seed.js`
4. Image will automatically be linked when product is created

## Troubleshooting

### Images Not Showing
1. Check file paths match exactly (case-sensitive)
2. Verify images are in `client/public/assets/` not `client/src/assets/`
3. Check browser console for 404 errors
4. Ensure server is serving static files correctly

### Images Not Saving to Database
1. Verify farmer dashboard image selector is working
2. Check `formValues.images` contains path before submit
3. Verify backend accepts `images` array in product creation
4. Check MongoDB document has `images` field populated

### Fallback to Unsplash
If local image not found, system automatically falls back to Unsplash. This is expected behavior for products without matching asset images.

## Production Deployment
For production:
1. Ensure all images are included in build
2. Verify static file serving in production server
3. Consider using CDN for image delivery
4. Optimize images (compress, WebP format)
5. Implement image lazy loading for performance

