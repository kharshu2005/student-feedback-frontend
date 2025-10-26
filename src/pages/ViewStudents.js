import React, { useEffect, useState } from 'react';
import { adminAPI } from '../services/api';

function ViewStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await adminAPI.getAllStudents();
      setStudents(response.data.data);
    } catch (error) {
      setError('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">All Students 👥</h2>
          <p className="card-subtitle">
            Total Students: {students.length}
          </p>
        </div>

        {loading && <div className="loading">Loading students...</div>}
        
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && students.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
            No students registered yet.
          </div>
        )}

        {!loading && students.length > 0 && (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Roll Number</th>
                  <th>Department</th>
                  <th>Registered On</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.rollNumber}</td>
                    <td>{student.department}</td>
                    <td>{new Date(student.createdAt).toLocaleDateString()}</td>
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

export default ViewStudents;
