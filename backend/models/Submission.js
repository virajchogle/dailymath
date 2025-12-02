const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  question: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question',
    required: true
  },
  questionDate: {
    type: String,
    required: true
  },
  attempts: [{
    answer: String,
    isCorrect: Boolean,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  isCompleted: {
    type: Boolean,
    default: false
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Compound index to ensure one submission per user per question
submissionSchema.index({ user: 1, questionDate: 1 }, { unique: true });

module.exports = mongoose.model('Submission', submissionSchema);

