import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function StudentDashboard() {
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem('studentData');
    if (data) {
      setStudentData(JSON.parse(data));
    }
  }, []);

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Welcome, {studentData?.name || 'Student'}! 👋</h2>
          <p className="card-subtitle">
            Roll Number: {studentData?.rollNumber} | Department: {studentData?.department}
          </p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card" onClick={() => navigate('/submit-feedback')}>
            <div className="dashboard-card-icon">📝</div>
            <h3 className="dashboard-card-title">Submit Feedback</h3>
            <p className="dashboard-card-desc">
              Share your valuable feedback about courses and faculty
            </p>
          </div>

          <div className="dashboard-card" onClick={() => navigate('/my-feedback')}>
            <div className="dashboard-card-icon">📋</div>
            <h3 className="dashboard-card-title">My Feedback</h3>
            <p className="dashboard-card-desc">
              View all the feedback you have submitted
            </p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">👤</div>
            <h3 className="dashboard-card-title">Profile</h3>
            <p className="dashboard-card-desc">
              View and manage your profile information
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
