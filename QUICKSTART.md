# Quick Start Guide - DailyMath

Get up and running in 5 minutes! ⚡

## Prerequisites

- **Node.js 18+** (Download from https://nodejs.org)
- **MongoDB** (Local or MongoDB Atlas account)

## Installation

### Option 1: Automated Setup (Recommended)

**Mac/Linux:**
```bash
./setup.sh
```

**Windows (PowerShell):**
```powershell
.\setup.ps1
```

### Option 2: Manual Setup

```bash
# Install dependencies
npm run install-all

# Configure backend
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI
cd ..
```

## Running the App

### Development Mode (Both Frontend + Backend)

```bash
npm run dev
```

This starts:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### Run Separately

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

## First Steps

1. **Open browser**: Go to http://localhost:3000
2. **Register**: Create a new account
3. **Solve**: Answer today's math question
4. **Compete**: Check the leaderboard
5. **Track**: View your profile and stats

## MongoDB Setup

### Option A: Local MongoDB (Recommended for Development)

1. **Install MongoDB**: https://www.mongodb.com/try/download/community
2. **Start MongoDB**:
   ```bash
   mongod
   ```
3. **Default connection**: `mongodb://localhost:27017/dailymath`

### Option B: MongoDB Atlas (Free Cloud Database)

1. **Sign up**: https://www.mongodb.com/cloud/atlas
2. **Create cluster**: Choose FREE tier
3. **Get connection string**: Click "Connect" → "Connect your application"
4. **Update .env**: 
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dailymath
   ```

## Common Issues

### "Cannot connect to MongoDB"
- **Local**: Make sure MongoDB is running (`mongod`)
- **Atlas**: Check connection string and network access settings

### "Port 3000 already in use"
- Stop any other apps using port 3000
- Or change port in `frontend/vite.config.ts`

### "Port 5000 already in use"
- Stop any other apps using port 5000
- Or change PORT in `backend/.env`

### Frontend can't reach backend
- Make sure both frontend AND backend are running
- Check `npm run dev` output for any errors

## Development Tips

### Hot Reload
Both frontend and backend support hot reload - your changes will automatically refresh!

### View Database
Install MongoDB Compass: https://www.mongodb.com/products/compass
Connect to: `mongodb://localhost:27017`

### Check Backend API
```bash
# Health check
curl http://localhost:5000/api/health

# Should return: {"status":"ok","message":"DailyMath API is running"}
```

### Debug Frontend
- Open browser DevTools (F12)
- Check Console for errors
- Check Network tab for API calls

### Debug Backend
- Check terminal output where backend is running
- Errors will be logged to console

## Project Structure

```
DailyMath/
├── backend/          # Express API
│   ├── models/       # Database models
│   ├── routes/       # API endpoints
│   ├── middleware/   # Auth middleware
│   └── utils/        # Question generator
├── frontend/         # React app
│   └── src/
│       ├── pages/    # React pages
│       ├── components/ # Reusable components
│       └── context/  # Auth context
└── README.md         # Full documentation
```

## Next Steps

- 📖 Read [README.md](README.md) for detailed documentation
- 🚀 Read [DEPLOYMENT.md](DEPLOYMENT.md) for deployment instructions
- ✨ Read [FEATURES.md](FEATURES.md) for feature details

## Need Help?

1. Check [README.md](README.md) for detailed information
2. Check [DEPLOYMENT.md](DEPLOYMENT.md) for deployment issues
3. Look at the code comments
4. Check browser console for frontend errors
5. Check terminal output for backend errors

---

**Happy coding! 🎉**

