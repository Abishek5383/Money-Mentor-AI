import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    monthly_income: '',
    monthly_expenses: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({...formData, [e.target.id]: e.target.value});
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8000/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        age: parseInt(formData.age),
        monthly_income: parseFloat(formData.monthly_income),
        monthly_expenses: parseFloat(formData.monthly_expenses),
      });
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container" style={{ padding: '2rem 1.5rem' }}>
      <div className="auth-glow-bg"></div>
      <div className="auth-card-wrapper" style={{ maxWidth: '600px' }}>
        <div className="auth-header-logo" style={{ marginBottom: '1.5rem' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div className="logo-text">
              <span className="material-symbols-outlined">account_balance_wallet</span>
              MoneyMentor AI
            </div>
          </Link>
        </div>

        <div className="glass-card auth-card">
          <header style={{ marginBottom: '1.5rem' }}>
            <h1 className="auth-title" style={{ fontSize: '1.5rem' }}>Create Your Path</h1>
            <p className="auth-subtitle">Join thousands taking control of their finances.</p>
          </header>

          <form onSubmit={handleRegister}>
            {error && <div className="auth-form-error">{error}</div>}
            
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1rem' }}>
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="form-label" htmlFor="name">Full Name</label>
                <div className="input-icon-wrapper">
                  <input className="input-neon" id="name" type="text" placeholder="John Doe" value={formData.name} onChange={handleInputChange} required />
                  <span className="material-symbols-outlined">person</span>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="form-label" htmlFor="age">Age</label>
                <div className="input-icon-wrapper">
                  <input className="input-neon font-num" id="age" type="number" min="18" max="70" placeholder="28" value={formData.age} onChange={handleInputChange} required />
                  <span className="material-symbols-outlined">calendar_today</span>
                </div>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label" htmlFor="email">Email Address</label>
              <div className="input-icon-wrapper">
                <input className="input-neon" id="email" type="email" placeholder="name@example.com" value={formData.email} onChange={handleInputChange} required />
                <span className="material-symbols-outlined">mail</span>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label" htmlFor="password">Password</label>
              <div className="input-icon-wrapper">
                <input className="input-neon font-num" id="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleInputChange} required />
                <span className="material-symbols-outlined">lock</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1rem' }}>
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="form-label" htmlFor="monthly_income">Monthly Income (₹)</label>
                <div className="input-icon-wrapper">
                  <input className="input-neon font-num" id="monthly_income" type="number" placeholder="50000" value={formData.monthly_income} onChange={handleInputChange} required />
                  <span className="material-symbols-outlined">payments</span>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="form-label" htmlFor="monthly_expenses">Monthly Expenses (₹)</label>
                <div className="input-icon-wrapper">
                  <input className="input-neon font-num" id="monthly_expenses" type="number" placeholder="30000" value={formData.monthly_expenses} onChange={handleInputChange} required />
                  <span className="material-symbols-outlined">receipt_long</span>
                </div>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full mt-4" disabled={loading}>
              {loading ? 'Creating Account...' : 'Get Started'}
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>

          <div className="auth-footer">
            <Link to="/login">
              Already have an account? <span>Login here →</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
