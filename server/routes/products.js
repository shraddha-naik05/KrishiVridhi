const express = require('express');
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const { auth, authorize } = require('../middleware/auth');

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
    const product = new Product({ ...req.body, farmerId: req.userId });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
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

module.exports = router;
