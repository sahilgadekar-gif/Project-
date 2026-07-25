import React from 'react';
import { Leaf, Sliders, ShieldCheck, Zap, Sparkles, Smile } from 'lucide-react';

function PolicySimulation({ policies, onChange }) {
  const handleEVChange = (e) => {
    onChange({ ...policies, evTransition: parseInt(e.target.value) });
  };

  const handleSmartBinChange = (e) => {
    onChange({ ...policies, smartBinDensity: parseInt(e.target.value) });
  };

  const handleIndCapChange = (e) => {
    onChange({ ...policies, industrialCap: e.target.checked });
  };

  const handleEducationChange = (val) => {
    onChange({ ...policies, sortingEducation: val });
  };

  // Dynamic Projection calculations
  const projectedDailyReduction = Math.round(
    (policies.evTransition * 12.5) + 
    (policies.industrialCap ? 450 : 0) + 
    ((policies.sortingEducation - 1) * 320)
  );

  const complianceYear = policies.evTransition > 70 && policies.industrialCap ? '2030 (Accredited)' : (policies.evTransition > 40 || policies.industrialCap ? '2035 (Optimistic)' : '2045 (Delayed)');
  
  // Calculate citizen satisfaction
  let citizenSatisfaction = 65;
  citizenSatisfaction += Math.round(policies.evTransition * 0.2); // EV green environment increases +20 max
  citizenSatisfaction += Math.round((policies.smartBinDensity - 40) * 0.15); // more bins = cleaner city
  if (policies.industrialCap) citizenSatisfaction -= 8; // heavy regulations cause mild local job concern
  citizenSatisfaction = Math.min(100, Math.max(10, citizenSatisfaction));

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
      
      {/* Left Column: Sliders and Toggles */}
      <div className="policy-control-group">
        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
          <Sliders size={16} className="text-secondary" />
          Active Municipal Directives
        </h4>

        {/* EV Slider */}
        <div className="slider-container">
          <div className="slider-header">
            <span>EV Logistics & Fleet Subsidy</span>
            <span className="slider-value">{policies.evTransition}% fleet EV</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={policies.evTransition} 
            onChange={handleEVChange} 
          />
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
            Reduces vehicle-related PM2.5 and urban greenhouse gas emissions.
          </span>
        </div>

        {/* Smart Bin Coverage Slider */}
        <div className="slider-container" style={{ marginTop: '0.5rem' }}>
          <div className="slider-header">
            <span>Smart Bin Network Density</span>
            <span className="slider-value">{policies.smartBinDensity}% zone coverage</span>
          </div>
          <input 
            type="range" 
            min="10" 
            max="100" 
            value={policies.smartBinDensity} 
            onChange={handleSmartBinChange} 
          />
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
            Distributes sorting workload; slows down average bin overflow events.
          </span>
        </div>

        {/* Industrial Cap Toggle */}
        <div className="toggle-switch-container" style={{ marginTop: '0.5rem', padding: '0.5rem 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', maxWidth: '75%' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>Enforce Industry Emission Cap</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Imposes legal caps on factories B & A emissions. Drops local NOx levels.</span>
          </div>
          <label className="toggle-switch">
            <input type="checkbox" checked={policies.industrialCap} onChange={handleIndCapChange} />
            <span className="toggle-slider"></span>
          </label>
        </div>

        {/* Education Multiplier Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>Waste Sorting Public Campaigns</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginTop: '2px' }}>
            {[1.0, 1.25, 1.5, 2.0].map(val => (
              <button 
                key={val}
                className={`btn ${policies.sortingEducation === val ? '' : 'btn-secondary'}`}
                style={{ fontSize: '0.75rem', padding: '0.4rem' }}
                onClick={() => handleEducationChange(val)}
              >
                {val}x Effort
              </button>
            ))}
          </div>
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Increases citizen sorting accuracy and slows down average waste accumulation.
          </span>
        </div>

      </div>

      {/* Right Column: projected impacts */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        
        {/* Net Zero Projection */}
        <div className="glass-panel" style={{ padding: '1.25rem', borderLeft: '4px solid var(--primary)' }}>
          <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Leaf size={14} className="text-primary" />
            Projected Climate Impact
          </h4>
          
          <div style={{ margin: '1rem 0' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Daily CO₂ Savings</span>
            <strong style={{ fontSize: '1.75rem', color: 'var(--primary)', fontWeight: '800' }}>
              +{projectedDailyReduction} <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>kg/day</span>
            </strong>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.5rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Net-Zero Compliance Target:</span>
            <strong style={{ color: 'var(--text-primary)' }}>{complianceYear}</strong>
          </div>
        </div>

        {/* Citizen Sentiment Card */}
        <div className="glass-panel" style={{ padding: '1.25rem', borderLeft: '4px solid var(--secondary)' }}>
          <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Smile size={14} className="text-secondary" />
            Citizen Sentiment Analysis
          </h4>

          <div style={{ margin: '1rem 0' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Approval Rating</span>
            <strong style={{ fontSize: '1.75rem', color: 'var(--secondary)', fontWeight: '800' }}>
              {citizenSatisfaction}% <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>positive</span>
            </strong>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.5rem', color: 'var(--text-secondary)' }}>
            <Sparkles size={12} className="text-secondary" />
            <span>
              {citizenSatisfaction > 80 ? 'Exceptional air quality policies! Citizen engagement high.' : 
               (citizenSatisfaction > 60 ? 'Moderate compliance support. Watch job caps impact.' : 'Heavy regulations causing local friction.')}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default PolicySimulation;
