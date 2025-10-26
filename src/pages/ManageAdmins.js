import React, { useState } from 'react';
import { adminAPI } from '../services/api';

function ManageAdmins() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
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
      const response = await adminAPI.createAdmin(formData);
      setMessage({ 
        type: 'success', 
        text: response.data.message || 'Admin added successfully!' 
      });
      
      // Reset form
      setFormData({ username: '', password: '' });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to add admin'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '550px', margin: '2rem auto' }}>
        <div className="card-header">
          <h2 className="card-title">Add New Admin 👤</h2>
          <p className="card-subtitle">Create additional admin accounts</p>
        </div>

        {message.text && (
          <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-input"
              value={formData.username}
              onChange={handleChange}
              placeholder="e.g., admin2"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              value={formData.password}
              onChange={handleChange}
              placeholder="Min 6 characters"
              minLength="6"
              required
            />
            <small style={{ color: '#64748b', fontSize: '0.875rem' }}>
              Password should be at least 6 characters long
            </small>
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Creating Admin...' : 'Create Admin Account'}
          </button>
        </form>

        <div style={{ 
          marginTop: '1.5rem', 
          padding: '1rem', 
          background: '#f8fafc', 
          borderRadius: '0.5rem',
          border: '1px solid #e2e8f0'
        }}>
          <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem', color: '#1e293b' }}>
            📋 Admin Credentials Info
          </h4>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
            The new admin will be able to:
          </p>
          <ul style={{ fontSize: '0.875rem', color: '#64748b', marginLeft: '1.5rem' }}>
            <li>View all students</li>
            <li>View all feedback</li>
            <li>Access admin dashboard</li>
            <li>Add more admins (with this feature)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ManageAdmins;
