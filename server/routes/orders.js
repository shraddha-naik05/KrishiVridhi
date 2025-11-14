const express = require('express');
const Order = require('../models/Order');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, authorize('consumer'), async (req, res) => {
  try {
    const order = new Order({ ...req.body, consumerId: req.userId });
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/consumer/:id', auth, async (req, res) => {
  try {
    const orders = await Order.find({ consumerId: req.userId }).populate('farmerId', 'name phone');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/farmer/:id', auth, authorize('farmer'), async (req, res) => {
  try {
    const orders = await Order.find({ farmerId: req.userId });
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
