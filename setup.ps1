# DailyMath Setup Script for Windows (PowerShell)

Write-Host "🧮 DailyMath Setup Script" -ForegroundColor Cyan
Write-Host "=========================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node -v
    Write-Host "✅ Node.js $nodeVersion detected" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
Write-Host ""

# Install root dependencies
Write-Host "Installing root dependencies..."
npm install

# Install backend dependencies
Write-Host "Installing backend dependencies..."
Set-Location backend
npm install
Set-Location ..

# Install frontend dependencies
Write-Host "Installing frontend dependencies..."
Set-Location frontend
npm install
Set-Location ..

Write-Host ""
Write-Host "✅ All dependencies installed!" -ForegroundColor Green
Write-Host ""

# Check if .env exists in backend
if (-not (Test-Path "backend/.env")) {
    Write-Host "⚙️  Creating backend/.env from example..." -ForegroundColor Yellow
    
    $envContent = @"
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dailymath
JWT_SECRET=dailymath_super_secret_key_2024_change_in_production
NODE_ENV=development
"@
    
    $envContent | Out-File -FilePath "backend/.env" -Encoding UTF8
    Write-Host "✅ Created backend/.env" -ForegroundColor Green
    Write-Host "⚠️  Please update MONGODB_URI if using MongoDB Atlas" -ForegroundColor Yellow
} else {
    Write-Host "✅ backend/.env already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "🎉 Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "To start the application:"
Write-Host "  npm run dev        - Start both frontend and backend"
Write-Host "  npm run server     - Start backend only (port 5000)"
Write-Host "  npm run client     - Start frontend only (port 3000)"
Write-Host ""
Write-Host "📖 Read README.md for more information"
Write-Host "🚀 Read DEPLOYMENT.md for deployment instructions"
Write-Host ""

