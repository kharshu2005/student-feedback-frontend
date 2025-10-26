import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to Student Feedback System</h1>
      <p className="home-subtitle">
        Share your valuable feedback and help us improve education quality
      </p>
      
      <div className="home-buttons">
        <Link to="/student-register" className="btn btn-primary">
          Student Register
        </Link>
        <Link to="/student-login" className="btn btn-success">
          Student Login
        </Link>
        <Link to="/admin-login" className="btn btn-secondary">
          Admin Login
        </Link>
      </div>
    </div>
  );
}

export default Home;
