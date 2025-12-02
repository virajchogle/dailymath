const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get top users by points
router.get('/', auth, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    
    const topUsers = await User.find()
      .select('username totalPoints currentStreak longestStreak')
      .sort({ totalPoints: -1, currentStreak: -1 })
      .limit(limit);

    // Find current user's rank
    const currentUserPoints = req.user.totalPoints;
    const rank = await User.countDocuments({ totalPoints: { $gt: currentUserPoints } }) + 1;

    res.json({
      leaderboard: topUsers.map((user, index) => ({
        rank: index + 1,
        username: user.username,
        totalPoints: user.totalPoints,
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        isCurrentUser: user._id.toString() === req.userId
      })),
      currentUserRank: rank
    });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

