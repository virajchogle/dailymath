import { useState, useEffect } from 'react';
import { Flame, Trophy, Calendar, CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface Question {
  id: string;
  date: string;
  category: string;
  difficulty: string;
  questionText: string;
  type: 'mcq' | 'input';
  options?: string[];
  maxPoints: number;
  userAttempts: number;
  isCompleted: boolean;
  pointsEarned: number;
  explanation?: string;
  correctAnswer?: string;
}

export default function Home() {
  const { user, updateUser } = useAuth();
  const [question, setQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
    points?: number;
  } | null>(null);

  useEffect(() => {
    fetchTodayQuestion();
  }, []);

  const fetchTodayQuestion = async () => {
    try {
      const response = await axios.get('/questions/today');
      setQuestion(response.data);
    } catch (error) {
      console.error('Error fetching question:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) return;

    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await axios.post('/submissions/submit', { answer });
      
      if (response.data.isCorrect) {
        setFeedback({
          type: 'success',
          message: `Correct! You earned ${response.data.pointsEarned} points! 🎉`,
          points: response.data.pointsEarned
        });
        
        // Update user stats
        updateUser({
          totalPoints: response.data.totalPoints,
          currentStreak: response.data.currentStreak
        });

        // Update question state
        setQuestion(prev => prev ? {
          ...prev,
          isCompleted: true,
          pointsEarned: response.data.pointsEarned,
          explanation: response.data.explanation,
          correctAnswer: response.data.correctAnswer
        } : null);
      } else {
        setFeedback({
          type: 'error',
          message: `Incorrect. You have ${5 - response.data.attempts} attempts remaining.`
        });
        
        setQuestion(prev => prev ? {
          ...prev,
          userAttempts: response.data.attempts
        } : null);
        
        setAnswer('');
      }
    } catch (error: any) {
      setFeedback({
        type: 'error',
        message: error.response?.data?.error || 'Something went wrong. Please try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const getCategoryEmoji = (category: string) => {
    const emojis: { [key: string]: string } = {
      algebra: '🔢',
      geometry: '📐',
      quadratics: '📊',
      area: '📏',
      volume: '📦',
      triangles: '🔺'
    };
    return emojis[category] || '🧮';
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors: { [key: string]: string } = {
      easy: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      hard: 'bg-red-100 text-red-800'
    };
    return colors[difficulty] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="card text-center p-4">
          <Flame className="text-orange-500 mx-auto mb-2" size={24} />
          <div className="text-2xl font-bold">{user?.currentStreak || 0}</div>
          <div className="text-xs text-gray-600">Day Streak</div>
        </div>
        <div className="card text-center p-4">
          <Trophy className="text-yellow-500 mx-auto mb-2" size={24} />
          <div className="text-2xl font-bold">{user?.totalPoints || 0}</div>
          <div className="text-xs text-gray-600">Total Points</div>
        </div>
        <div className="card text-center p-4">
          <Calendar className="text-blue-500 mx-auto mb-2" size={24} />
          <div className="text-2xl font-bold">{user?.longestStreak || 0}</div>
          <div className="text-xs text-gray-600">Best Streak</div>
        </div>
      </div>

      {/* Question Card */}
      {question && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">{getCategoryEmoji(question.category)}</span>
              <div>
                <h2 className="text-lg font-semibold capitalize">{question.category}</h2>
                <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(question.difficulty)}`}>
                  {question.difficulty}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Max Points</div>
              <div className="text-xl font-bold text-primary-600">{question.maxPoints}</div>
            </div>
          </div>

          <div className="bg-primary-50 rounded-lg p-4 mb-6">
            <p className="text-lg font-medium text-gray-900">{question.questionText}</p>
          </div>

          {!question.isCompleted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {question.type === 'mcq' && question.options ? (
                <div className="space-y-2">
                  {question.options.map((option, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setAnswer(option)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        answer === option
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300'
                      }`}
                    >
                      <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
                    </button>
                  ))}
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Answer
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Enter your answer..."
                    disabled={submitting}
                  />
                </div>
              )}

              {feedback && (
                <div
                  className={`p-4 rounded-lg flex items-start space-x-3 ${
                    feedback.type === 'success'
                      ? 'bg-green-50 border border-green-200'
                      : 'bg-red-50 border border-red-200'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                  ) : (
                    <XCircle className="text-red-600 flex-shrink-0" size={24} />
                  )}
                  <p
                    className={
                      feedback.type === 'success' ? 'text-green-800' : 'text-red-800'
                    }
                  >
                    {feedback.message}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={!answer || submitting || question.userAttempts >= 5}
                className="w-full btn-primary"
              >
                {submitting ? 'Submitting...' : 'Submit Answer'}
              </button>

              <div className="text-sm text-gray-600 text-center">
                Attempts: {question.userAttempts}/5 • Points decrease with each attempt
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start space-x-3">
                <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                <div>
                  <p className="text-green-800 font-semibold">
                    Completed! You earned {question.pointsEarned} points!
                  </p>
                  <p className="text-green-700 text-sm mt-1">
                    Correct answer: {question.correctAnswer}
                  </p>
                </div>
              </div>

              {question.explanation && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start space-x-3">
                  <Lightbulb className="text-blue-600 flex-shrink-0" size={24} />
                  <div>
                    <p className="text-blue-800 font-semibold mb-1">Explanation</p>
                    <p className="text-blue-700 text-sm">{question.explanation}</p>
                  </div>
                </div>
              )}

              <div className="text-center text-gray-600 py-4">
                Come back tomorrow for a new challenge! 🚀
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

