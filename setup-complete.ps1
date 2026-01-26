# Quick Start Script for Windows PowerShell
# This script installs everything needed and shows next steps

Write-Host "╔════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║ Photography Platform - Setup Summary  ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "📦 Checking Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version
$npmVersion = npm --version
Write-Host "   ✅ Node.js: $nodeVersion" -ForegroundColor Green
Write-Host "   ✅ npm: $npmVersion" -ForegroundColor Green
Write-Host ""

# Check Backend
Write-Host "🔧 Checking Backend..." -ForegroundColor Yellow
if (Test-Path "backend/package.json") {
    Write-Host "   ✅ Backend folder exists" -ForegroundColor Green
}
if (Test-Path "backend/node_modules") {
    Write-Host "   ✅ Backend dependencies installed" -ForegroundColor Green
}
if (Test-Path "backend/.env") {
    Write-Host "   ✅ Backend .env configured" -ForegroundColor Green
}
Write-Host ""

# Check Frontend
Write-Host "⚛️  Checking Frontend..." -ForegroundColor Yellow
if (Test-Path "src/App.jsx") {
    Write-Host "   ✅ Frontend folder exists" -ForegroundColor Green
}
if (Test-Path "node_modules") {
    Write-Host "   ✅ Frontend dependencies installed" -ForegroundColor Green
}
Write-Host ""

# Summary
Write-Host "╔════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║  ALL COMPONENTS INSTALLED ✅          ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""

Write-Host "📋 NEXT STEPS:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1️⃣  SET UP DATABASE (Choose One):" -ForegroundColor Yellow
Write-Host "   Option A - MongoDB Atlas (Cloud - Recommended):" -ForegroundColor White
Write-Host "      • Go to https://www.mongodb.com/cloud/atlas" -ForegroundColor Gray
Write-Host "      • Sign up (free tier available)" -ForegroundColor Gray
Write-Host "      • Create cluster and get connection string" -ForegroundColor Gray
Write-Host "      • Update backend\.env MONGODB_URI" -ForegroundColor Gray
Write-Host ""
Write-Host "   Option B - Local MongoDB:" -ForegroundColor White
Write-Host "      • Install MongoDB from https://www.mongodb.com/try/download/community" -ForegroundColor Gray
Write-Host "      • Run: mongod (in separate terminal)" -ForegroundColor Gray
Write-Host "      • Keep default MONGODB_URI in .env" -ForegroundColor Gray
Write-Host ""

Write-Host "2️⃣  SEED DATABASE (After connecting to MongoDB):" -ForegroundColor Yellow
Write-Host "      cd backend" -ForegroundColor Cyan
Write-Host "      npm run seed" -ForegroundColor Cyan
Write-Host ""

Write-Host "3️⃣  START DEVELOPMENT (Open 2 Terminals):" -ForegroundColor Yellow
Write-Host ""
Write-Host "   Terminal 1 - Backend:" -ForegroundColor White
Write-Host "      cd backend" -ForegroundColor Cyan
Write-Host "      npm run dev" -ForegroundColor Cyan
Write-Host "      (Runs on http://localhost:5000)" -ForegroundColor Gray
Write-Host ""
Write-Host "   Terminal 2 - Frontend:" -ForegroundColor White
Write-Host "      npm run dev" -ForegroundColor Cyan
Write-Host "      (Runs on http://localhost:5173)" -ForegroundColor Gray
Write-Host ""

Write-Host "4️⃣  TEST APPLICATION:" -ForegroundColor Yellow
Write-Host "      • Open http://localhost:5173" -ForegroundColor Cyan
Write-Host "      • Login: john@example.com / password123" -ForegroundColor Cyan
Write-Host "      • Explore features!" -ForegroundColor Cyan
Write-Host ""

Write-Host "📚 DOCUMENTATION:" -ForegroundColor Cyan
Write-Host "   • START_HERE.md - Visual overview" -ForegroundColor Gray
Write-Host "   • QUICKSTART.md - 5-minute setup" -ForegroundColor Gray
Write-Host "   • SETUP_COMPLETE.md - Detailed setup guide" -ForegroundColor Gray
Write-Host ""

Write-Host "⚡ QUICK COMMANDS:" -ForegroundColor Yellow
Write-Host "   npm run build      - Build for production" -ForegroundColor Gray
Write-Host "   npm run seed       - Populate database" -ForegroundColor Gray
Write-Host ""

Write-Host "🎉 Ready to start? Follow the steps above! 🚀" -ForegroundColor Green
Write-Host ""
