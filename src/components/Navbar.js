import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🎓 Student Feedback System
        </Link>
        
        <div className="navbar-menu">
          {!token ? (
            <>
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/student-login" className="nav-link">Student Login</Link>
              <Link to="/admin-login" className="nav-link">Admin Login</Link>
            </>
          ) : (
            <>
              {userRole === 'student' && (
                <>
                  <Link to="/student-dashboard" className="nav-link">Dashboard</Link>
                  <Link to="/submit-feedback" className="nav-link">Submit Feedback</Link>
                  <Link to="/my-feedback" className="nav-link">My Feedback</Link>
                </>
              )}
              
              {userRole === 'admin' && (
                <>
                  <Link to="/admin-dashboard" className="nav-link">Dashboard</Link>
                  <Link to="/view-students" className="nav-link">Students</Link>
                  <Link to="/view-feedback" className="nav-link">Feedback</Link>
                </>
              )}
              
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
