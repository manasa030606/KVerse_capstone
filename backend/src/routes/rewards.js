// FILE: backend/src/routes/rewards.js

const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Reward = require('../models/Reward');
const User = require('../models/User');

// Get all rewards
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category, isActive: true } : { isActive: true };
    
    const rewards = await Reward.find(query).sort({ costPoints: 1 });
    res.json(rewards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Redeem reward
router.post('/:id/redeem', auth, async (req, res) => {
  try {
    const reward = await Reward.findById(req.params.id);
    const user = await User.findById(req.userId);

    if (!reward || !reward.isRedeemable) {
      return res.status(404).json({ message: 'Reward not available' });
    }

    if (user.points < reward.costPoints) {
      return res.status(400).json({ message: 'Insufficient points' });
    }

    if (reward.inventory === 0) {
      return res.status(400).json({ message: 'Reward out of stock' });
    }

    // Deduct points
    user.points -= reward.costPoints;

    // Update inventory
    if (reward.inventory > 0) {
      reward.inventory -= 1;
      await reward.save();
    }

    // Add reward to user's collection (if virtual)
    if (reward.type === 'badge' || reward.type === 'theme') {
      user.badges.push(reward.title);
    }

    await user.save();

    res.json({ message: 'Reward redeemed successfully', newPoints: user.points });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;