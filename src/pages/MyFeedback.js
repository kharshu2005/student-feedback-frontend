import React, { useEffect, useState } from 'react';
import { feedbackAPI } from '../services/api';

function MyFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const response = await feedbackAPI.getMyFeedback();
      setFeedback(response.data.data);
    } catch (error) {
      setError('Failed to load feedback');
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(rating);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">My Feedback 📋</h2>
          <p className="card-subtitle">
            Total Feedback Submitted: {feedback.length}
          </p>
        </div>

        {loading && <div className="loading">Loading feedback...</div>}
        
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && feedback.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
            <p>No feedback submitted yet.</p>
            <a href="/submit-feedback" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Submit Your First Feedback
            </a>
          </div>
        )}

        {!loading && feedback.length > 0 && (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Faculty</th>
                  <th>Rating</th>
                  <th>Comments</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {feedback.map((item) => (
                  <tr key={item._id}>
                    <td>{item.courseName}</td>
                    <td>{item.facultyName}</td>
                    <td>{renderStars(item.rating)}</td>
                    <td>{item.comments}</td>
                    <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyFeedback;
