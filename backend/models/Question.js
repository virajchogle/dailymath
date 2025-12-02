const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true,
    unique: true, // One question per day
    index: true
  },
  category: {
    type: String,
    required: true,
    enum: ['algebra', 'geometry', 'quadratics', 'area', 'volume', 'triangles']
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  questionText: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['mcq', 'input'],
    required: true
  },
  options: [{
    type: String
  }],
  correctAnswer: {
    type: String,
    required: true
  },
  explanation: {
    type: String
  },
  maxPoints: {
    type: Number,
    default: 100
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Question', questionSchema);

