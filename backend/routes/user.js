const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Submission = require('../models/Submission');
const auth = require('../middleware/auth');

// Get user profile and stats
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    
    // Get total questions answered
    const totalAnswered = await Submission.countDocuments({
      user: req.userId,
      isCompleted: true
    });

    // Get this week's stats
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const weeklyAnswered = await Submission.countDocuments({
      user: req.userId,
      isCompleted: true,
      createdAt: { $gte: oneWeekAgo }
    });

    // Calculate user rank
    const rank = await User.countDocuments({ totalPoints: { $gt: user.totalPoints } }) + 1;

    res.json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        totalPoints: user.totalPoints,
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        lastActiveDate: user.lastActiveDate,
        createdAt: user.createdAt
      },
      stats: {
        totalAnswered,
        weeklyAnswered,
        rank
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

