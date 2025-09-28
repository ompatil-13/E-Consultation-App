#!/usr/bin/env python3
"""
Database initialization script for Sentiment Analysis App
Run this script to create the database tables
"""

import os
import sys
from dotenv import load_dotenv

# Add the current directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import app, db

def init_database():
    """Initialize the database with required tables"""
    try:
        with app.app_context():
            # Create all tables
            db.create_all()
            print("✅ Database tables created successfully!")
            print("📊 Tables created:")
            print("   - comments")
            print("   - analysis")
            print("\n🚀 You can now start the Flask application with: python app.py")
    except Exception as e:
        print(f"❌ Error creating database tables: {str(e)}")
        print("\n🔧 Please check your DATABASE_URL in the .env file")
        sys.exit(1)

if __name__ == "__main__":
    # Load environment variables
    load_dotenv()
    
    # Check if DATABASE_URL is set
    if not os.getenv('DATABASE_URL'):
        print("❌ DATABASE_URL not found in environment variables")
        print("📝 Please create a .env file with your database configuration")
        print("   Example: DATABASE_URL=postgresql://user:password@localhost:5432/sentiment_analysis")
        sys.exit(1)
    
    print("🔧 Initializing database...")
    init_database()

