import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/dashboard.css';

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchAppointments();
  }, []);

  async function fetchAppointments() {
    try {
      const res = await axios.get('http://localhost:5000/dashboard/appointments', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAppointments(res.data);
    } catch (err) {
      if (err.response?.status === 401) navigate('/');
    }
  }

  async function updateStatus(id, status) {
    try {
      await axios.patch(`http://localhost:5000/dashboard/appointments/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchAppointments();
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
        <h2 className="page-title">Appointments</h2>
        <div className="table-wrapper">
          {appointments.length === 0 ? (
            <p className="empty">No appointments yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Phone</th>
                  <th>Service</th>
                  <th>Stylist</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(a => (
                  <tr key={a.id}>
                    <td>{a.phone}</td>
                    <td>{a.service}</td>
                    <td>{a.stylist}</td>
                    <td>{a.appointment_date}</td>
                    <td>{a.appointment_time}</td>
                    <td>
                      <span className={`badge badge-${a.status}`}>
                        {a.status}
                      </span>
                    </td>
                    <td>
                      {a.status === 'pending' && (
                        <>
                          <button
                            className="btn btn-confirm"
                            onClick={() => updateStatus(a.id, 'confirmed')}
                          >
                            Confirm
                          </button>
                          <button
                            className="btn btn-cancel"
                            onClick={() => updateStatus(a.id, 'cancelled')}
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {a.status !== 'pending' && <span style={{color:'#999'}}>Done</span>}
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

export default Appointments;