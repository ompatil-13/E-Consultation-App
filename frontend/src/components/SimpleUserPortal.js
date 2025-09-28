import React, { useState } from 'react';

const SimpleUserPortal = () => {
  const [formData, setFormData] = useState({
    text: '',
    role: '',
    language: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/submit_comment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ text: '', role: '', language: '' });
      } else {
        console.error('Failed to submit comment');
        alert('Failed to submit comment. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting comment:', error);
      alert('Error submitting comment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="App">
        <div className="container">
          <div className="card text-center">
            <h2 style={{color: 'green'}}>Thank You!</h2>
            <p>Your feedback has been successfully submitted and will be analyzed by our team.</p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="btn btn-primary"
            >
              Submit Another Comment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1>Government Feedback Portal</h1>
          <p>Share your thoughts and help us improve our services</p>
        </div>

        <div className="card">
          <h2>Submit Your Feedback</h2>
          <p>Your feedback is valuable to us. Please provide your honest opinion about our services.</p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="text">Your Feedback *</label>
              <textarea
                id="text"
                placeholder="Please share your thoughts, suggestions, or concerns..."
                value={formData.text}
                onChange={(e) => handleInputChange('text', e.target.value)}
                required
                rows="5"
                style={{width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px'}}
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">Your Role *</label>
              <select
                id="role"
                value={formData.role}
                onChange={(e) => handleInputChange('role', e.target.value)}
                required
                style={{width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px'}}
              >
                <option value="">Select your role</option>
                <option value="expert">Expert</option>
                <option value="general">General Public</option>
                <option value="stakeholder">Stakeholder</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="language">Language *</label>
              <select
                id="language"
                value={formData.language}
                onChange={(e) => handleInputChange('language', e.target.value)}
                required
                style={{width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px'}}
              >
                <option value="">Select language</option>
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
                <option value="marathi">Marathi</option>
                <option value="gujarati">Gujarati</option>
              </select>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isSubmitting}
              style={{width: '100%', padding: '15px', fontSize: '16px'}}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>
        </div>

        <div className="text-center mt-4">
          <p>
            <a href="/admin" style={{color: '#007bff', textDecoration: 'underline'}}>
              Admin Dashboard
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SimpleUserPortal;
