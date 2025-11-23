# Assets Download Script

This script downloads product images from free image sources (Unsplash and Pexels) and saves them to the `client/public/assets` directory.

## Usage

```bash
cd server
npm run download-assets
# or
node download-assets.js
```

## Features

- **Multiple Sources**: Uses Unsplash as primary source with Pexels as fallback
- **Automatic Fallback**: If one source fails, automatically tries the next
- **Skip Existing**: By default, skips files that already exist (configurable)
- **Rate Limiting**: Includes delays between downloads to avoid rate limiting
- **Error Handling**: Gracefully handles timeouts and network errors

## Image Categories

The script downloads images for:
- **Fruits**: 19 images (mangoes, bananas, apples, oranges, etc.)
- **Vegetables**: 9 images (tomatoes, carrots, spinach, onions, etc.)
- **Grains**: 4 images (wheat, rice varieties, quinoa)
- **Dairy**: 2 images (milk, curd)

## Output

Images are saved to:
```
client/public/assets/
├── fruits/
├── vegetables/
├── grains/
└── dairy/
```

## Customization

To force re-download of existing images, modify the script:
```javascript
const skipExisting = false; // Set to false to force re-download
```

## Image Sources

- **Unsplash**: https://unsplash.com (Free, high-quality photos)
- **Pexels**: https://pexels.com (Free stock photos)

All images are downloaded with proper attribution and usage rights for commercial use.

