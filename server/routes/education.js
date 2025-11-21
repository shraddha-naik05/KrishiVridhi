const express = require('express');
const { body, validationResult } = require('express-validator');
const EducationalContent = require('../models/EducationalContent');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
  }
  next();
};

const contentValidators = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('category')
    .isIn(['tutorial', 'article', 'video', 'resource'])
    .withMessage('Category must be tutorial, article, video, or resource'),
  body('content').optional().trim(),
  body('author').optional().trim(),
  body('thumbnail').optional().isURL().withMessage('Thumbnail must be a valid URL'),
  body('videoUrl').optional().isURL().withMessage('Video URL must be valid'),
  body('externalUrl').optional().isURL().withMessage('External URL must be valid'),
  body('difficulty')
    .optional()
    .isIn(['beginner', 'intermediate', 'advanced'])
    .withMessage('Difficulty must be beginner, intermediate, or advanced'),
  body('tags').optional().isArray().withMessage('Tags must be an array of strings'),
];

router.post('/', auth, authorize('admin'), contentValidators, handleValidation, async (req, res) => {
  try {
    const content = new EducationalContent(req.body);
    await content.save();
    res.status(201).json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const content = await EducationalContent.find().sort({ createdAt: -1 });
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const content = await EducationalContent.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
