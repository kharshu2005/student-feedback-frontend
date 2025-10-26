import React, { useEffect, useState } from 'react';
import { adminAPI } from '../services/api';

function ViewFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const response = await adminAPI.getAllFeedback();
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
          <h2 className="card-title">All Feedback 📊</h2>
          <p className="card-subtitle">
            Total Feedback: {feedback.length}
          </p>
        </div>

        {loading && <div className="loading">Loading feedback...</div>}
        
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && feedback.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
            No feedback submitted yet.
          </div>
        )}

        {!loading && feedback.length > 0 && (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll Number</th>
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
                    <td>{item.studentName}</td>
                    <td>{item.studentId?.rollNumber || 'N/A'}</td>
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

export default ViewFeedback;
