@echo off
echo 🚀 Setting up Sentiment Analysis App...

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is required but not installed.
    echo Please install Python from https://www.python.org/downloads/
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is required but not installed.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo 📦 Setting up backend...
cd backend

REM Create virtual environment
python -m venv venv
call venv\Scripts\activate.bat

REM Install Python dependencies
pip install -r requirements.txt

REM Copy environment file
if not exist .env (
    copy env.example .env
    echo 📝 Created .env file. Please update it with your configuration.
)

REM Initialize database
echo 🗄️  Initializing database...
python init_db.py

cd ..

echo 📦 Setting up frontend...
cd frontend

REM Install Node.js dependencies
npm install

cd ..

echo ✅ Setup complete!
echo.
echo 🔧 Next steps:
echo 1. Update backend\.env with your database URL and Gemini API key
echo 2. Start the backend: cd backend ^&^& python app.py
echo 3. Start the frontend: cd frontend ^&^& npm start
echo.
echo 🌐 Access the app at: http://localhost:3000
echo 🔧 Admin dashboard: http://localhost:3000/admin
pause

