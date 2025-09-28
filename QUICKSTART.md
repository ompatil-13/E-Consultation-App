# Quick Start Guide

Get your Sentiment Analysis App running in 5 minutes!

## Prerequisites

- Python 3.8+
- Node.js 16+
- PostgreSQL
- Google Gemini API key

## Option 1: Automated Setup (Recommended)

### Windows
```bash
setup.bat
```

### Linux/Mac
```bash
chmod +x setup.sh
./setup.sh
```

## Option 2: Manual Setup

### 1. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp env.example .env
# Edit .env with your database URL and Gemini API key
python init_db.py
python app.py
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 3. Configure Environment

Edit `backend/.env`:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/sentiment_analysis
GEMINI_API_KEY=your_gemini_api_key_here
```

## 4. Access the App

- **User Portal**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin
- **API Health**: http://localhost:5000/health

## 5. Test the App

1. Go to http://localhost:3000
2. Submit some feedback
3. Check the admin dashboard at http://localhost:3000/admin
4. View analytics and sentiment analysis

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Run `python backend/init_db.py`

### API Key Issues
- Get your Gemini API key from Google AI Studio
- Add it to backend/.env

### Port Conflicts
- Backend runs on port 5000
- Frontend runs on port 3000
- Change ports in respective config files if needed

## Next Steps

- Deploy to production using the deployment guide in README.md
- Customize the UI and add more features
- Integrate with your existing systems

Happy coding! 🚀

