import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './FirePlanner.css';

export default function FirePlanner() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    current_savings: '',
    existing_investments: '',
    risk_profile: 'Moderate',
  });

  const [goals, setGoals] = useState([
    { name: '', target_amount: '', years_to_achieve: '' }
  ]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleGoalChange = (index, field, value) => {
    const newGoals = [...goals];
    newGoals[index][field] = value;
    setGoals(newGoals);
  };

  const addGoal = () => {
    setGoals([...goals, { name: '', target_amount: '', years_to_achieve: '' }]);
  };

  const removeGoal = (index) => {
    const newGoals = [...goals];
    newGoals.splice(index, 1);
    setGoals(newGoals);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Validate required fields
    if (!formData.current_savings || !formData.existing_investments) {
      alert("Please fill in current savings and investments.");
      setLoading(false);
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const payload = {
        current_savings: parseFloat(formData.current_savings),
        existing_investments: parseFloat(formData.existing_investments),
        risk_profile: formData.risk_profile,
        goals: goals.filter(g => g.name && g.target_amount && g.years_to_achieve).map(g => ({
          name: g.name,
          target_amount: parseFloat(g.target_amount),
          years_to_achieve: parseInt(g.years_to_achieve)
        }))
      };

      const response = await axios.post('http://localhost:8000/fire-planner/generate', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setResult(response.data);
    } catch (err) {
      console.error(err);
      alert("Failed to generate FIRE plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#080B12] min-h-screen relative overflow-hidden">
      {/* Background Decor */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-container/5 blur-[120px] rounded-full -z-10"></div>
      
      <nav className="dashboard-nav">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div className="logo text-[#00FF88]">MoneyMentor AI</div>
        </Link>
        <div className="nav-links">
          <Link to="/dashboard">Back to Dashboard</Link>
        </div>
      </nav>

      <main className="fire-container">
        <header className="fire-header">
          <h1 className="fire-header-title">
            <span className="material-symbols-outlined" style={{ color: 'var(--primary-accent)' }}>local_fire_department</span>
            FIRE Path Planner
          </h1>
          <p className="fire-header-subtitle">
            Engineer your journey to Financial Independence and Retire Early with Gemini's advanced financial modeling.
          </p>
        </header>

        {loading ? (
          <div className="loader-container glass-card rounded-2xl">
            <div className="pulse-ring">
              <span className="material-symbols-outlined text-[#080B12]">psychology</span>
            </div>
            <h2 className="text-xl font-bold">Gemini is analyzing your finances...</h2>
            <p className="text-[#F0F4FF]/50">Crunching tax codes and market returns to build your roadmap.</p>
          </div>
        ) : result ? (
          <div className="fire-layout" style={{ gridTemplateColumns: '1fr' }}>
            <section className="fire-hero-result">
              <h2 className="label-md mb-2">Projected Financial Independence Age</h2>
              <div className="fire-age-display">{result.fire_age}</div>
              <p className="text-[#F0F4FF]/70 max-w-lg mb-6">{result.ai_summary}</p>
              
              <div className="sip-display">
                Required Monthly SIP: ₹{result.monthly_sip_needed.toLocaleString('en-IN')}
              </div>
            </section>

            <section className="glass-card rounded-2xl p-8" style={{ gridColumn: 'span 1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--primary-accent)' }}>pie_chart</span>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Optimal Asset Allocation</h2>
              </div>
              <div className="allocation-grid">
                {Object.entries(result.asset_allocation).map(([asset, percent]) => (
                  <div key={asset} className="alloc-item">
                    <div className="font-num" style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-accent)', marginBottom: '0.5rem' }}>{percent}%</div>
                    <div className="label-md" style={{ color: 'rgba(240,244,255,0.7)' }}>{asset.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full" style={{ gridColumn: '1 / -1' }}>
              <section className="glass-card rounded-2xl p-8">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--primary-accent)' }}>auto_awesome</span>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Tax & Insurance Optimization</h2>
                </div>
                
                <h3 className="label-md text-primary-container mb-3 mt-4">Tax Saving Moves (80C, etc.)</h3>
                <ul className="bullet-list mb-6">
                  {result.tax_saving_moves.map((move, i) => (
                    <li key={i}><span className="material-symbols-outlined">check_circle</span> {move}</li>
                  ))}
                </ul>

                <h3 className="label-md text-primary-container mb-3 mt-6">Insurance Gaps to Fix</h3>
                <ul className="bullet-list">
                  {result.insurance_gaps.map((gap, i) => (
                    <li key={i}><span className="material-symbols-outlined" style={{ color: '#FFB800' }}>warning</span> {gap}</li>
                  ))}
                </ul>
              </section>

              <section className="glass-card rounded-2xl p-8">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--primary-accent)' }}>flag</span>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Goal Execution Plan</h2>
                </div>
                
                <div className="flex flex-col gap-4">
                  {result.goal_plans.map((goal, i) => (
                    <div key={i} className="plan-card">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg">{goal.goal}</h3>
                        <span className="text-xs px-2 py-1 bg-white/5 rounded-full text-[#F0F4FF]/70">{goal.years} Years</span>
                      </div>
                      <div className="font-mono text-primary-container mb-3 tracking-wide">Target: ₹{goal.target_amount.toLocaleString('en-IN')}</div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-3 p-3 bg-black/20 rounded-lg">
                        <div>
                          <p className="text-[10px] text-[#F0F4FF]/50 uppercase tracking-widest mb-1">Monthly SIP</p>
                          <p className="font-mono text-sm font-bold">₹{goal.monthly_sip.toLocaleString('en-IN')}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[#F0F4FF]/50 uppercase tracking-widest mb-1">Instrument</p>
                          <p className="text-sm font-bold truncate" title={goal.recommended_instrument}>{goal.recommended_instrument}</p>
                        </div>
                      </div>
                      
                      <p className="text-xs text-[#F0F4FF]/60 leading-relaxed italic border-l-2 border-white/10 pl-3">"{goal.rationale}"</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
            
            <div className="w-full text-center mt-4" style={{ gridColumn: '1 / -1' }}>
              <button className="btn-primary" onClick={() => setResult(null)}>
                Recalculate Plan
                <span className="material-symbols-outlined">refresh</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="fire-layout">
            <section className="glass-card rounded-2xl p-8 h-fit">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Current State</h2>
              <p className="text-[#F0F4FF]/60 text-sm mb-6">Enter your baseline financial metrics.</p>
              
              <form onSubmit={handleGenerate} className="fire-form-section">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="current_savings">Liquid Savings (₹)</label>
                    <div className="input-icon-wrapper">
                      <input className="input-neon font-num" id="current_savings" type="number" placeholder="500000" value={formData.current_savings} onChange={handleInputChange} required />
                      <span className="material-symbols-outlined">account_balance</span>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="existing_investments">Existing Investments (₹)</label>
                    <div className="input-icon-wrapper">
                      <input className="input-neon font-num" id="existing_investments" type="number" placeholder="1200000" value={formData.existing_investments} onChange={handleInputChange} required />
                      <span className="material-symbols-outlined">trending_up</span>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="risk_profile">Risk Profile</label>
                  <div className="input-icon-wrapper">
                    <select 
                      className="input-neon" 
                      id="risk_profile" 
                      value={formData.risk_profile} 
                      onChange={handleInputChange} 
                      required
                      style={{ appearance: 'none' }}
                    >
                      <option value="Conservative">Conservative</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Aggressive">Aggressive</option>
                    </select>
                    <span className="material-symbols-outlined" style={{ pointerEvents: 'none' }}>expand_more</span>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Life Goals</h2>
                      <p className="text-[#F0F4FF]/60 text-sm">Add milestone goals to your timeline.</p>
                    </div>
                    <button type="button" className="btn-add-goal" onClick={addGoal}>
                      <span className="material-symbols-outlined">add</span> Add
                    </button>
                  </div>

                  <div className="goals-container">
                    {goals.map((goal, index) => (
                      <div key={index} className="goal-item">
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label">Goal Name</label>
                          <input className="input-neon" type="text" placeholder="e.g. Dream House" value={goal.name} onChange={(e) => handleGoalChange(index, 'name', e.target.value)} required />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label">Target (₹)</label>
                          <input className="input-neon font-num" type="number" placeholder="5000000" value={goal.target_amount} onChange={(e) => handleGoalChange(index, 'target_amount', e.target.value)} required />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label">Years</label>
                          <input className="input-neon font-num" type="number" placeholder="10" value={goal.years_to_achieve} onChange={(e) => handleGoalChange(index, 'years_to_achieve', e.target.value)} required />
                        </div>
                        {goals.length > 1 && (
                          <button type="button" className="btn-remove-goal" onClick={() => removeGoal(index)} title="Remove Goal">
                            <span className="material-symbols-outlined">delete</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full mt-6" style={{ padding: '1rem' }}>
                  <span className="material-symbols-outlined">auto_awesome</span>
                  Generate AI Retirement Path
                </button>
              </form>
            </section>

            <section className="hidden lg:flex flex-col items-center justify-center text-center p-8 glass-card rounded-2xl relative overflow-hidden">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-container/10 blur-[100px] rounded-full"></div>
               <span className="material-symbols-outlined" style={{ fontSize: '5rem', color: 'var(--primary-accent)', opacity: 0.2, marginBottom: '1.5rem' }}>timeline</span>
               <h2 className="text-2xl font-bold mb-4">Your Roadmap Awaits</h2>
               <p className="text-[#F0F4FF]/60 max-w-sm">
                 MoneyMentor uses Gemini strictly trained securely on Indian financial ecosystems like PPF, ELSS, and domestic mutual funds to provide a highly realistic roadmap to hit your FIRE age.
               </p>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
