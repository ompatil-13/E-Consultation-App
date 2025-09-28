import os
import json
import logging
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv
import google.generativeai as genai
import numpy as np
from sklearn.cluster import KMeans
from sklearn.feature_extraction.text import TfidfVectorizer
from collections import Counter
import re

# Load environment variables
try:
    load_dotenv()
except:
    pass

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Configure database
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///sentiment_analysis.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize database
db = SQLAlchemy(app)

# Configure Gemini AI
genai.configure(api_key=os.getenv('GEMINI_API_KEY', 'AIzaSyCnq7AEdl4SueZB7mpspXVnwC_q1fB7kms'))

# Database Models
class Comment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    text = db.Column(db.Text, nullable=False)
    role = db.Column(db.String(50), nullable=False)
    language = db.Column(db.String(50), nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationship
    analysis = db.relationship('Analysis', backref='comment', uselist=False, cascade='all, delete-orphan')

class Analysis(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    comment_id = db.Column(db.Integer, db.ForeignKey('comment.id'), nullable=False)
    sentiment = db.Column(db.String(20), nullable=False)
    tags = db.Column(db.Text)  # JSON string of tags
    cluster_id = db.Column(db.Integer)
    priority = db.Column(db.String(20), nullable=False)
    explanation = db.Column(db.Text)
    embedding = db.Column(db.Text)  # JSON string of embedding vector

# Initialize Gemini model
model = genai.GenerativeModel('gemini-1.5-pro')

def analyze_sentiment_with_gemini(text, role, language):
    """Analyze sentiment using Gemini AI"""
    try:
        prompt = f"""
        Analyze the following feedback text and provide a comprehensive analysis in JSON format:
        
        Text: "{text}"
        Role: {role}
        Language: {language}
        
        Please provide:
        1. sentiment: "positive", "negative", or "neutral"
        2. tags: array of relevant tags/categories
        3. priority: "high", "medium", or "low" based on urgency and importance
        4. explanation: brief explanation of the sentiment analysis
        
        Return only valid JSON in this format:
        {{
            "sentiment": "positive/negative/neutral",
            "tags": ["tag1", "tag2", "tag3"],
            "priority": "high/medium/low",
            "explanation": "Brief explanation of the analysis"
        }}
        """
        
        response = model.generate_content(prompt)
        result = json.loads(response.text.strip())
        
        return result
    except Exception as e:
        logging.error(f"Error in Gemini analysis: {str(e)}")
        # Fallback analysis
        return {
            "sentiment": "neutral",
            "tags": ["general"],
            "priority": "low",
            "explanation": "Analysis failed, defaulted to neutral"
        }

def generate_embedding(text):
    """Generate embedding for clustering"""
    try:
        # Simple TF-IDF embedding as fallback
        vectorizer = TfidfVectorizer(max_features=100, stop_words='english')
        embedding = vectorizer.fit_transform([text]).toarray()[0]
        return embedding.tolist()
    except Exception as e:
        logging.error(f"Error generating embedding: {str(e)}")
        return [0] * 100  # Fallback zero vector

def perform_clustering():
    """Perform clustering on all comments"""
    try:
        comments = Comment.query.all()
        if len(comments) < 2:
            return
        
        # Get embeddings
        embeddings = []
        comment_ids = []
        for comment in comments:
            if comment.analysis and comment.analysis.embedding:
                embedding = json.loads(comment.analysis.embedding)
                embeddings.append(embedding)
                comment_ids.append(comment.id)
        
        if len(embeddings) < 2:
            return
        
        # Perform K-means clustering
        n_clusters = min(5, len(embeddings))
        kmeans = KMeans(n_clusters=n_clusters, random_state=42)
        cluster_labels = kmeans.fit_predict(embeddings)
        
        # Update cluster IDs
        for i, comment_id in enumerate(comment_ids):
            analysis = Analysis.query.filter_by(comment_id=comment_id).first()
            if analysis:
                analysis.cluster_id = int(cluster_labels[i])
        
        db.session.commit()
    except Exception as e:
        logging.error(f"Error in clustering: {str(e)}")

# API Routes
@app.route('/submit_comment', methods=['POST'])
def submit_comment():
    """Submit a new comment for analysis"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data or not data.get('text') or not data.get('role') or not data.get('language'):
            return jsonify({'error': 'Missing required fields'}), 400
        
        # Create comment
        comment = Comment(
            text=data['text'],
            role=data['role'],
            language=data['language']
        )
        
        db.session.add(comment)
        db.session.flush()  # Get the comment ID
        
        # Analyze with Gemini
        analysis_result = analyze_sentiment_with_gemini(
            data['text'], 
            data['role'], 
            data['language']
        )
        
        # Generate embedding
        embedding = generate_embedding(data['text'])
        
        # Create analysis record
        analysis = Analysis(
            comment_id=comment.id,
            sentiment=analysis_result['sentiment'],
            tags=json.dumps(analysis_result['tags']),
            priority=analysis_result['priority'],
            explanation=analysis_result['explanation'],
            embedding=json.dumps(embedding)
        )
        
        db.session.add(analysis)
        db.session.commit()
        
        # Perform clustering (async-like)
        perform_clustering()
        
        return jsonify({'message': 'Comment submitted successfully', 'id': comment.id}), 201
        
    except Exception as e:
        logging.error(f"Error submitting comment: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/analyze', methods=['POST'])
def analyze_comments():
    """Re-analyze all comments (admin function)"""
    try:
        comments = Comment.query.all()
        
        for comment in comments:
            if not comment.analysis:
                # Analyze with Gemini
                analysis_result = analyze_sentiment_with_gemini(
                    comment.text, 
                    comment.role, 
                    comment.language
                )
                
                # Generate embedding
                embedding = generate_embedding(comment.text)
                
                # Create analysis record
                analysis = Analysis(
                    comment_id=comment.id,
                    sentiment=analysis_result['sentiment'],
                    tags=json.dumps(analysis_result['tags']),
                    priority=analysis_result['priority'],
                    explanation=analysis_result['explanation'],
                    embedding=json.dumps(embedding)
                )
                
                db.session.add(analysis)
        
        db.session.commit()
        perform_clustering()
        
        return jsonify({'message': 'Analysis completed successfully'}), 200
        
    except Exception as e:
        logging.error(f"Error analyzing comments: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/wordcloud', methods=['GET'])
def get_wordcloud():
    """Get word frequency data for word cloud"""
    try:
        comments = Comment.query.all()
        
        # Extract and clean words
        all_text = ' '.join([comment.text for comment in comments])
        words = re.findall(r'\b\w+\b', all_text.lower())
        
        # Remove common stop words
        stop_words = {'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them'}
        
        filtered_words = [word for word in words if len(word) > 2 and word not in stop_words]
        
        # Count word frequencies
        word_counts = Counter(filtered_words)
        
        # Get top 50 words
        top_words = word_counts.most_common(50)
        
        return jsonify([{'word': word, 'count': count} for word, count in top_words])
        
    except Exception as e:
        logging.error(f"Error generating word cloud: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/dashboard_data', methods=['GET'])
def get_dashboard_data():
    """Get aggregated data for admin dashboard"""
    try:
        # Get all comments with analysis
        comments = db.session.query(Comment, Analysis).join(Analysis).all()
        
        if not comments:
            return jsonify({
                'totalComments': 0,
                'sentimentDistribution': {'positive': 0, 'negative': 0, 'neutral': 0},
                'roleDistribution': [],
                'priorityCounts': {'high': 0, 'medium': 0, 'low': 0},
                'priorityList': []
            })
        
        # Sentiment distribution
        sentiment_counts = {'positive': 0, 'negative': 0, 'neutral': 0}
        role_counts = {}
        priority_counts = {'high': 0, 'medium': 0, 'low': 0}
        priority_list = []
        
        for comment, analysis in comments:
            # Sentiment distribution
            sentiment_counts[analysis.sentiment] += 1
            
            # Role distribution
            role_counts[comment.role] = role_counts.get(comment.role, 0) + 1
            
            # Priority counts
            priority_counts[analysis.priority] += 1
            
            # Priority list
            priority_list.append({
                'id': comment.id,
                'text': comment.text[:200] + '...' if len(comment.text) > 200 else comment.text,
                'role': comment.role,
                'language': comment.language,
                'sentiment': analysis.sentiment,
                'priority': analysis.priority,
                'explanation': analysis.explanation,
                'timestamp': comment.timestamp.isoformat()
            })
        
        # Sort priority list by priority (high, medium, low) and then by timestamp
        priority_order = {'high': 3, 'medium': 2, 'low': 1}
        priority_list.sort(key=lambda x: (priority_order.get(x['priority'], 0), x['timestamp']), reverse=True)
        
        # Convert role counts to list format
        role_distribution = [{'role': role, 'count': count} for role, count in role_counts.items()]
        
        return jsonify({
            'totalComments': len(comments),
            'sentimentDistribution': sentiment_counts,
            'roleDistribution': role_distribution,
            'priorityCounts': priority_counts,
            'priorityList': priority_list[:20]  # Top 20 priority items
        })
        
    except Exception as e:
        logging.error(f"Error getting dashboard data: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'timestamp': datetime.utcnow().isoformat()})

if __name__ == '__main__':
    # Create tables
    with app.app_context():
        db.create_all()
    
    # Configure logging
    logging.basicConfig(level=logging.INFO)
    
    # Run the app
    app.run(debug=True, host='0.0.0.0', port=5000)
