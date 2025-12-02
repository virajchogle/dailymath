# DailyMath Features & Implementation Details

## Core Features

### 1. Daily Math Questions 🎯

**Implementation:**
- Questions are generated programmatically using `backend/utils/questionGenerator.js`
- Each day gets a unique question stored in MongoDB
- Questions are created on-demand when users access the app
- Covers 6 categories: Algebra, Quadratics, Triangles, Area, Volume, Geometry

**Question Types:**
- **MCQ (Multiple Choice)**: 4 options with one correct answer
- **Input**: Free-form numerical answer

**Categories:**

1. **Algebra** (Easy)
   - Linear equations: Solve for x
   - Example: "Solve for x: 5x + 3 = 23"

2. **Quadratics** (Medium)
   - Sum of roots
   - Number of real roots
   - Example: "Find the sum of roots of 2x² + 5x - 3 = 0"

3. **Triangles** (Easy)
   - Pythagorean theorem
   - Example: "Find the hypotenuse of a right triangle with legs 3 and 4"

4. **Area** (Easy)
   - Circles, rectangles, triangles
   - Example: "What is the area of a circle with radius 5?"

5. **Volume** (Medium)
   - Cubes, spheres, cylinders
   - Example: "What is the volume of a sphere with radius 3?"

### 2. Points System 🏆

**Scoring Algorithm:**
```
1st attempt correct: 100% of max points (100 pts)
2nd attempt correct: 80% of max points (80 pts)
3rd attempt correct: 60% of max points (60 pts)
4th attempt correct: 40% of max points (40 pts)
5th+ attempt correct: 20% of max points (20 pts)
```

**Implementation:**
- Points calculated in `backend/routes/submissions.js`
- Each wrong answer reduces potential points
- Users get up to 5 attempts per question
- Points added to user's total immediately upon correct answer

### 3. Streak Tracking 🔥

**Streak Rules:**
- Solve a question on consecutive days to build streak
- Missing a day breaks the streak
- Streak resets to 1 (not 0) after a break
- Longest streak is tracked separately

**Implementation:**
- Streak calculated based on `lastActiveDate` field
- Compares current date with last active date
- If yesterday or today: continue streak
- If older: reset to 1
- Updates on first correct answer of the day

### 4. Leaderboard 🥇

**Ranking System:**
- Primary sort: Total points (descending)
- Secondary sort: Current streak (descending)
- Shows top 100 users
- Current user's rank always visible

**Features:**
- Medal icons for top 3 users
- Highlights current user's entry
- Shows username, points, and current streak
- Real-time updates as users earn points

### 5. Authentication 🔒

**Security Features:**
- Password hashing with bcryptjs (10 salt rounds)
- JWT tokens with 7-day expiration
- Protected API routes with middleware
- Token stored in localStorage
- Automatic token inclusion in requests

**Validation:**
- Username: 3-20 characters
- Email: Valid email format
- Password: Minimum 6 characters

### 6. User Profile 👤

**Statistics Tracked:**
- Total points earned
- Current streak
- Longest streak ever
- Total questions answered
- Weekly activity
- Global rank
- Account creation date
- Last active date

**Achievements:**
- Week Warrior: 7+ day streak
- Dedicated: 10+ questions solved
- Point Master: 500+ points
- Top 10: Rank in top 10

### 7. Mobile-First Design 📱

**Mobile Optimizations:**
- Responsive layout (320px - 1920px)
- Touch-optimized buttons (min 44x44px)
- Bottom navigation bar on mobile
- No hover states on mobile (uses active states)
- Large, readable fonts (base 16px)
- No horizontal scrolling
- Fast tap interactions (touch-manipulation CSS)
- Viewport optimized for mobile browsers

**Desktop Enhancements:**
- Top navigation bar
- Sidebar layout on larger screens
- Hover effects
- Wider content areas

### 8. Submission History 📊

**Features:**
- View last 30 submissions
- See question details
- View attempts made
- Track points earned
- Filter by category
- Sort by date

## Technical Implementation

### Backend Architecture

```
backend/
├── models/           # Mongoose schemas
│   ├── User.js      # User data & authentication
│   ├── Question.js  # Daily questions
│   └── Submission.js # User answers & attempts
├── routes/          # API endpoints
│   ├── auth.js      # Login/register/me
│   ├── questions.js # Get today's question
│   ├── submissions.js # Submit answers
│   ├── leaderboard.js # Rankings
│   └── user.js      # Profile & stats
├── middleware/      # Authentication
│   └── auth.js      # JWT verification
└── utils/           # Helpers
    └── questionGenerator.js # Math question generator
```

### Frontend Architecture

```
frontend/src/
├── components/      # Reusable components
│   └── Layout.tsx   # Main layout with nav
├── context/         # React Context
│   └── AuthContext.tsx # Auth state management
├── pages/           # Route pages
│   ├── Login.tsx    # Login page
│   ├── Register.tsx # Registration page
│   ├── Home.tsx     # Daily question
│   ├── Leaderboard.tsx # Rankings
│   └── Profile.tsx  # User profile
└── App.tsx          # Main app with routing
```

### Database Schema

**Users:**
```javascript
{
  username: String,
  email: String,
  password: String (hashed),
  totalPoints: Number,
  currentStreak: Number,
  longestStreak: Number,
  lastActiveDate: Date,
  createdAt: Date
}
```

**Questions:**
```javascript
{
  date: String (YYYY-MM-DD),
  category: String,
  difficulty: String,
  questionText: String,
  type: String (mcq/input),
  options: [String],
  correctAnswer: String,
  explanation: String,
  maxPoints: Number
}
```

**Submissions:**
```javascript
{
  user: ObjectId,
  question: ObjectId,
  questionDate: String,
  attempts: [{
    answer: String,
    isCorrect: Boolean,
    timestamp: Date
  }],
  isCompleted: Boolean,
  pointsEarned: Number
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login to account
- `GET /api/auth/me` - Get current user info

### Questions
- `GET /api/questions/today` - Get today's question
- `POST /api/questions/generate/:date` - Generate question (admin)

### Submissions
- `POST /api/submissions/submit` - Submit an answer
- `GET /api/submissions/history` - Get user's history

### Leaderboard
- `GET /api/leaderboard?limit=100` - Get top users

### User
- `GET /api/user/profile` - Get profile with stats

## Future Enhancement Ideas

1. **Social Features:**
   - Friend system
   - Challenge friends
   - Share results on social media

2. **More Question Types:**
   - Calculus problems
   - Statistics questions
   - Word problems
   - Multi-step problems

3. **Gamification:**
   - Badges and achievements
   - Difficulty levels
   - Daily challenges with bonus points
   - Monthly competitions

4. **Learning Features:**
   - Hints system (costs points)
   - Video explanations
   - Related problems
   - Topic categories

5. **Analytics:**
   - User progress charts
   - Strength/weakness analysis
   - Time spent per question
   - Success rate by category

6. **Customization:**
   - Dark mode
   - Choose preferred categories
   - Difficulty preferences
   - Notification settings

7. **Premium Features:**
   - Ad-free experience
   - Unlimited attempts
   - Access to old questions
   - Detailed analytics

## Performance Considerations

1. **Backend:**
   - Database indexes on frequently queried fields
   - Caching for leaderboard data
   - Rate limiting to prevent abuse

2. **Frontend:**
   - Lazy loading for routes
   - Image optimization
   - Code splitting
   - Service worker for offline support

3. **Database:**
   - Compound indexes for complex queries
   - TTL indexes for temporary data
   - Aggregation pipelines for statistics

## Security Best Practices

1. **Authentication:**
   - Secure password hashing
   - JWT tokens with expiration
   - HTTP-only cookies (optional upgrade)
   - CSRF protection

2. **API:**
   - Input validation
   - Rate limiting
   - CORS configuration
   - SQL injection prevention (using Mongoose)

3. **Data:**
   - Never expose passwords
   - Sanitize user input
   - Validate all data types
   - Use environment variables for secrets

---

This document provides a comprehensive overview of all features and their implementation details. Refer to the code for specific implementation details.

