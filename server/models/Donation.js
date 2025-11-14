const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  productName: String,
  quantity: Number,
  unit: String,
  description: String,
  pickupLocation: String,
  donationStatus: {
    type: String,
    enum: ['available', 'assigned', 'collected', 'distributed'],
    default: 'available',
  },
  ngoId: mongoose.Schema.Types.ObjectId,
  expiryDate: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Donation', donationSchema);
