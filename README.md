# DailyMath 🧮

A daily math challenge web app where users can solve a new math problem every day, track their progress, compete on leaderboards, and maintain streaks — just like LeetCode Daily!

## ✨ Features

- 🎯 **Daily Math Challenges**: New questions daily covering algebra, geometry, quadratics, area, volume, and triangles
- 📱 **Mobile-First Design**: Optimized for mobile devices with touch-friendly interfaces
- 🔥 **Streak Tracking**: Maintain your daily solving streak
- 🏆 **Leaderboard**: Compete with other users globally
- 🎖️ **Points System**: Earn points based on accuracy (fewer attempts = more points)
- 👤 **User Authentication**: Secure login and registration with JWT
- 📊 **Profile & Statistics**: Track your progress and achievements
- 💡 **Explanations**: Learn from detailed explanations after solving

## 🚀 Tech Stack

### Backend
- **Node.js** + **Express** - REST API
- **MongoDB** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React 18** + **TypeScript** - UI Framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - API calls
- **Lucide React** - Icons

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or cloud instance)

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd DailyMath
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Configure environment variables**
   
   Create `backend/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/dailymath
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   NODE_ENV=development
   ```

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   
   # Or use MongoDB Atlas (cloud) - update MONGODB_URI accordingly
   ```

5. **Run the application**
   ```bash
   # Development mode (runs both frontend and backend)
   npm run dev
   
   # Or run separately:
   # Backend (port 5000)
   npm run server
   
   # Frontend (port 3000)
   npm run client
   ```

6. **Access the app**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

## 🎮 How to Use

1. **Register/Login**: Create an account or log in
2. **Solve Daily Question**: Answer the math question of the day
3. **Earn Points**: 
   - 1st attempt correct: 100 points
   - 2nd attempt correct: 80 points
   - 3rd attempt correct: 60 points
   - 4th attempt correct: 40 points
   - 5th+ attempt correct: 20 points
4. **Build Streaks**: Solve questions daily to maintain your streak
5. **Compete**: Check the leaderboard to see your rank
6. **Track Progress**: View your stats and achievements in your profile

## 📱 Mobile-Friendly Features

- Responsive design that works perfectly on all screen sizes
- Touch-optimized buttons and inputs
- Bottom navigation bar on mobile devices
- Optimized viewport settings for mobile browsers
- Fast load times and smooth interactions

## 🗄️ API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Questions
- `GET /api/questions/today` - Get today's question

### Submissions
- `POST /api/submissions/submit` - Submit answer
- `GET /api/submissions/history` - Get submission history

### Leaderboard
- `GET /api/leaderboard` - Get top users

### User
- `GET /api/user/profile` - Get user profile and stats

## 🚀 Deployment

### Frontend (Vercel)

1. Push your code to GitHub
2. Import project in Vercel
3. Configure:
   - Build Command: `cd frontend && npm install && npm run build`
   - Output Directory: `frontend/dist`
   - Install Command: `npm install`
4. Add environment variables if needed

### Backend (Render/Railway)

#### Using Render:
1. Create a new Web Service
2. Connect your GitHub repository
3. Configure:
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
4. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`

#### Using Railway:
1. Create new project from GitHub repo
2. Add MongoDB plugin or use external MongoDB
3. Configure environment variables
4. Deploy automatically

### Database (MongoDB Atlas)

1. Create account at mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in your backend environment variables

## 📝 Math Question System

The app includes a question generator that creates random math problems daily:

- **Algebra**: Linear equations
- **Quadratics**: Quadratic equations and properties
- **Triangles**: Pythagorean theorem, properties
- **Area**: Circles, rectangles, triangles
- **Volume**: Cubes, spheres, cylinders

Questions are automatically generated and stored in MongoDB, ensuring a new question appears each day.

## 🔒 Security Features

- Passwords hashed with bcryptjs
- JWT tokens for secure authentication
- Protected API routes with authentication middleware
- Input validation and sanitization
- CORS configuration

## 🎨 Customization

### Adding New Question Types

Edit `backend/utils/questionGenerator.js` to add new categories or question types.

### Styling

Modify `frontend/tailwind.config.js` for theme customization.

### Point System

Adjust point calculations in `backend/routes/submissions.js` (`calculatePoints` function).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License

## 🙏 Acknowledgments

- Inspired by LeetCode Daily Challenge
- Icons by Lucide React
- UI components styled with Tailwind CSS

---

**Happy Math Solving! 🎓✨**

