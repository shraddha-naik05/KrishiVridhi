const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, authorize('consumer'), async (req, res) => {
  try {
    const { products, deliveryAddress } = req.body;
    
    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: 'Invalid order data' });
    }

    // Get farmerId from first product
    const firstProduct = await Product.findById(products[0].productId);
    if (!firstProduct) {
      return res.status(400).json({ message: 'Product not found' });
    }
    const farmerId = firstProduct.farmerId;

    // Verify all products belong to the same farmer
    let totalAmount = 0;
    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product || !product.isAvailable) {
        return res.status(400).json({ message: `Product ${item.productId} not available` });
      }
      if (product.farmerId.toString() !== farmerId.toString()) {
        return res.status(400).json({ message: 'All products must be from the same farmer' });
      }
      if (item.quantity > product.quantity) {
        return res.status(400).json({ message: `Insufficient stock for product ${product.name}` });
      }
      // Attach snapshot fields to use in order document
      try {
        item._snapshotName = product.name || '';
        const dbImg = (product.images && product.images.length > 0 && product.images[0])
          ? (product.images[0].startsWith('/') ? product.images[0] : `/${product.images[0]}`)
          : '';
        item._snapshotImage = dbImg;
      } catch (e) {
        item._snapshotName = '';
        item._snapshotImage = '';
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
        name: (item._snapshotName || ''),
        image: (item._snapshotImage || ''),
      })),
      totalAmount,
      deliveryAddress: deliveryAddress || 'Address not provided',
      orderStatus: 'pending',
      paymentStatus: 'pending',
    });

    await order.save();
    const populatedOrder = await Order.findById(order._id)
      .populate('products.productId', 'name images price unit')
      .populate('farmerId', 'name phone')
      .populate('consumerId', 'name phone');
    res.status(201).json(populatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/consumer/:id', auth, async (req, res) => {
  try {
    // Verify user can only access their own orders
    if (req.params.id !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    
    const orders = await Order.find({ consumerId: req.params.id })
      .populate('farmerId', 'name phone address')
      .populate('products.productId', 'name images price unit')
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
    await order.populate('products.productId', 'name images price unit');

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
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // Only farmer or admin can update order status
    if (order.farmerId.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    
    order.orderStatus = req.body.status;
    order.updatedAt = new Date();
    await order.save();
    
    const populatedOrder = await Order.findById(order._id)
      .populate('products.productId')
      .populate('farmerId', 'name phone')
      .populate('consumerId', 'name phone');
    res.json(populatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
