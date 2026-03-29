import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './HealthCheck.css';

export default function HealthCheck() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [emergencyMonths, setEmergencyMonths] = useState(3);
  const [hasTerm, setHasTerm] = useState(false);
  const [hasHealth, setHasHealth] = useState(false);
  const [investments, setInvestments] = useState([]);
  const [emiPercent, setEmiPercent] = useState(20);
  const [filesItr, setFilesItr] = useState(true);
  const [hasRetirement, setHasRetirement] = useState(false);

  const totalSteps = 6;
  const progressPercent = ((step - 1) / totalSteps) * 100;

  const toggleInvestment = (type) => {
    if (type === 'None') {
      setInvestments(['None']);
      return;
    }
    const newInv = investments.filter(i => i !== 'None');
    if (newInv.includes(type)) {
      setInvestments(newInv.filter(i => i !== type));
    } else {
      setInvestments([...newInv, type]);
    }
  };

  const handleNext = async () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      await submitScore();
    }
  };

  const submitScore = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const payload = {
        emergency_fund_months: emergencyMonths,
        has_term_insurance: hasTerm,
        has_health_insurance: hasHealth,
        investment_types: investments.length ? investments : ['None'],
        emi_percent_of_income: emiPercent,
        files_itr: filesItr,
        has_retirement_corpus: hasRetirement
      };
      
      const response = await axios.post('http://localhost:8000/health-score/calculate', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const u = JSON.parse(userStr);
        u.health_score = response.data;
        localStorage.setItem('user', JSON.stringify(u));
      }
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert("Failed to calculate score. Make sure you are logged in.");
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#080B12] min-h-screen flex flex-col">
      <header className="dashboard-nav">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div className="logo text-[#00FF88]">MoneyMentor AI</div>
        </Link>
        <div className="nav-links">
          <Link to="/dashboard">Exit Quiz</Link>
        </div>
      </header>

      <main className="health-container">
        <div className="quiz-wrapper">
          <div className="progress-section">
            <div className="progress-header">
              <span className="step-indicator">Step {step} of {totalSteps}</span>
              <span className="progress-percent">{Math.round(progressPercent)}% Complete</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>

          <div className="glass-card quiz-card">
            <div className="quiz-glow"></div>
            
            {step === 1 && (
              <>
                <h1 className="quiz-question">How many months of expenses do you have saved as an emergency fund?</h1>
                <div style={{ padding: '2rem 0' }}>
                  <div className="value-display">{emergencyMonths} <span className="value-unit">months</span></div>
                  <div className="slider-wrapper">
                    <input 
                      type="range" 
                      min="0" max="12" step="1"
                      value={emergencyMonths} 
                      onChange={(e) => setEmergencyMonths(parseFloat(e.target.value))} 
                      className="custom-slider"
                      style={{ background: 'linear-gradient(to right, #FF4D6D, #FFB800, #00FF88)' }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '10px', color: 'rgba(240,244,255,0.3)', textTransform: 'uppercase' }}>
                      <span>0 months</span>
                      <span>6 months</span>
                      <span>12+ months</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h1 className="quiz-question">Do you have active Life and Health insurance?</h1>
                <div className="checkbox-grid">
                  <div className={`option-box ${hasTerm ? 'selected' : ''}`} onClick={() => setHasTerm(!hasTerm)}>
                    <span className="material-symbols-outlined">{hasTerm ? 'check_box' : 'check_box_outline_blank'}</span>
                    <span>Term Life Insurance</span>
                  </div>
                  <div className={`option-box ${hasHealth ? 'selected' : ''}`} onClick={() => setHasHealth(!hasHealth)}>
                    <span className="material-symbols-outlined">{hasHealth ? 'check_box' : 'check_box_outline_blank'}</span>
                    <span>Health Insurance</span>
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h1 className="quiz-question">What types of investments do you currently hold?</h1>
                <div className="checkbox-grid">
                  {['MF', 'Stocks', 'FD', 'PPF', 'NPS', 'Gold', 'None'].map(type => (
                    <div key={type} className={`option-box ${investments.includes(type) ? 'selected' : ''}`} onClick={() => toggleInvestment(type)}>
                      <span className="material-symbols-outlined">{investments.includes(type) ? 'check_box' : 'check_box_outline_blank'}</span>
                      <span>{type}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <h1 className="quiz-question">What percentage of your income goes towards EMIs/Debt?</h1>
                <div style={{ padding: '2rem 0' }}>
                  <div className="value-display" style={{ color: emiPercent > 40 ? 'var(--error-danger)' : 'var(--primary-accent)' }}>{emiPercent} <span className="value-unit">%</span></div>
                  <div className="slider-wrapper">
                    <input 
                      type="range" min="0" max="100" step="5"
                      value={emiPercent} 
                      onChange={(e) => setEmiPercent(parseFloat(e.target.value))} 
                      className="custom-slider"
                      style={{ background: 'linear-gradient(to right, #00FF88, #FFB800, #FF4D6D)' }}
                    />
                  </div>
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <h1 className="quiz-question">Do you regularly file your Income Tax Returns (ITR)?</h1>
                <div className="checkbox-grid">
                  <div className={`option-box ${filesItr === true ? 'selected' : ''}`} onClick={() => setFilesItr(true)}>
                    <span className="material-symbols-outlined">{filesItr === true ? 'radio_button_checked' : 'radio_button_unchecked'}</span>
                    <span>Yes, every year</span>
                  </div>
                  <div className={`option-box ${filesItr === false ? 'selected' : ''}`} onClick={() => setFilesItr(false)}>
                    <span className="material-symbols-outlined">{filesItr === false ? 'radio_button_checked' : 'radio_button_unchecked'}</span>
                    <span>No</span>
                  </div>
                </div>
              </>
            )}

            {step === 6 && (
              <>
                <h1 className="quiz-question">Have you started saving specifically for retirement?</h1>
                <div className="checkbox-grid">
                  <div className={`option-box ${hasRetirement === true ? 'selected' : ''}`} onClick={() => setHasRetirement(true)}>
                    <span className="material-symbols-outlined">{hasRetirement === true ? 'radio_button_checked' : 'radio_button_unchecked'}</span>
                    <span>Yes, I have a corpus</span>
                  </div>
                  <div className={`option-box ${hasRetirement === false ? 'selected' : ''}`} onClick={() => setHasRetirement(false)}>
                    <span className="material-symbols-outlined">{hasRetirement === false ? 'radio_button_checked' : 'radio_button_unchecked'}</span>
                    <span>No, not yet</span>
                  </div>
                </div>
              </>
            )}

            <div className="quiz-footer">
              <button onClick={handleNext} disabled={loading} className="btn-primary" style={{ padding: '1rem 2.5rem' }}>
                {loading ? 'Analyzing with Gemini...' : (step === totalSteps ? 'Calculate Health Score' : 'Next Step')}
                <span className="material-symbols-outlined">{step === totalSteps ? 'auto_awesome' : 'arrow_forward'}</span>
              </button>
            </div>
          </div>

          <div className="context-tip">
            <span className="material-symbols-outlined" style={{ color: 'var(--tertiary-warning)' }}>lightbulb</span>
            <p>
              {step === 1 && "Financial experts recommend keeping 3 to 6 months of living expenses in a liquid savings account for unforeseen circumstances."}
              {step === 2 && "Term insurance protects your dependents, while health insurance protects your savings from medical emergencies."}
              {step === 3 && "Diversification across asset classes like equities (MF/Stocks) and fixed income (FD/PPF) reduces your overall portfolio risk."}
              {step === 4 && "Ideally, your total EMI obligations should not exceed 30% to 40% of your take-home income."}
              {step === 5 && "Filing ITR is crucial not just for compliance, but for easing loan approvals and visa processing."}
              {step === 6 && "The power of compounding is strongest when you start retirement planning early in your career."}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
