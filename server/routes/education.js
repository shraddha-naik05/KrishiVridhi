const express = require('express');
const EducationalContent = require('../models/EducationalContent');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, authorize('admin'), async (req, res) => {
  try {
    const content = new EducationalContent(req.body);
    await content.save();
    res.status(201).json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const content = await EducationalContent.find();
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const content = await EducationalContent.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true });
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
