// FILE: backend/src/models/GameResult.js

const mongoose = require('mongoose');

const gameResultSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  gameType: {
    type: String,
    enum: ['lyrics', 'guess_song'],
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  pointsEarned: {
    type: Number,
    required: true
  },
  correctAnswers: {
    type: Number,
    default: 0
  },
  totalQuestions: {
    type: Number,
    default: 0
  },
  timeSpent: {
    type: Number // in seconds
  }
}, { timestamps: true });

module.exports = mongoose.model('GameResult', gameResultSchema);