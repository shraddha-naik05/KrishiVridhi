const express = require('express');
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const { auth, authorize } = require('../middleware/auth');
const { getProductImagePath } = require('../utils/productImageHelper');

const router = express.Router();

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
  }
  next();
};

const productValidators = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0'),
  body('quantity').isInt({ min: 0 }).withMessage('Quantity must be zero or more'),
  body('unit').optional().trim(),
  body('description').optional().trim(),
  body('images').optional().isArray().withMessage('Images must be an array'),
];

const productUpdateValidators = [
  body('name').optional().trim().notEmpty(),
  body('category').optional().trim().notEmpty(),
  body('price').optional().isFloat({ gt: 0 }),
  body('quantity').optional().isInt({ min: 0 }),
  body('unit').optional().trim(),
  body('description').optional().trim(),
  body('images').optional().isArray(),
];

router.post('/', auth, authorize('farmer'), productValidators, handleValidation, async (req, res) => {
  try {
    // Always generate image URL based on product name for consistent images
    let images = req.body.images || [];
    
    // Extract main product word from name
    const name = (req.body.name || '').toString().trim().toLowerCase();
    const category = (req.body.category || '').toString().trim().toLowerCase();
    const normalizedName = name.replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim();
    const nameWords = normalizedName.split(' ');
    const commonPrefixes = ['fresh', 'organic', 'sweet', 'ripe', 'green', 'red', 'yellow', 'bell'];
    const significantWords = nameWords.filter(w => w.length > 2 && !commonPrefixes.includes(w));
    const mainProductWord = significantWords.length > 0 
      ? significantWords[significantWords.length - 1] 
      : nameWords[nameWords.length - 1] || name || 'produce';
    
    // Generate LoremFlickr URL (keyword-based, reliable)
    const query = mainProductWord + (category ? ',' + category : '');
    const imageUrl = `https://loremflickr.com/600/600/${query}`;
    
    // Use provided image if it's a valid URL, otherwise use generated one
    if (images.length > 0 && images[0] && (images[0].includes('http://') || images[0].includes('https://'))) {
      // Keep the provided URL if it's valid
      images = [images[0]];
    } else {
      // Always use generated image URL
      images = [imageUrl];
    }
    
    const product = new Product({ ...req.body, images, farmerId: req.userId });
    await product.save();
    
    // Return populated farmer info to client
    const populated = await Product.findById(product._id).populate('farmerId', 'name phone');
    res.status(201).json(populated);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ isAvailable: true }).populate('farmerId', 'name phone location');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('farmerId');
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', auth, authorize('farmer'), productUpdateValidators, handleValidation, async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, farmerId: req.userId });
    if (!product) {
      return res.status(404).json({ message: 'Product not found or unauthorized' });
    }
    Object.assign(product, req.body);
    await product.save();
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', auth, authorize('farmer'), async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, farmerId: req.userId });
    if (!product) {
      return res.status(404).json({ message: 'Product not found or unauthorized' });
    }
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get farmer's products
router.get('/farmer/my-products', auth, authorize('farmer'), async (req, res) => {
  try {
    const products = await Product.find({ farmerId: req.userId }).populate('farmerId', 'name phone');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// NOTE: keep specific routes above the catch-all '/:id' route to avoid shadowing

module.exports = router;
