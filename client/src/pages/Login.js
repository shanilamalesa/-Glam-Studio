import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/dashboard.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleLogin() {
    try {
      const res = await axios.post('http://localhost:5000/auth/login', {
        email,
        password,
      });
      localStorage.setItem('token', res.data.token);
      navigate('/appointments');
    } catch (err) {
      setError('Invalid email or password');
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">✂️ Glam Studio</h1>
        <p className="login-subtitle">Owner Dashboard</p>

        {error && <p className="error-msg">{error}</p>}

        <input
          className="login-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
            className="login-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            />
        <button 
            className="login-button" 
            onClick={handleLogin}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            style={{cursor: 'pointer', zIndex: 10, position: 'relative'}}
            >
            Log In
        </button>
      </div>
    </div>
  );
}

export default Login;