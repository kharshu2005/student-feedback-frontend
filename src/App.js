import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import StudentRegister from './pages/StudentRegister';
import StudentLogin from './pages/StudentLogin';
import StudentDashboard from './pages/StudentDashboard';
import SubmitFeedback from './pages/SubmitFeedback';
import MyFeedback from './pages/MyFeedback';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ViewStudents from './pages/ViewStudents';
import ViewFeedback from './pages/ViewFeedback';
import ManageAdmins from './pages/ManageAdmins'; // ← ADDED THIS LINE

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/student-register" element={<StudentRegister />} />
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* Protected Student Routes */}
          <Route
            path="/student-dashboard"
            element={
              <ProtectedRoute allowedRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/submit-feedback"
            element={
              <ProtectedRoute allowedRole="student">
                <SubmitFeedback />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-feedback"
            element={
              <ProtectedRoute allowedRole="student">
                <MyFeedback />
              </ProtectedRoute>
            }
          />

          {/* Protected Admin Routes */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/view-students"
            element={
              <ProtectedRoute allowedRole="admin">
                <ViewStudents />
              </ProtectedRoute>
            }
          />
          <Route
            path="/view-feedback"
            element={
              <ProtectedRoute allowedRole="admin">
                <ViewFeedback />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manage-admins"
            element={
              <ProtectedRoute allowedRole="admin">
                <ManageAdmins />
              </ProtectedRoute>
            }
          />
          {/* ↑ ADDED THIS ROUTE */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
