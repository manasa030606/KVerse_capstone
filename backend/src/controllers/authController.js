// FILE: backend/src/controllers/authController.js

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { awardPoints } = require('../utils/points');

exports.register = async (req, res) => {
  try {
    const { email, username, displayName, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ 
        message: 'User with this email or username already exists' 
      });
    }

    // Create user
    const user = new User({
      email,
      username,
      displayName,
      password
    });

    await user.save();

    // Award registration points
    await awardPoints(user._id, 'register', 50);

    // Generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE
    });

    res.status(201).json({
      token,
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
        displayName: user.displayName,
        profilePicUrl: user.profilePicUrl,
        points: user.points
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check login streak
    const today = new Date().setHours(0, 0, 0, 0);
    const lastLogin = user.lastLoginDate ? new Date(user.lastLoginDate).setHours(0, 0, 0, 0) : null;
    const oneDayMs = 24 * 60 * 60 * 1000;

    if (lastLogin && (today - lastLogin) === oneDayMs) {
      user.loginStreak += 1;
      await awardPoints(user._id, 'daily_login', 5 * user.loginStreak);
    } else if (!lastLogin || (today - lastLogin) > oneDayMs) {
      user.loginStreak = 1;
      await awardPoints(user._id, 'daily_login', 5);
    }

    user.lastLoginDate = new Date();
    await user.save();

    // Generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE
    });

    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
        displayName: user.displayName,
        profilePicUrl: user.profilePicUrl,
        points: user.points,
        level: user.level,
        loginStreak: user.loginStreak
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
