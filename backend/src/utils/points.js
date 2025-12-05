// FILE: backend/src/utils/points.js

const User = require('../models/User');

const POINT_VALUES = {
  register: 50,
  create_post: 10,
  create_post_with_media: 15,
  like: 2,
  comment: 2,
  challenge_submission: 20,
  challenge_win: 150,
  game_win: 30,
  daily_login: 5
};

exports.awardPoints = async (userId, action, customPoints = null) => {
  try {
    const points = customPoints || POINT_VALUES[action] || 0;
    const user = await User.findById(userId);
    
    if (!user) return;

    user.points += points;
    
    // Level up logic
    const newLevel = Math.floor(user.points / 500) + 1;
    if (newLevel > user.level) {
      user.level = newLevel;
      // Award level up badge
      user.badges.push(`level_${newLevel}`);
    }

    await user.save();
    return user;
  } catch (error) {
    console.error('Error awarding points:', error);
  }
};

exports.POINT_VALUES = POINT_VALUES;