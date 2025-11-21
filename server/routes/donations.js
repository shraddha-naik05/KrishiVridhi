const express = require('express');
const { body, validationResult } = require('express-validator');
const Donation = require('../models/Donation');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
  }
  next();
};

const donationValidators = [
  body('productName').trim().notEmpty().withMessage('Product name is required'),
  body('quantity').isFloat({ gt: 0 }).withMessage('Quantity must be greater than 0'),
  body('unit').trim().notEmpty().withMessage('Unit is required'),
  body('description').optional().trim(),
  body('pickupLocation').trim().notEmpty().withMessage('Pickup location is required'),
];

router.post('/', auth, authorize('farmer'), donationValidators, handleValidation, async (req, res) => {
  try {
    const donation = new Donation({ ...req.body, donorId: req.userId });
    await donation.save();
    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const donations = await Donation.find({ donationStatus: 'available' })
      .populate('donorId', 'name phone address')
      .sort({ createdAt: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's donations
router.get('/my-donations', auth, async (req, res) => {
  try {
    const donations = await Donation.find({ donorId: req.userId }).populate('donorId', 'name phone');
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Claim donation (consumer can claim available donations)
router.put('/:id/claim', auth, authorize('consumer'), async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    if (donation.donationStatus !== 'available') {
      return res.status(400).json({ message: 'Donation is not available' });
    }

    donation.donationStatus = 'assigned';
    donation.ngoId = req.userId; // In real app, this would be an NGO ID
    await donation.save();
    await donation.populate('donorId', 'name phone');
    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id/assign', auth, authorize('admin'), async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(req.params.id, { ngoId: req.body.ngoId, donationStatus: 'assigned' }, { new: true });
    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update donation status
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const donation = await Donation.findById(req.params.id);
    
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    // Only donor or admin can update status
    if (donation.donorId.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    donation.donationStatus = status;
    await donation.save();
    await donation.populate('donorId', 'name phone');
    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
