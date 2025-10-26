import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../services/api';

function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalFeedback: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [studentsRes, feedbackRes] = await Promise.all([
        adminAPI.getAllStudents(),
        adminAPI.getAllFeedback()
      ]);
      
      setStats({
        totalStudents: studentsRes.data.count,
        totalFeedback: feedbackRes.data.count
      });
    } catch (error) {
      console.error('Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Admin Dashboard 🔐</h2>
          <p className="card-subtitle">Manage students and feedback</p>
        </div>

        {loading ? (
          <div className="loading">Loading dashboard...</div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '1.5rem', borderRadius: '1rem', color: 'white' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>👥</div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalStudents}</div>
                <div>Total Students</div>
              </div>
              
              <div style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', padding: '1.5rem', borderRadius: '1rem', color: 'white' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>💬</div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalFeedback}</div>
                <div>Total Feedback</div>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="dashboard-card" onClick={() => navigate('/view-students')}>
                <div className="dashboard-card-icon">👥</div>
                <h3 className="dashboard-card-title">View Students</h3>
                <p className="dashboard-card-desc">
                  See all registered students and their details
                </p>
              </div>

              <div className="dashboard-card" onClick={() => navigate('/view-feedback')}>
                <div className="dashboard-card-icon">📊</div>
                <h3 className="dashboard-card-title">View Feedback</h3>
                <p className="dashboard-card-desc">
                  Review all feedback submitted by students
                </p>
              </div>

              <div className="dashboard-card" onClick={() => navigate('/manage-admins')}>
                <div className="dashboard-card-icon">🔐</div>
                <h3 className="dashboard-card-title">Manage Admins</h3>
                <p className="dashboard-card-desc">
                  Add new admin accounts to the system
                </p>
              </div>
              {/* ↑ ADDED THIS CARD */}

              <div className="dashboard-card">
                <div className="dashboard-card-icon">📈</div>
                <h3 className="dashboard-card-title">Analytics</h3>
                <p className="dashboard-card-desc">
                  View trends and insights from feedback data
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
