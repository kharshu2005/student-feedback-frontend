import React, { useState } from 'react';
import { feedbackAPI } from '../services/api';

function SubmitFeedback() {
  const [formData, setFormData] = useState({
    courseName: '',
    facultyName: '',
    rating: 5,
    comments: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await feedbackAPI.submit(formData);
      setMessage({ type: 'success', text: response.data.message });
      
      // Reset form
      setFormData({
        courseName: '',
        facultyName: '',
        rating: 5,
        comments: ''
      });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to submit feedback'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '600px', margin: '2rem auto' }}>
        <div className="card-header">
          <h2 className="card-title">Submit Feedback 📝</h2>
          <p className="card-subtitle">Share your thoughts and help us improve</p>
        </div>

        {message.text && (
          <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Course Name</label>
            <input
              type="text"
              name="courseName"
              className="form-input"
              value={formData.courseName}
              onChange={handleChange}
              placeholder="e.g., Data Structures and Algorithms"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Faculty Name</label>
            <input
              type="text"
              name="facultyName"
              className="form-input"
              value={formData.facultyName}
              onChange={handleChange}
              placeholder="e.g., Dr. Rajesh Kumar"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Rating (1-5)</label>
            <select
              name="rating"
              className="form-select"
              value={formData.rating}
              onChange={handleChange}
              required
            >
              <option value="5">⭐⭐⭐⭐⭐ Excellent (5)</option>
              <option value="4">⭐⭐⭐⭐ Very Good (4)</option>
              <option value="3">⭐⭐⭐ Good (3)</option>
              <option value="2">⭐⭐ Fair (2)</option>
              <option value="1">⭐ Poor (1)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Comments</label>
            <textarea
              name="comments"
              className="form-textarea"
              value={formData.comments}
              onChange={handleChange}
              placeholder="Share your detailed feedback here..."
              minLength="10"
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SubmitFeedback;
