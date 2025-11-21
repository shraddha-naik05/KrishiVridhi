const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['tutorial', 'article', 'video', 'resource'],
    required: true,
  },
  content: String,
  author: String,
  thumbnail: String,
  videoUrl: String,
  externalUrl: String,
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
  },
  tags: [String],
  views: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('EducationalContent', contentSchema);
