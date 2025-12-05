// FILE: backend/src/models/Submission.js

const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  challenge: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Challenge',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  mediaUrl: {
    type: String,
    required: true
  },
  mediaType: {
    type: String,
    enum: ['image', 'video'],
    required: true
  },
  caption: {
    type: String
  },
  votes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  votesCount: {
    type: Number,
    default: 0
  },
  isWinner: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);
