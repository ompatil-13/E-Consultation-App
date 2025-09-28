#!/bin/bash

# Sentiment Analysis App Setup Script
echo "🚀 Setting up Sentiment Analysis App..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required but not installed."
    exit 1
fi

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL is not installed. Please install PostgreSQL first."
    echo "   Visit: https://www.postgresql.org/download/"
fi

echo "📦 Setting up backend..."

# Backend setup
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Copy environment file
if [ ! -f .env ]; then
    cp env.example .env
    echo "📝 Created .env file. Please update it with your configuration."
fi

# Initialize database
echo "🗄️  Initializing database..."
python init_db.py

cd ..

echo "📦 Setting up frontend..."

# Frontend setup
cd frontend

# Install Node.js dependencies
npm install

cd ..

echo "✅ Setup complete!"
echo ""
echo "🔧 Next steps:"
echo "1. Update backend/.env with your database URL and Gemini API key"
echo "2. Start the backend: cd backend && python app.py"
echo "3. Start the frontend: cd frontend && npm start"
echo ""
echo "🌐 Access the app at: http://localhost:3000"
echo "🔧 Admin dashboard: http://localhost:3000/admin"

