const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, authorize('consumer'), async (req, res) => {
  try {
    const { farmerId, products, deliveryAddress } = req.body;
    
    if (!farmerId || !products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: 'Invalid order data' });
    }

    // Calculate total amount
    let totalAmount = 0;
    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product || !product.isAvailable) {
        return res.status(400).json({ message: `Product ${item.productId} not available` });
      }
      if (item.quantity > product.quantity) {
        return res.status(400).json({ message: `Insufficient stock for product ${product.name}` });
      }
      totalAmount += product.price * item.quantity;
    }

    const order = new Order({
      consumerId: req.userId,
      farmerId,
      products: products.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      })),
      totalAmount,
      deliveryAddress,
      orderStatus: 'pending',
      paymentStatus: 'pending',
    });

    await order.save();
    const populatedOrder = await Order.findById(order._id)
      .populate('products.productId')
      .populate('farmerId', 'name phone')
      .populate('consumerId', 'name phone');
    res.status(201).json(populatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/consumer/:id', auth, async (req, res) => {
  try {
    const orders = await Order.find({ consumerId: req.userId })
      .populate('farmerId', 'name phone address')
      .populate('products.productId')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single order
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user has access to this order
    const consumerId = order.consumerId.toString();
    const farmerId = order.farmerId.toString();
    
    if (consumerId !== req.userId && farmerId !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    // Populate after authorization check
    await order.populate('farmerId', 'name phone address');
    await order.populate('consumerId', 'name phone');
    await order.populate('products.productId');

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// List orders for logged-in farmer
router.get('/farmer/me', auth, authorize('farmer'), async (req, res) => {
  try {
    const orders = await Order.find({ farmerId: req.userId })
      .populate('consumerId', 'name phone address')
      .populate('products.productId', 'name price unit')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/farmer/:id', auth, authorize('farmer'), async (req, res) => {
  try {
    const orders = await Order.find({ farmerId: req.params.id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id/status', auth, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { orderStatus: req.body.status, updatedAt: new Date() }, { new: true });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
