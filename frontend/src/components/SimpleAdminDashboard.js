import React, { useState, useEffect } from 'react';

const SimpleAdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [wordCloudData, setWordCloudData] = useState([]);
  const [filters, setFilters] = useState({
    role: 'all',
    language: 'all',
    sentiment: 'all'
  });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/dashboard_data');
      const data = await response.json();
      setDashboardData(data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const fetchWordCloudData = async () => {
    try {
      const response = await fetch('/wordcloud');
      const data = await response.json();
      setWordCloudData(data);
    } catch (error) {
      console.error('Error fetching word cloud data:', error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchDashboardData(), fetchWordCloudData()]);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return '#28a745';
      case 'negative':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#dc3545';
      case 'medium':
        return '#ffc107';
      case 'low':
        return '#28a745';
      default:
        return '#6c757d';
    }
  };

  if (loading) {
    return (
      <div className="App">
        <div className="container">
          <div className="text-center">
            <div className="spinner"></div>
            <p>Loading dashboard data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1>Admin Dashboard</h1>
          <p>Sentiment Analysis & Feedback Management</p>
          <div style={{marginTop: '20px'}}>
            <button 
              onClick={() => window.location.reload()} 
              className="btn btn-secondary"
              style={{marginRight: '10px'}}
            >
              Refresh
            </button>
            <button 
              onClick={() => window.location.href = '/'} 
              className="btn btn-primary"
            >
              User Portal
            </button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-3" style={{marginBottom: '30px'}}>
          <div className="card text-center">
            <h3>Total Comments</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#007bff'}}>
              {dashboardData?.totalComments || 0}
            </p>
          </div>
          <div className="card text-center">
            <h3>Positive</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#28a745'}}>
              {dashboardData?.sentimentDistribution?.positive || 0}
            </p>
          </div>
          <div className="card text-center">
            <h3>Negative</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#dc3545'}}>
              {dashboardData?.sentimentDistribution?.negative || 0}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="card" style={{marginBottom: '30px'}}>
          <h2>Filters</h2>
          <div className="grid grid-cols-3">
            <div className="form-group">
              <label>Role</label>
              <select 
                value={filters.role} 
                onChange={(e) => handleFilterChange('role', e.target.value)}
              >
                <option value="all">All Roles</option>
                <option value="expert">Expert</option>
                <option value="general">General Public</option>
                <option value="stakeholder">Stakeholder</option>
              </select>
            </div>
            <div className="form-group">
              <label>Language</label>
              <select 
                value={filters.language} 
                onChange={(e) => handleFilterChange('language', e.target.value)}
              >
                <option value="all">All Languages</option>
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
                <option value="marathi">Marathi</option>
                <option value="gujarati">Gujarati</option>
              </select>
            </div>
            <div className="form-group">
              <label>Sentiment</label>
              <select 
                value={filters.sentiment} 
                onChange={(e) => handleFilterChange('sentiment', e.target.value)}
              >
                <option value="all">All Sentiments</option>
                <option value="positive">Positive</option>
                <option value="negative">Negative</option>
                <option value="neutral">Neutral</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sentiment Distribution */}
        <div className="card" style={{marginBottom: '30px'}}>
          <h2>Sentiment Distribution</h2>
          <div style={{display: 'flex', justifyContent: 'space-around', alignItems: 'center'}}>
            <div style={{textAlign: 'center'}}>
              <div style={{
                width: '100px', 
                height: '100px', 
                borderRadius: '50%', 
                backgroundColor: '#28a745',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 'bold',
                margin: '0 auto 10px'
              }}>
                {dashboardData?.sentimentDistribution?.positive || 0}
              </div>
              <p><strong>Positive</strong></p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{
                width: '100px', 
                height: '100px', 
                borderRadius: '50%', 
                backgroundColor: '#dc3545',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 'bold',
                margin: '0 auto 10px'
              }}>
                {dashboardData?.sentimentDistribution?.negative || 0}
              </div>
              <p><strong>Negative</strong></p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{
                width: '100px', 
                height: '100px', 
                borderRadius: '50%', 
                backgroundColor: '#6c757d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 'bold',
                margin: '0 auto 10px'
              }}>
                {dashboardData?.sentimentDistribution?.neutral || 0}
              </div>
              <p><strong>Neutral</strong></p>
            </div>
          </div>
        </div>

        {/* Word Cloud */}
        <div className="card" style={{marginBottom: '30px'}}>
          <h2>Most Common Words</h2>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center'}}>
            {wordCloudData.slice(0, 20).map((word, index) => (
              <span 
                key={index}
                style={{
                  padding: '5px 10px',
                  backgroundColor: '#f8f9fa',
                  border: '1px solid #dee2e6',
                  borderRadius: '15px',
                  fontSize: `${Math.min(16 + word.count, 24)}px`,
                  fontWeight: 'bold',
                  color: '#495057'
                }}
              >
                {word.word} ({word.count})
              </span>
            ))}
          </div>
        </div>

        {/* Priority List */}
        <div className="card">
          <h2>Priority Feedback List</h2>
          <div style={{maxHeight: '400px', overflowY: 'auto'}}>
            {dashboardData?.priorityList?.length > 0 ? (
              dashboardData.priorityList.map((comment, index) => (
                <div 
                  key={comment.id || index} 
                  style={{
                    border: '1px solid #dee2e6',
                    borderRadius: '8px',
                    padding: '15px',
                    marginBottom: '10px',
                    backgroundColor: '#f8f9fa'
                  }}
                >
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px'}}>
                    <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        backgroundColor: getSentimentColor(comment.sentiment),
                        color: 'white',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        {comment.sentiment?.toUpperCase()}
                      </span>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        backgroundColor: getPriorityColor(comment.priority),
                        color: 'white',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        {comment.priority?.toUpperCase()}
                      </span>
                      <span style={{color: '#6c757d', fontSize: '14px'}}>
                        {comment.role} • {comment.language}
                      </span>
                    </div>
                  </div>
                  <p style={{margin: '0 0 10px 0', lineHeight: '1.5'}}>{comment.text}</p>
                  {comment.explanation && (
                    <p style={{margin: '0', fontSize: '14px', color: '#6c757d', fontStyle: 'italic'}}>
                      <strong>Analysis:</strong> {comment.explanation}
                    </p>
                  )}
                </div>
              ))
            ) : (
              <p style={{textAlign: 'center', color: '#6c757d', padding: '20px'}}>
                No feedback data available. Submit some feedback from the user portal to see analytics here.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleAdminDashboard;
