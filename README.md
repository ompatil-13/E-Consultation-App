# Sentiment Analysis App

A full-stack sentiment analysis application with separate user and admin interfaces for government feedback management. Built with React.js frontend and Flask backend, integrated with Google Gemini AI for advanced sentiment analysis.

## Features

### User Portal
- Simple feedback submission form
- Role selection (Expert, General Public, Stakeholder)
- Multi-language support (English, Hindi, Marathi, Gujarati)
- Real-time submission feedback

### Admin Dashboard
- Sentiment distribution visualization (pie charts)
- Interactive word cloud
- Role-based analytics
- Priority-ranked feedback list
- Advanced filtering options
- Clustering analysis

### AI-Powered Analysis
- Google Gemini 2.5 Pro integration
- Sentiment classification (positive/negative/neutral)
- Automatic priority ranking
- Explainable AI insights
- Text clustering for pattern recognition

## Tech Stack

### Frontend
- **React.js** - UI framework
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Recharts** - Data visualization
- **D3.js** - Interactive word cloud
- **React Router** - Navigation

### Backend
- **Flask** - Python web framework
- **PostgreSQL** - Primary database
- **SQLAlchemy** - ORM
- **Google Gemini AI** - Sentiment analysis
- **scikit-learn** - Clustering algorithms

### Deployment
- **Frontend**: Vercel
- **Backend**: Render/Railway
- **Database**: Supabase (PostgreSQL)

## Project Structure

```
sentiment-analysis-app/
├── frontend/                 # React.js application
│   ├── public/
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── ui/         # Reusable UI components
│   │   │   ├── UserPortal.js
│   │   │   ├── AdminDashboard.js
│   │   │   └── WordCloud.js
│   │   ├── lib/            # Utility functions
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── vercel.json
├── backend/                 # Flask application
│   ├── app.py              # Main Flask app
│   ├── requirements.txt    # Python dependencies
│   ├── Procfile           # Deployment config
│   ├── runtime.txt        # Python version
│   └── env.example        # Environment variables template
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- PostgreSQL database
- Google Gemini API key

### 1. Clone the Repository
```bash
git clone <repository-url>
cd sentiment-analysis-app
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

#### Environment Configuration
```bash
cp env.example .env
```

Edit `.env` file with your configuration:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/sentiment_analysis
GEMINI_API_KEY=your_gemini_api_key_here
FLASK_ENV=development
FLASK_DEBUG=True
```

#### Database Setup
1. Create PostgreSQL database:
```sql
CREATE DATABASE sentiment_analysis;
```

2. Run the Flask application:
```bash
python app.py
```

The application will automatically create the required tables.

### 3. Frontend Setup

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Start Development Server
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

### 4. API Endpoints

#### User Endpoints
- `POST /submit_comment` - Submit feedback
- `GET /health` - Health check

#### Admin Endpoints
- `GET /dashboard_data` - Get analytics data
- `GET /wordcloud` - Get word frequency data
- `POST /analyze` - Re-analyze all comments

## Deployment

### Frontend (Vercel)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
cd frontend
vercel
```

3. Configure environment variables in Vercel dashboard

### Backend (Render/Railway)

#### Using Render:
1. Connect your GitHub repository
2. Select the backend directory
3. Set environment variables:
   - `DATABASE_URL`
   - `GEMINI_API_KEY`
4. Deploy

#### Using Railway:
1. Connect your GitHub repository
2. Select the backend directory
3. Add environment variables
4. Deploy

### Database (Supabase)

1. Create a new Supabase project
2. Get the connection string
3. Update `DATABASE_URL` in your backend environment

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://username:password@host:port/database
GEMINI_API_KEY=your_gemini_api_key
FLASK_ENV=production
FLASK_DEBUG=False
```

### Frontend (Vercel)
- `REACT_APP_API_URL` - Backend API URL

## API Documentation

### Submit Comment
```http
POST /submit_comment
Content-Type: application/json

{
  "text": "Your feedback here",
  "role": "expert|general|stakeholder",
  "language": "english|hindi|marathi|gujarati"
}
```

### Get Dashboard Data
```http
GET /dashboard_data
```

Response:
```json
{
  "totalComments": 150,
  "sentimentDistribution": {
    "positive": 80,
    "negative": 45,
    "neutral": 25
  },
  "roleDistribution": [
    {"role": "expert", "count": 50},
    {"role": "general", "count": 75},
    {"role": "stakeholder", "count": 25}
  ],
  "priorityCounts": {
    "high": 20,
    "medium": 80,
    "low": 50
  },
  "priorityList": [...]
}
```

### Get Word Cloud Data
```http
GET /wordcloud
```

Response:
```json
[
  {"word": "service", "count": 25},
  {"word": "government", "count": 20},
  {"word": "improvement", "count": 15}
]
```

## Features in Detail

### Sentiment Analysis
- Uses Google Gemini 2.5 Pro for advanced NLP
- Classifies feedback as positive, negative, or neutral
- Provides explainable AI insights
- Handles multiple languages

### Clustering
- Groups similar feedback using K-means clustering
- Uses TF-IDF vectorization for text representation
- Helps identify common themes and patterns

### Word Cloud
- Interactive visualization using D3.js
- Shows most frequently mentioned words
- Hover tooltips with word counts
- Responsive design

### Admin Dashboard
- Real-time analytics and visualizations
- Advanced filtering by role, language, sentiment
- Priority-based feedback ranking
- Export capabilities (future enhancement)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team

## Roadmap

- [ ] Real-time notifications
- [ ] Advanced analytics
- [ ] Export functionality
- [ ] Mobile app
- [ ] Multi-tenant support
- [ ] API rate limiting
- [ ] Caching layer
- [ ] Advanced security features

