#!/bin/bash
# College Event Management System - Quick Start Script

echo "🚀 College Event Management System - Frontend Setup"
echo "=================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check current directory
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found. Please run this script from the project root."
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "📝 Creating .env.local file..."
if [ ! -f ".env.local" ]; then
    cp .env.example .env.local
    echo "✅ .env.local created from .env.example"
    echo "   Edit .env.local to configure API URL if needed"
else
    echo "ℹ️  .env.local already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Update .env.local with your backend API URL (if needed)"
echo "2. Run: npm start"
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "📚 Demo Credentials:"
echo "   Student:   student@example.com / password123"
echo "   Organizer: organizer@example.com / password123"
echo "   Admin:     admin@example.com / password123"
echo ""
echo "📖 Documentation:"
echo "   - README.md for complete documentation"
echo "   - SETUP.md for detailed setup instructions"
echo "   - QUICK_REFERENCE.md for developer quick reference"
echo "   - ARCHITECTURE.md for system architecture"
echo ""
echo "✨ Happy coding!"
