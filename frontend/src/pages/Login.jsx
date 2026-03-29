import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8000/auth/login', {
        email,
        password
      });
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-glow-bg"></div>
      <div className="auth-card-wrapper">
        <div className="auth-header-logo">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div className="logo-text">
              <span className="material-symbols-outlined">account_balance_wallet</span>
              MoneyMentor AI
            </div>
          </Link>
        </div>

        <div className="glass-card auth-card">
          <header>
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">Access your intelligent financial dashboard.</p>
          </header>

          <form onSubmit={handleLogin}>
            {error && <div className="auth-form-error">{error}</div>}
            
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <div className="input-icon-wrapper">
                <input 
                  className="input-neon" 
                  id="email" 
                  type="email" 
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
                <span className="material-symbols-outlined">mail</span>
              </div>
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.25rem' }}>
                <label className="form-label" htmlFor="password" style={{ margin: 0 }}>Password</label>
                <a href="#" style={{ fontSize: '0.625rem', color: 'var(--primary-accent)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, textDecoration: 'none' }}>Forgot?</a>
              </div>
              <div className="input-icon-wrapper">
                <input 
                  className="input-neon font-num" 
                  id="password" 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
                <span className="material-symbols-outlined">lock</span>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full mt-4" disabled={loading}>
              {loading ? 'Authenticating...' : 'Login'}
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>

          <div className="auth-footer">
            <Link to="/register">
              New here? <span>Create account →</span>
            </Link>
          </div>
        </div>

        <div className="security-badges">
          <div className="security-badge">
            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>shield</span>
            <span className="badge-text">AES-256 Encrypted</span>
          </div>
          <div className="badge-dot"></div>
          <div className="security-badge">
            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>verified_user</span>
            <span className="badge-text">ISO Certified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
