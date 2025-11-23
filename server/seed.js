const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Product = require('./models/Product');
const EducationalContent = require('./models/EducationalContent');
const Donation = require('./models/Donation');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected for seeding');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await EducationalContent.deleteMany({});
    await Donation.deleteMany({});

    console.log('Cleared existing data');

    // Create users
    const farmers = [
      {
        name: 'Rajesh Kumar',
        email: 'farmer1@example.com',
        password: 'password123',
        role: 'farmer',
        phone: '9876543210',
        address: 'Village Green Farm, District ABC, State XYZ',
        isVerified: true,
      },
      {
        name: 'Suresh Patel',
        email: 'farmer2@example.com',
        password: 'password123',
        role: 'farmer',
        phone: '9876543211',
        address: 'Organic Valley, District DEF, State XYZ',
        isVerified: true,
      },
    ];

    const consumers = [
      {
        name: 'Priya Singh',
        email: 'consumer1@example.com',
        password: 'password123',
        role: 'consumer',
        phone: '9876543220',
        address: '123 Main Street, City ABC',
      },
      {
        name: 'Amit Sharma',
        email: 'consumer2@example.com',
        password: 'password123',
        role: 'consumer',
        phone: '9876543221',
        address: '456 Park Avenue, City DEF',
      },
    ];

    const students = [
      {
        name: 'Rahul Verma',
        email: 'student1@example.com',
        password: 'password123',
        role: 'student',
        phone: '9876543230',
        address: 'University Campus, City ABC',
        isVerified: true,
      },
      {
        name: 'Sneha Reddy',
        email: 'student2@example.com',
        password: 'password123',
        role: 'student',
        phone: '9876543231',
        address: 'College Hostel, City DEF',
        isVerified: true,
      },
    ];

    const admin = {
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
      phone: '9876543000',
      address: 'Admin Office',
      isVerified: true,
    };

    // Create users using create() method to ensure pre-save hooks fire and passwords are hashed
    // Using create() instead of insertMany() ensures the pre-save hook runs
    const createdFarmers = [];
    for (const farmer of farmers) {
      const user = new User(farmer);
      await user.save(); // This triggers the pre-save hook to hash password
      createdFarmers.push(user);
    }

    const createdConsumers = [];
    for (const consumer of consumers) {
      const user = new User(consumer);
      await user.save(); // This triggers the pre-save hook to hash password
      createdConsumers.push(user);
    }

    const createdStudents = [];
    for (const student of students) {
      const user = new User(student);
      await user.save(); // This triggers the pre-save hook to hash password
      createdStudents.push(user);
    }

    const adminUser = new User(admin);
    await adminUser.save(); // This triggers the pre-save hook to hash password
    const createdAdmin = adminUser;

    console.log('Created users');

    // Helper function to get image path for product - matches client-side logic exactly
    const getProductImage = (name, category) => {
      const nameLower = name.toLowerCase().trim();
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
      
      return null;
    };

    // Create products - Expanded list
    const products = [
      // Vegetables from Farmer 1
      {
        farmerId: createdFarmers[0]._id,
        name: 'Organic Tomatoes',
        category: 'vegetables',
        description: 'Fresh organic tomatoes grown without pesticides. Perfect for salads and cooking. Hand-picked daily for maximum freshness.',
        price: 50,
        quantity: 100,
        unit: 'kg',
        location: 'Village Green Farm',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[0]._id,
        name: 'Fresh Carrots',
        category: 'vegetables',
        description: 'Sweet and crunchy carrots, rich in beta-carotene. Great for salads, juices, and cooking.',
        price: 40,
        quantity: 80,
        unit: 'kg',
        location: 'Village Green Farm',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[0]._id,
        name: 'Organic Spinach',
        category: 'vegetables',
        description: 'Fresh organic spinach, rich in iron and vitamins. Perfect for salads, smoothies, and cooked dishes.',
        price: 35,
        quantity: 60,
        unit: 'kg',
        location: 'Village Green Farm',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[0]._id,
        name: 'Fresh Onions',
        category: 'vegetables',
        description: 'Premium quality red onions. Crisp, flavorful, and perfect for all culinary uses.',
        price: 25,
        quantity: 150,
        unit: 'kg',
        location: 'Village Green Farm',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[0]._id,
        name: 'Organic Potatoes',
        category: 'vegetables',
        description: 'Fresh organic potatoes. Versatile for frying, boiling, or making curry.',
        price: 30,
        quantity: 120,
        unit: 'kg',
        location: 'Village Green Farm',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[0]._id,
        name: 'Green Bell Peppers',
        category: 'vegetables',
        description: 'Fresh, crisp bell peppers. Excellent for stir-fries, salads, and stuffing.',
        price: 45,
        quantity: 40,
        unit: 'kg',
        location: 'Village Green Farm',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[0]._id,
        name: 'Fresh Cauliflower',
        category: 'vegetables',
        description: 'Organic cauliflower, white and fresh. Perfect for curries and roasting.',
        price: 40,
        quantity: 55,
        unit: 'kg',
        location: 'Village Green Farm',
        isAvailable: true,
      },
      // Fruits from Farmer 2
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Mangoes',
        category: 'fruits',
        description: 'Juicy and sweet mangoes, in season now! Premium variety with excellent taste.',
        price: 60,
        quantity: 50,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Organic Bananas',
        category: 'fruits',
        description: 'Fresh organic bananas. Rich in potassium and naturally sweet.',
        price: 35,
        quantity: 90,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Apples',
        category: 'fruits',
        description: 'Crisp, juicy apples. Great for snacking, baking, or making juice.',
        price: 80,
        quantity: 70,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Sweet Oranges',
        category: 'fruits',
        description: 'Juicy sweet oranges, rich in Vitamin C. Perfect for fresh juice.',
        price: 45,
        quantity: 65,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Pomegranates',
        category: 'fruits',
        description: 'Sweet and juicy pomegranates. Rich in antioxidants and vitamins.',
        price: 120,
        quantity: 30,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Sweet Watermelons',
        category: 'fruits',
        description: 'Juicy and refreshing watermelons. Perfect for hot summer days. High water content.',
        price: 25,
        quantity: 40,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Grapes',
        category: 'fruits',
        description: 'Sweet and seedless grapes. Perfect for snacking or making wine.',
        price: 90,
        quantity: 35,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Ripe Papayas',
        category: 'fruits',
        description: 'Sweet and nutritious papayas. Rich in Vitamin C and digestive enzymes.',
        price: 40,
        quantity: 45,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Guavas',
        category: 'fruits',
        description: 'Aromatic and sweet guavas. High in Vitamin C and fiber.',
        price: 50,
        quantity: 38,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Sweet Pineapples',
        category: 'fruits',
        description: 'Tropical sweet pineapples. Juicy and tangy, perfect for desserts.',
        price: 55,
        quantity: 32,
        unit: 'piece',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Strawberries',
        category: 'fruits',
        description: 'Sweet and juicy strawberries. Perfect for desserts and smoothies.',
        price: 150,
        quantity: 25,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Ripe Kiwis',
        category: 'fruits',
        description: 'Sweet and tangy kiwis. Rich in Vitamin C and antioxidants.',
        price: 180,
        quantity: 20,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Cherries',
        category: 'fruits',
        description: 'Sweet and juicy cherries. Perfect for snacking and desserts.',
        price: 250,
        quantity: 15,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Sweet Litchis',
        category: 'fruits',
        description: 'Juicy and sweet litchis. Seasonal fruit with unique flavor.',
        price: 140,
        quantity: 28,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Plums',
        category: 'fruits',
        description: 'Sweet and tart plums. Rich in antioxidants and fiber.',
        price: 70,
        quantity: 42,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Ripe Peaches',
        category: 'fruits',
        description: 'Juicy and sweet peaches. Perfect for summer desserts.',
        price: 85,
        quantity: 30,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Blueberries',
        category: 'fruits',
        description: 'Sweet and antioxidant-rich blueberries. Perfect for smoothies.',
        price: 320,
        quantity: 12,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Sweet Muskmelons',
        category: 'fruits',
        description: 'Aromatic and sweet muskmelons. Refreshing and hydrating.',
        price: 30,
        quantity: 50,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Sapotas',
        category: 'fruits',
        description: 'Sweet and creamy sapotas (chikoo). Rich in natural sugars.',
        price: 60,
        quantity: 35,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      // Grains from Farmer 2
      {
        farmerId: createdFarmers[1]._id,
        name: 'Organic Wheat',
        category: 'grains',
        description: 'Premium quality organic wheat, perfect for making rotis and bread. Stone-ground for better nutrition.',
        price: 30,
        quantity: 200,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Basmati Rice',
        category: 'grains',
        description: 'Premium long-grain Basmati rice. Aromatic and fluffy when cooked.',
        price: 65,
        quantity: 150,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Organic Brown Rice',
        category: 'grains',
        description: 'Healthy brown rice with all nutrients intact. High in fiber.',
        price: 55,
        quantity: 100,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Organic Quinoa',
        category: 'grains',
        description: 'Superfood quinoa. High protein content and gluten-free.',
        price: 250,
        quantity: 40,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      // Spices from Farmer 2
      {
        farmerId: createdFarmers[1]._id,
        name: 'Turmeric Powder',
        category: 'spices',
        description: 'Pure turmeric powder, ground fresh from organic turmeric roots. Anti-inflammatory properties.',
        price: 200,
        quantity: 25,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Red Chili Powder',
        category: 'spices',
        description: 'Hot and flavorful red chili powder. Made from premium quality dried red chilies.',
        price: 180,
        quantity: 30,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Coriander Powder',
        category: 'spices',
        description: 'Aromatic coriander powder. Essential for Indian cooking and spice blends.',
        price: 150,
        quantity: 35,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      // Dairy from Farmer 1 (if they have dairy products)
      {
        farmerId: createdFarmers[0]._id,
        name: 'Fresh Milk',
        category: 'dairy',
        description: 'Fresh organic milk from grass-fed cows. Pure and nutritious.',
        price: 60,
        quantity: 80,
        unit: 'liters',
        location: 'Village Green Farm',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[0]._id,
        name: 'Fresh Curd',
        category: 'dairy',
        description: 'Homemade fresh curd. Probiotic-rich and creamy.',
        price: 45,
        quantity: 50,
        unit: 'liters',
        location: 'Village Green Farm',
        isAvailable: true,
      },
      // More vegetables from Farmer 2
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Broccoli',
        category: 'vegetables',
        description: 'Organic broccoli. Rich in vitamins and perfect for healthy meals.',
        price: 55,
        quantity: 35,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
      {
        farmerId: createdFarmers[1]._id,
        name: 'Fresh Cucumbers',
        category: 'vegetables',
        description: 'Crisp and refreshing cucumbers. Perfect for salads and raita.',
        price: 30,
        quantity: 75,
        unit: 'kg',
        location: 'Organic Valley',
        isAvailable: true,
      },
    ];

    // Add images to all products before inserting
    const productsWithImages = products.map(product => ({
      ...product,
      images: product.images || [getProductImage(product.name, product.category)].filter(Boolean),
    }));

    const createdProducts = await Product.insertMany(productsWithImages);
    console.log('Created products');

    // Create educational content - Expanded list
    const educationalContent = [
      // Beginner Articles
      {
        title: 'Introduction to Organic Farming',
        category: 'article',
        content: 'Organic farming is a method of crop and livestock production that involves much more than choosing not to use pesticides, fertilizers, genetically modified organisms, antibiotics and growth hormones. It provides numerous environmental benefits including improved soil quality, reduced pollution, and enhanced biodiversity.',
        author: 'Dr. Agriculture Expert',
        externalUrl: 'https://ieeexplore.ieee.org/document/8839014',
        difficulty: 'beginner',
        tags: ['organic', 'farming', 'basics'],
        views: 125,
      },
      {
        title: 'Crop Rotation Techniques',
        category: 'article',
        content: 'Crop rotation is a time-tested farming practice that helps maintain soil fertility and reduce pest and disease problems. Learn how to implement effective crop rotation patterns, which crops to rotate, and the benefits of this sustainable practice for your farm.',
        author: 'Farming Expert',
        externalUrl: 'https://ieeexplore.ieee.org/document/9382605',
        difficulty: 'beginner',
        tags: ['crop-rotation', 'soil-health', 'pest-management'],
        views: 98,
      },
      {
        title: 'Understanding Soil Types',
        category: 'article',
        content: 'Different soil types have different properties and suit different crops. Learn to identify clay, sandy, loamy, and other soil types. Understand how to improve each soil type for better crop yields.',
        author: 'Soil Expert',
        difficulty: 'beginner',
        tags: ['soil', 'basics', 'farming'],
        views: 142,
      },
      {
        title: 'Seed Selection and Planting Basics',
        category: 'article',
        content: 'Choosing the right seeds is crucial for a successful harvest. Learn about seed quality, hybrid vs. heirloom varieties, proper planting depth, spacing requirements, and optimal planting seasons for different crops.',
        author: 'Seed Specialist',
        difficulty: 'beginner',
        tags: ['seeds', 'planting', 'basics'],
        views: 167,
      },
      // Intermediate Articles
      {
        title: 'Water Management in Agriculture',
        category: 'article',
        content: 'Effective water management is crucial for sustainable agriculture. Learn about drip irrigation, rainwater harvesting, sprinkler systems, and other water conservation techniques. Discover how to measure water needs and implement efficient irrigation schedules.',
        author: 'Water Management Expert',
        externalUrl: 'https://ieeexplore.ieee.org/document/9382827',
        difficulty: 'intermediate',
        tags: ['water', 'irrigation', 'sustainability'],
        views: 89,
      },
      {
        title: 'Pest Control Without Pesticides',
        category: 'tutorial',
        content: 'Discover natural methods to control pests in your crops without using harmful chemicals. This comprehensive tutorial covers companion planting, biological controls, neem oil applications, trap crops, and organic pest management strategies.',
        author: 'Organic Farming Specialist',
        difficulty: 'intermediate',
        tags: ['pest-control', 'organic', 'sustainable'],
        views: 156,
      },
      {
        title: 'Composting for Better Soil',
        category: 'tutorial',
        content: 'Learn how to create nutrient-rich compost from kitchen waste and farm residues. Understand the carbon-to-nitrogen ratio, composting methods, troubleshooting common problems, and how to use compost effectively in your fields.',
        author: 'Organic Farming Specialist',
        difficulty: 'intermediate',
        tags: ['composting', 'soil-health', 'organic'],
        views: 134,
      },
      {
        title: 'Greenhouse Farming Techniques',
        category: 'article',
        content: 'Explore controlled environment agriculture through greenhouse farming. Learn about different greenhouse types, climate control, ventilation systems, and how to maximize yields in a protected environment.',
        author: 'Greenhouse Expert',
        difficulty: 'intermediate',
        tags: ['greenhouse', 'controlled-environment', 'techniques'],
        views: 178,
      },
      {
        title: 'Integrated Pest Management (IPM)',
        category: 'tutorial',
        content: 'Integrated Pest Management is a comprehensive approach combining biological, cultural, physical, and chemical tools to manage pests. Learn monitoring techniques, economic thresholds, and sustainable pest management strategies.',
        author: 'IPM Specialist',
        difficulty: 'intermediate',
        tags: ['pest-management', 'ipm', 'sustainable'],
        views: 112,
      },
      // Advanced Articles
      {
        title: 'Soil Health and Nutrient Management',
        category: 'video',
        videoUrl: 'https://www.youtube.com/watch?v=P1Jx6_vp5vA',
        content: 'Understanding soil health is the foundation of successful farming. Learn about soil testing methods, interpreting soil test results, nutrient cycles, organic matter management, pH balancing, and maintaining optimal soil fertility for sustainable agriculture.',
        author: 'Soil Scientist',
        difficulty: 'advanced',
        tags: ['soil', 'nutrients', 'fertility'],
        views: 203,
      },
      {
        title: 'Precision Agriculture and Technology',
        category: 'article',
        content: 'Explore modern farming technologies including GPS-guided equipment, drone monitoring, soil sensors, and data analytics. Learn how precision agriculture can improve efficiency, reduce waste, and increase profitability.',
        author: 'Agri-Tech Expert',
        externalUrl: 'https://ieeexplore.ieee.org/document/8466281',
        difficulty: 'advanced',
        tags: ['technology', 'precision-agriculture', 'innovation'],
        views: 145,
      },
      {
        title: 'Advanced Crop Breeding Techniques',
        category: 'article',
        content: 'Understand modern plant breeding methods, genetic improvement strategies, and how to develop crop varieties suited to specific conditions. Learn about hybridization, selection methods, and breeding for climate resilience.',
        author: 'Plant Breeder',
        externalUrl: 'https://ieeexplore.ieee.org/document/9027010',
        difficulty: 'advanced',
        tags: ['breeding', 'genetics', 'crop-improvement'],
        views: 98,
      },
      // Video Content
      {
        title: 'Step-by-Step Guide to Drip Irrigation Setup',
        category: 'video',
        videoUrl: 'https://www.youtube.com/watch?v=RijQmR1bZGA',
        content: 'Watch this comprehensive video tutorial on setting up a drip irrigation system. Learn about components, installation steps, maintenance, and how to optimize water usage for your crops.',
        author: 'Irrigation Specialist',
        difficulty: 'intermediate',
        tags: ['irrigation', 'water-management', 'video'],
        views: 234,
      },
      {
        title: 'Making Organic Fertilizer at Home',
        category: 'video',
        videoUrl: 'https://www.youtube.com/watch?v=1CC5FfCyC8Y',
        content: 'Learn to make your own organic fertilizer using farm waste, kitchen scraps, and natural ingredients. This hands-on video shows various recipes and techniques for creating nutrient-rich fertilizers.',
        author: 'Organic Farming Specialist',
        difficulty: 'beginner',
        tags: ['fertilizer', 'organic', 'diy'],
        views: 189,
      },
      // Tutorial Content
      {
        title: 'Growing Organic Vegetables: Complete Guide',
        category: 'tutorial',
        content: 'A step-by-step guide to growing organic vegetables from seed to harvest. Learn about soil preparation, planting techniques, watering schedules, organic fertilization, natural pest control, and harvesting best practices for common vegetables.',
        author: 'Organic Farming Specialist',
        externalUrl: 'https://www.youtube.com/results?search_query=growing+organic+vegetables+complete+guide',
        difficulty: 'intermediate',
        tags: ['vegetables', 'organic', 'growing'],
        views: 267,
      },
      {
        title: 'Monsoon Farming Strategies',
        category: 'tutorial',
        content: 'Learn how to prepare for and maximize yields during monsoon season. Understand crop selection, drainage management, disease prevention, and harvesting techniques specific to rainy season farming.',
        author: 'Seasonal Farming Expert',
        externalUrl: 'https://www.youtube.com/results?search_query=monsoon+farming+strategies',
        difficulty: 'intermediate',
        tags: ['monsoon', 'seasonal-farming', 'strategy'],
        views: 156,
      },
      {
        title: 'Sustainable Farming Practices',
        category: 'article',
        content: 'Explore sustainable farming methods that protect the environment while maintaining productivity. Learn about agroforestry, cover cropping, no-till farming, biodiversity conservation, and climate-smart agriculture practices.',
        author: 'Sustainability Expert',
        externalUrl: 'https://ieeexplore.ieee.org/document/9351722',
        difficulty: 'advanced',
        tags: ['sustainability', 'environment', 'farming-practices'],
        views: 178,
      },
      {
        title: 'Farm Business Management',
        category: 'article',
        content: 'Essential business skills for farmers. Learn about farm budgeting, market analysis, pricing strategies, record keeping, financial planning, and how to make your farming operation profitable and sustainable.',
        author: 'Agribusiness Consultant',
        externalUrl: 'https://ieeexplore.ieee.org/document/9340889',
        difficulty: 'intermediate',
        tags: ['business', 'management', 'profitability'],
        views: 145,
      },
      {
        title: 'Post-Harvest Management',
        category: 'tutorial',
        content: 'Learn proper techniques for handling, storing, and preserving your harvest. Understand storage conditions, packaging methods, food safety practices, and how to reduce post-harvest losses.',
        author: 'Post-Harvest Specialist',
        difficulty: 'intermediate',
        tags: ['harvest', 'storage', 'preservation'],
        views: 123,
      },
      {
        title: 'Livestock Integration in Crop Farming',
        category: 'article',
        content: 'Discover how integrating livestock with crop farming can improve soil fertility, reduce waste, and increase farm profitability. Learn about rotational grazing, manure management, and mixed farming systems.',
        author: 'Integrated Farming Expert',
        difficulty: 'advanced',
        tags: ['livestock', 'integration', 'mixed-farming'],
        views: 98,
      },
    ];

    await EducationalContent.insertMany(educationalContent);
    console.log('Created educational content');

    // Create donations
    const donations = [
      {
        donorId: createdFarmers[0]._id,
        productName: 'Surplus Tomatoes',
        quantity: 20,
        unit: 'kg',
        description: 'Extra tomatoes from our harvest. Still fresh and ready for distribution.',
        pickupLocation: 'Village Green Farm, District ABC',
        donationStatus: 'available',
      },
      {
        donorId: createdFarmers[1]._id,
        productName: 'Excess Wheat',
        quantity: 50,
        unit: 'kg',
        description: 'Wheat that exceeds our storage capacity. Good quality and ready for use.',
        pickupLocation: 'Organic Valley, District DEF',
        donationStatus: 'available',
      },
    ];

    await Donation.insertMany(donations);
    console.log('Created donations');

    console.log('\n✅ Seed data created successfully!');
    console.log('\nTest Accounts:');
    console.log('Farmer 1 - Email: farmer1@example.com, Password: password123');
    console.log('Farmer 2 - Email: farmer2@example.com, Password: password123');
    console.log('Consumer 1 - Email: consumer1@example.com, Password: password123');
    console.log('Consumer 2 - Email: consumer2@example.com, Password: password123');
    console.log('Admin - Email: admin@example.com, Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

connectDB().then(() => {
  seedData();
});

