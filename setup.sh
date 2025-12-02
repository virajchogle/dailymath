#!/bin/bash

echo "🧮 DailyMath Setup Script"
echo "========================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if MongoDB is running (optional - user might use Atlas)
if command -v mongod &> /dev/null; then
    echo "✅ MongoDB detected"
else
    echo "⚠️  MongoDB not found locally. You can use MongoDB Atlas instead."
fi

echo ""
echo "📦 Installing dependencies..."
echo ""

# Install root dependencies
echo "Installing root dependencies..."
npm install

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend && npm install && cd ..

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd frontend && npm install && cd ..

echo ""
echo "✅ All dependencies installed!"
echo ""

# Check if .env exists in backend
if [ ! -f backend/.env ]; then
    echo "⚙️  Creating backend/.env from example..."
    cp backend/.env.example backend/.env 2>/dev/null || echo "PORT=5000
MONGODB_URI=mongodb://localhost:27017/dailymath
JWT_SECRET=dailymath_super_secret_key_2024_change_in_production
NODE_ENV=development" > backend/.env
    echo "✅ Created backend/.env"
    echo "⚠️  Please update MONGODB_URI if using MongoDB Atlas"
else
    echo "✅ backend/.env already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "To start the application:"
echo "  npm run dev        - Start both frontend and backend"
echo "  npm run server     - Start backend only (port 5000)"
echo "  npm run client     - Start frontend only (port 3000)"
echo ""
echo "📖 Read README.md for more information"
echo "🚀 Read DEPLOYMENT.md for deployment instructions"
echo ""

