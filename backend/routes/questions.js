const express = require('express');
const router = express.Router();
const Question = require('../models/Question');
const Submission = require('../models/Submission');
const auth = require('../middleware/auth');
const { generateDailyQuestion } = require('../utils/questionGenerator');

// Get today's question
router.get('/today', auth, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    
    let question = await Question.findOne({ date: today });
    
    // If no question exists for today, generate one
    if (!question) {
      const generatedQuestion = generateDailyQuestion();
      question = new Question({
        date: today,
        ...generatedQuestion
      });
      await question.save();
    }

    // Check if user has already attempted this question
    const submission = await Submission.findOne({
      user: req.userId,
      questionDate: today
    });

    // Don't send the correct answer to the client
    const questionResponse = {
      id: question._id,
      date: question.date,
      category: question.category,
      difficulty: question.difficulty,
      questionText: question.questionText,
      type: question.type,
      options: question.options,
      maxPoints: question.maxPoints,
      userAttempts: submission ? submission.attempts.length : 0,
      isCompleted: submission ? submission.isCompleted : false,
      pointsEarned: submission ? submission.pointsEarned : 0
    };

    // If completed, include the explanation
    if (submission?.isCompleted) {
      questionResponse.explanation = question.explanation;
      questionResponse.correctAnswer = question.correctAnswer;
    }

    res.json(questionResponse);
  } catch (error) {
    console.error('Get today question error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Generate question for a specific date (admin/testing purpose)
router.post('/generate/:date', async (req, res) => {
  try {
    const { date } = req.params;
    
    // Check if question already exists
    const existing = await Question.findOne({ date });
    if (existing) {
      return res.status(400).json({ error: 'Question already exists for this date' });
    }

    const generatedQuestion = generateDailyQuestion();
    const question = new Question({
      date,
      ...generatedQuestion
    });
    await question.save();

    res.status(201).json({
      message: 'Question generated successfully',
      question: {
        id: question._id,
        date: question.date,
        category: question.category,
        difficulty: question.difficulty,
        questionText: question.questionText,
        type: question.type
      }
    });
  } catch (error) {
    console.error('Generate question error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

