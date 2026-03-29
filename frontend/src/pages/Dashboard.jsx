import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    
    // Fetch user details safely
    const fetchUser = async () => {
      try {
        const response = await axios.get('http://localhost:8000/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(response.data);
      } catch (err) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    };
    fetchUser();
  }, [navigate]);

  if (!user) return <div className="dashboard-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="bg-[#080B12]">
      {/* TopNavBar */}
      <nav className="dashboard-nav">
        <div className="logo text-[#00FF88]">MoneyMentor AI</div>
        <div className="nav-links">
          <Link to="/dashboard" className="active">Dashboard</Link>
          <Link to="/chat">AI Advisor</Link>
        </div>
        <div className="user-profile">
          <button onClick={handleLogout} className="material-symbols-outlined" style={{ background: 'none', border: 'none', color: 'rgba(240,244,255,0.7)', cursor: 'pointer' }}>logout</button>
          <div className="user-avatar" title="User Initials Avatar">{getInitials(user.name)}</div>
        </div>
      </nav>

      <main className="dashboard-container">
        <header className="dashboard-header">
          <h1 className="dashboard-header-title">
            Good morning, <span className="highlight">{user.name.split(' ')[0]}</span>.
          </h1>
          <p className="dashboard-header-subtitle">Here's your financial snapshot for today.</p>
        </header>

        <div className="dashboard-grid">
          {user.health_score ? (
            <>
              {/* Score Hero Card */}
              <section className="score-hero glass-card rounded-2xl">
                <div className="score-hero-glow"></div>
                <h2 className="label-md mb-8">Financial Health Score</h2>
                <div className="score-chart-container">
                  <svg className="w-full h-full" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="50" cy="50" fill="transparent" r="42" stroke="rgba(255,255,255,0.05)" strokeWidth="8"></circle>
                    <circle 
                      cx="50" cy="50" fill="transparent" r="42" 
                      stroke="#00FF88" strokeWidth="8" strokeDasharray="264" 
                      strokeDashoffset={264 - (264 * user.health_score.total_score) / 100} 
                      strokeLinecap="round"
                    ></circle>
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="font-num text-glow-green" style={{ fontSize: '4.5rem', lineHeight: 1, fontWeight: 500, color: 'var(--primary-accent)' }}>
                      {Math.round(user.health_score.total_score)}
                    </span>
                    <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary-accent)' }}>Grade {user.health_score.grade}</span>
                  </div>
                </div>
                <div style={{ marginTop: '1rem' }}>
                  <p style={{ fontSize: '0.75rem', color: 'rgba(240,244,255,0.4)' }}>Based on 6 dimensions</p>
                </div>
              </section>

              {/* 6 Dimension Grid */}
              <section className="dimensions-grid">
                {Object.entries(user.health_score.dimension_scores).map(([key, dim]) => (
                  <div key={key} className="dimension-card">
                    <div className="dim-header">
                      <span className="material-symbols-outlined dim-icon" style={{ color: 'var(--primary-accent)', backgroundColor: 'rgba(0,255,136,0.1)' }}>
                        {key === 'emergency_preparedness' ? 'shield' : key === 'insurance_coverage' ? 'health_and_safety' : key === 'investment_diversification' ? 'trending_up' : key === 'debt_health' ? 'account_balance_wallet' : key === 'tax_efficiency' ? 'receipt_long' : 'forest'}
                      </span>
                      <span className="dim-score" style={{ color: 'var(--primary-accent)' }}>{Math.round(dim.score)}%</span>
                    </div>
                    <h3 className="dim-title">{dim.label}</h3>
                    <div className="dim-bar-bg">
                      <div className="dim-bar-fill" style={{ width: `${dim.score}%`, backgroundColor: 'var(--primary-accent)' }}></div>
                    </div>
                    <p className="dim-desc">{dim.description}</p>
                  </div>
                ))}
              </section>

              {/* AI Insights */}
              <section className="ai-insights glass-card rounded-2xl">
                <div className="ai-analysis">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--primary-accent)' }}>auto_awesome</span>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Gemini Analysis</h2>
                  </div>
                  <div style={{ color: 'rgba(240,244,255,0.8)', lineHeight: 1.6 }}>
                    <p>{user.health_score.ai_analysis}</p>
                  </div>
                </div>
                <div className="ai-recommendations">
                  <h3 className="label-md" style={{ color: 'var(--primary-accent)', marginBottom: '1.5rem' }}>Recommendations</h3>
                  <ul className="rec-list">
                    {user.health_score.recommendations.map((rec, i) => (
                      <li key={i} className="rec-item">
                        <span className="rec-num">{i + 1}</span>
                        <p style={{ fontSize: '0.875rem' }}>{rec}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </>
          ) : (
            <div className="empty-state glass-card rounded-2xl">
              <span className="material-symbols-outlined" style={{ fontSize: '4rem', color: 'var(--primary-accent)', opacity: 0.5 }}>analytics</span>
              <h2>No Health Score Available</h2>
              <p>Take the 5-minute quiz to generate your custom Money Health Score and unlock Gemini's personalized financial recommendations.</p>
              <Link to="/health-score" className="btn-primary">
                Take the Quiz
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          )}

          {/* FIRE Plan CTA */}
          <section className="cta-banner">
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,255,136,0.2), transparent)', zIndex: 0 }}></div>
            <div className="cta-banner-inner">
              <div style={{ maxWidth: '36rem' }}>
                <h2 style={{ fontSize: '1.875rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.2 }}>
                  Ready for your <span className="highlight">FIRE roadmap?</span>
                </h2>
                <p style={{ color: 'rgba(240,244,255,0.6)', fontSize: '1.125rem' }}>
                  Calculate your Financial Independence, Retire Early age with AI-powered precision and market-risk modeling.
                </p>
              </div>
              <Link to="/fire-planner" className="btn-primary" style={{ padding: '1rem 2.5rem' }}>
                Generate My Plan
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer" style={{ marginTop: '0', background: 'transparent' }}>
        <p style={{ fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(240,244,255,0.4)', textAlign: 'center' }}>
          © 2026 MoneyMentor AI. Built for the Future of Finance. Powered by Advanced AI.
        </p>
      </footer>
    </div>
  );
}
