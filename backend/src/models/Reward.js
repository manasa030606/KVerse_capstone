// FILE: backend/src/models/Reward.js

const mongoose = require('mongoose');

const rewardSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['badge', 'theme', 'sticker', 'discount', 'merchandise'],
    required: true
  },
  costPoints: {
    type: Number,
    required: true
  },
  imageUrl: {
    type: String
  },
  isRedeemable: {
    type: Boolean,
    default: true
  },
  inventory: {
    type: Number,
    default: -1 // -1 means unlimited
  },
  category: {
    type: String,
    enum: ['virtual', 'physical'],
    default: 'virtual'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Reward', rewardSchema);