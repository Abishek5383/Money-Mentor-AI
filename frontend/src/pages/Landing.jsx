import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

export default function Landing() {
  return (
    <div className="landing-page">
      <div className="grid-dots"></div>
      
      <header className="header">
        <div className="logo">MoneyMentor AI</div>
        <nav className="nav">
          <Link to="/" className="active">Home</Link>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <Link to="/login" className="login-link">
            Log In <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>login</span>
          </Link>
        </nav>
      </header>

      <main className="main-content">
        <section className="hero">
          <h1 className="display-lg text-primary" style={{ marginBottom: '2rem' }}>
            Your AI Financial Advisor.<br/>
            <span className="text-gradient">Free. Forever.</span>
          </h1>
          <p className="hero-subtext">
            95% of Indians don't have a financial plan. Most financial advisors cost <span className="font-num highlight">₹25,000/year</span> and serve only the rich. MoneyMentor changes that — powered by Gemini AI.
          </p>
          <div className="hero-actions">
            <Link to="/health-score" className="btn-primary">
              Check My Money Health
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <Link to="/register" className="btn-ghost">
              Plan My FIRE Journey
              <span className="material-symbols-outlined">local_fire_department</span>
            </Link>
          </div>
        </section>

        <section className="stats-row">
          <div className="glass-card stat-card">
            <span className="material-symbols-outlined bg-icon">trending_up</span>
            <div className="stat-value font-num">14 Cr+</div>
            <div className="label-md">Demat Accounts</div>
          </div>
          <div className="glass-card stat-card">
            <span className="material-symbols-outlined bg-icon">payments</span>
            <div className="stat-value font-num">₹25,000/yr</div>
            <div className="label-md">Average Advisor Fee</div>
          </div>
          <div className="glass-card stat-card">
            <span className="material-symbols-outlined bg-icon">bolt</span>
            <div className="stat-value font-num">5 Minutes</div>
            <div className="label-md">To Your Complete Plan</div>
          </div>
        </section>

        <section className="bento-grid">
          {/* Money Health Score */}
          <div className="glass-card bento-item col-8">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div className="icon-box">
                <span className="material-symbols-outlined">medical_services</span>
              </div>
              <span className="bento-num">01</span>
            </div>
            <div>
              <h3 className="bento-title">Money Health Score</h3>
              <p className="bento-text" style={{ maxWidth: '28rem' }}>
                Get a comprehensive diagnosis of your financial vital signs. From emergency funds to debt-to-income ratios, see exactly where you stand in seconds.
              </p>
            </div>
          </div>

          {/* AI Money Chat */}
          <div className="glass-card bento-item col-4" style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
              <div className="icon-box">
                <span className="material-symbols-outlined">forum</span>
              </div>
              <div>
                <h3 className="bento-title">AI Money Chat</h3>
                <p className="bento-text">
                  Personalized financial advice powered by Gemini. Ask anything about taxes, SIPs, or home loans.
                </p>
              </div>
            </div>
            <div className="bento-glow"></div>
          </div>

          {/* FIRE Path Planner */}
          <div className="glass-card bento-item col-4">
            <div className="icon-box">
              <span className="material-symbols-outlined">local_fire_department</span>
            </div>
            <div>
              <h3 className="bento-title">FIRE Path Planner</h3>
              <p className="bento-text">
                Financial Independence, Retire Early. Calculate your "Magic Number" and get a step-by-step investment map to reach it before 45.
              </p>
            </div>
          </div>

          {/* Market Analysis Visual */}
          <div className="glass-card bento-item col-8 bento-pulse">
            <div className="pulse-bg"></div>
            <div className="pulse-text">
              <h3 className="bento-title">Real-time Pulse</h3>
              <p className="bento-text">
                MoneyMentor scans the Indian market indices and news 24/7, keeping your plan updated with the latest economic shifts.
              </p>
            </div>
            <div className="pulse-chart">
              <svg fill="none" height="80" viewBox="0 0 200 80" width="200" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 60L20 65L40 50L60 55L80 30L100 40L120 20L140 25L160 10L180 15L200 5" stroke="#00FF88" strokeWidth="2"></path>
                <path d="M0 60L20 65L40 50L60 55L80 30L100 40L120 20L140 25L160 10L180 15L200 5V80H0V60Z" fill="url(#paint0_linear)" fillOpacity="0.1"></path>
                <defs>
                  <linearGradient id="paint0_linear" x1="100" x2="100" y1="5" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00FF88"></stop>
                    <stop offset="1" stopColor="#00FF88" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <div className="logo">MoneyMentor AI</div>
          <div className="footer-links">
            <a href="#">Hackathon Info</a>
            <a href="#">AI Ethics</a>
            <a href="#">Privacy</a>
          </div>
        </div>
        <div className="footer-bottom">
          Built for ET AI Hackathon 2026 · Powered by Gemini AI<br/>
          © 2026 MoneyMentor AI. Built for the Future of Finance. Powered by Advanced AI.
        </div>
      </footer>
    </div>
  );
}
