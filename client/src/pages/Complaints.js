import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/dashboard.css';

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchComplaints();
  }, []);

  async function fetchComplaints() {
    try {
      const res = await axios.get('http://localhost:5000/dashboard/complaints', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComplaints(res.data);
    } catch (err) {
      if (err.response?.status === 401) navigate('/');
    }
  }

  async function resolveComplaint(id) {
    try {
      await axios.patch(`http://localhost:5000/dashboard/complaints/${id}`,
        { status: 'resolved' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchComplaints();
    } catch (err) {
      console.error(err);
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/');
  }

  return (
    <div>
      <nav className="nav">
        <span className="nav-title">✂️ Glam Studio</span>
        <div className="nav-links">
          <Link className="nav-link" to="/appointments">Appointments</Link>
          <Link className="nav-link" to="/complaints">Complaints</Link>
        </div>
        <button className="nav-logout" onClick={handleLogout}>Logout</button>
      </nav>

      <div className="page-container">
        <h2 className="page-title">Complaints</h2>
        <div className="table-wrapper">
          {complaints.length === 0 ? (
            <p className="empty">No complaints yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Phone</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map(c => (
                  <tr key={c.id}>
                    <td>{c.phone}</td>
                    <td>{c.message}</td>
                    <td>
                      <span className={`badge badge-${c.status}`}>
                        {c.status}
                      </span>
                    </td>
                    <td>{new Date(c.created_at).toLocaleDateString()}</td>
                    <td>
                      {c.status === 'new' && (
                        <button
                          className="btn btn-resolve"
                          onClick={() => resolveComplaint(c.id)}
                        >
                          Mark Resolved
                        </button>
                      )}
                      {c.status !== 'new' && <span style={{color:'#999'}}>Done</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Complaints;