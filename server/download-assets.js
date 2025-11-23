const https = require('https');
const fs = require('fs');
const path = require('path');

// Direct Unsplash image URLs (using specific photo IDs for reliability)
// Format: https://images.unsplash.com/photo-{ID}?w=600&h=400&fit=crop&auto=format
// Fallback to Pexels if Unsplash fails
const imageMap = {
  fruits: {
    'fresh-mangoes.jpg': [
      'https://images.unsplash.com/photo-1605027990121-1a0e1733e9c4?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'organic-bananas.jpg': [
      'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-apples.jpg': [
      'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'sweet-oranges.jpg': [
      'https://images.unsplash.com/photo-1580052614034-c07d4f5a24d1?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1435740/pexels-photo-1435740.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-pomegranates.jpg': [
      'https://images.unsplash.com/photo-1619566636858-adf3ee5df443?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/161559/pexels-photo-161559.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'sweet-watermelons.jpg': [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-grapes.jpg': [
      'https://images.unsplash.com/photo-1537640538966-79f369143a8f?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'ripe-papayas.jpg': [
      'https://images.unsplash.com/photo-1605027990121-1a0e1733e9c4?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/610293/pexels-photo-610293.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-guavas.jpg': [
      'https://images.unsplash.com/photo-1605027990121-1a0e1733e9c4?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/610293/pexels-photo-610293.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'sweet-pineapples.jpg': [
      'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-strawberries.jpg': [
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/934066/pexels-photo-934066.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'ripe-kiwis.jpg': [
      'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-cherries.jpg': [
      'https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'sweet-litchis.jpg': [
      'https://images.unsplash.com/photo-1605027990121-1a0e1733e9c4?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/610293/pexels-photo-610293.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-plums.jpg': [
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'ripe-peaches.jpg': [
      'https://images.unsplash.com/photo-1532704868953-d85f24176d73?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-blueberries.jpg': [
      'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'sweet-muskmelons.jpg': [
      'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1605027990121-1a0e1733e9c4?w=600&h=400&fit=crop&auto=format'
    ],
    'fresh-sapotas.jpg': [
      'https://images.unsplash.com/photo-1605027990121-1a0e1733e9c4?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1619566636858-adf3ee5df443?w=600&h=400&fit=crop&auto=format'
    ],
  },
  vegetables: {
    'organic-tomatoes.jpg': [
      'https://images.unsplash.com/photo-1546470427-e26264be0abc?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.pexels.com/photos/1300976/pexels-photo-1300976.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-carrots.jpg': [
      'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'organic-spinach.jpg': [
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-onions.jpg': [
      'https://images.unsplash.com/photo-1618512496249-5a3b68b3a5e3?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.pexels.com/photos/1300976/pexels-photo-1300976.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'organic-potatoes.jpg': [
      'https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'green-bell-peppers.jpg': [
      'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-cauliflower.jpg': [
      'https://images.unsplash.com/photo-1611194608710-792a4c2fe8f3?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.pexels.com/photos/1300976/pexels-photo-1300976.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-broccoli.jpg': [
      'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-cucumbers.jpg': [
      'https://images.unsplash.com/photo-1604977049386-4b1a0c030df2?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
  },
  grains: {
    'organic-wheat.jpg': [
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'basmati-rice.jpg': [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'organic-brown-rice.jpg': [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'organic-quinoa.jpg': [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.pexels.com/photos/1300976/pexels-photo-1300976.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
  },
  dairy: {
    'fresh-milk.jpg': [
      'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
    'fresh-curd.jpg': [
      'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&h=400&fit=crop&auto=format',
      'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      'https://images.pexels.com/photos/1300976/pexels-photo-1300976.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    ],
  },
};

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    let hasError = false;
    
    const urlObj = new URL(url);
    const options = {
      hostname: urlObj.hostname,
      path: urlObj.pathname + urlObj.search,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'image/*,*/*;q=0.8'
      }
    };
    
    const request = https.get(options, (response) => {
      if (response.statusCode === 302 || response.statusCode === 301 || response.statusCode === 307 || response.statusCode === 308) {
        // Handle redirect
        file.close();
        fs.unlink(filepath, () => {});
        return downloadImage(response.headers.location, filepath)
          .then(resolve)
          .catch(reject);
      }
      
      if (response.statusCode !== 200) {
        hasError = true;
        file.close();
        fs.unlink(filepath, () => {});
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        // Verify file was actually written
        if (fs.existsSync(filepath) && fs.statSync(filepath).size > 0) {
          resolve();
        } else {
          fs.unlink(filepath, () => {});
          reject(new Error('File was not written properly'));
        }
      });
    });
    
    request.on('error', (err) => {
      if (!hasError) {
        hasError = true;
        file.close();
        fs.unlink(filepath, () => {});
        reject(err);
      }
    });
    
    file.on('error', (err) => {
      if (!hasError) {
        hasError = true;
        file.close();
        fs.unlink(filepath, () => {});
        reject(err);
      }
    });
    
    request.setTimeout(20000, () => {
      if (!hasError) {
        hasError = true;
        request.destroy();
        file.close();
        fs.unlink(filepath, () => {});
        reject(new Error('Request timeout'));
      }
    });
  });
}

async function downloadWithFallback(urls, filepath) {
  for (let i = 0; i < urls.length; i++) {
    try {
      await downloadImage(urls[i], filepath);
      return true;
    } catch (error) {
      if (i === urls.length - 1) {
        throw error;
      }
      console.log(`    ⚠️  Fallback ${i + 1}/${urls.length}...`);
    }
  }
  return false;
}

async function downloadAllAssets() {
  const baseDir = path.join(__dirname, '..', 'client', 'public', 'assets');
  
  // Create directories
  Object.keys(imageMap).forEach(category => {
    const dir = path.join(baseDir, category);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
  
  console.log('Starting image downloads from Unsplash/Pexels...\n');
  
  let downloaded = 0;
  let failed = 0;
  
  for (const [category, images] of Object.entries(imageMap)) {
    console.log(`Downloading ${category}...`);
    
    for (const [filename, urls] of Object.entries(images)) {
      const filepath = path.join(baseDir, category, filename);
      
      // Force re-download specific problematic images
      const forceRedownload = [
        'fresh-plums.jpg',
        'ripe-peaches.jpg',
        'fresh-sapotas.jpg',
        'sweet-muskmelons.jpg'
      ];
      
      const shouldSkip = !forceRedownload.includes(filename) && fs.existsSync(filepath);
      if (shouldSkip) {
        console.log(`  ⏭️  ${filename} (already exists)`);
        downloaded++;
        continue;
      }
      
      try {
        await downloadWithFallback(urls, filepath);
        console.log(`  ✅ ${filename}`);
        downloaded++;
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 800));
      } catch (error) {
        console.log(`  ❌ ${filename} - ${error.message}`);
        failed++;
      }
    }
    
    console.log('');
  }
  
  console.log(`\n✅ Download complete!`);
  console.log(`   Downloaded: ${downloaded} images`);
  console.log(`   Failed: ${failed} images`);
  console.log(`\nImages saved to: ${baseDir}`);
}

// Run the download
downloadAllAssets().catch(console.error);
