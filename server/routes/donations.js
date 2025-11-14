const express = require('express');
const Donation = require('../models/Donation');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, authorize('farmer'), async (req, res) => {
  try {
    const donation = new Donation({ ...req.body, donorId: req.userId });
    await donation.save();
    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find({ donationStatus: 'available' }).populate('donorId', 'name phone location');
    res.json(donations);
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

module.exports = router;
