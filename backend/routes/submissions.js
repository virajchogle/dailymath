const express = require('express');
const router = express.Router();
const Question = require('../models/Question');
const Submission = require('../models/Submission');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Calculate points based on attempts
function calculatePoints(maxPoints, attemptNumber) {
  // 100% for first attempt, 80% for second, 60% for third, 40% for fourth, 20% for fifth+
  const multipliers = [1.0, 0.8, 0.6, 0.4, 0.2];
  const multiplier = attemptNumber <= 5 ? multipliers[attemptNumber - 1] : 0.2;
  return Math.floor(maxPoints * multiplier);
}

// Update user streak
async function updateStreak(user, questionDate) {
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  const lastActive = user.lastActiveDate ? 
    new Date(user.lastActiveDate).toISOString().split('T')[0] : null;

  if (lastActive === today) {
    // Already counted for today, no change to streak
    return;
  } else if (!lastActive || lastActive === yesterday) {
    // Continue streak
    user.currentStreak += 1;
    if (user.currentStreak > user.longestStreak) {
      user.longestStreak = user.currentStreak;
    }
  } else {
    // Streak broken
    user.currentStreak = 1;
  }
  
  user.lastActiveDate = new Date();
  await user.save();
}

// Submit an answer
router.post('/submit', auth, async (req, res) => {
  try {
    const { answer } = req.body;
    const today = new Date().toISOString().split('T')[0];

    if (!answer) {
      return res.status(400).json({ error: 'Answer is required' });
    }

    // Get today's question
    const question = await Question.findOne({ date: today });
    if (!question) {
      return res.status(404).json({ error: 'No question available for today' });
    }

    // Find or create submission
    let submission = await Submission.findOne({
      user: req.userId,
      questionDate: today
    });

    if (!submission) {
      submission = new Submission({
        user: req.userId,
        question: question._id,
        questionDate: today,
        attempts: []
      });
    }

    // Check if already completed
    if (submission.isCompleted) {
      return res.status(400).json({ 
        error: 'You have already completed today\'s question',
        isCorrect: true,
        pointsEarned: submission.pointsEarned
      });
    }

    // Normalize answers for comparison
    const normalizedAnswer = answer.toString().trim().toLowerCase();
    const normalizedCorrect = question.correctAnswer.toString().trim().toLowerCase();
    const isCorrect = normalizedAnswer === normalizedCorrect;

    // Add attempt
    submission.attempts.push({
      answer: answer.toString(),
      isCorrect
    });

    // If correct, mark as completed and calculate points
    if (isCorrect) {
      submission.isCompleted = true;
      const pointsEarned = calculatePoints(question.maxPoints, submission.attempts.length);
      submission.pointsEarned = pointsEarned;

      // Update user points and streak
      const user = await User.findById(req.userId);
      user.totalPoints += pointsEarned;
      await updateStreak(user, today);
      await user.save();

      await submission.save();

      return res.json({
        isCorrect: true,
        pointsEarned,
        attempts: submission.attempts.length,
        explanation: question.explanation,
        correctAnswer: question.correctAnswer,
        currentStreak: user.currentStreak,
        totalPoints: user.totalPoints
      });
    } else {
      await submission.save();

      return res.json({
        isCorrect: false,
        attempts: submission.attempts.length,
        message: 'Incorrect answer. Try again!'
      });
    }
  } catch (error) {
    console.error('Submit answer error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user's submission history
router.get('/history', auth, async (req, res) => {
  try {
    const submissions = await Submission.find({ user: req.userId })
      .populate('question', 'date category difficulty questionText')
      .sort({ createdAt: -1 })
      .limit(30);

    res.json(submissions);
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

