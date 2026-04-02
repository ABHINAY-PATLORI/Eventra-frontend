@echo off
REM College Event Management System - Quick Start Script for Windows

echo.
echo ========================================================
echo    College Event Management System - Frontend Setup
echo ========================================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed.
    echo    Please install from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js version:
node --version
echo.
echo ✅ npm version:
call npm --version
echo.

REM Check if package.json exists
if not exist "package.json" (
    echo ❌ package.json not found.
    echo    Please run this script from the project root.
    echo.
    pause
    exit /b 1
)

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Failed to install dependencies
    echo.
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully
echo.

REM Create .env.local
echo 📝 Creating .env.local file...
if not exist ".env.local" (
    copy .env.example .env.local
    echo ✅ .env.local created from .env.example
    echo    Edit .env.local to configure API URL if needed
) else (
    echo ℹ️   .env.local already exists
)

echo.
echo ========================================================
echo 🎉 Setup complete!
echo ========================================================
echo.
echo 📋 Next steps:
echo    1. Update .env.local with your backend API URL
echo    2. Run: npm start
echo    3. Open http://localhost:3000 in your browser
echo.
echo 📚 Demo Credentials:
echo    Student:    student@example.com / password123
echo    Organizer:  organizer@example.com / password123
echo    Admin:      admin@example.com / password123
echo.
echo 📖 Documentation:
echo    - README.md for complete documentation
echo    - SETUP.md for detailed setup instructions
echo    - QUICK_REFERENCE.md for developer reference
echo    - ARCHITECTURE.md for system architecture
echo.
echo ✨ Happy coding!
echo.
pause
