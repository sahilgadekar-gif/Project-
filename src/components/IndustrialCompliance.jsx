import React, { useState } from 'react';
import { Building2, ShieldAlert, CheckCircle2, AlertTriangle, ChevronDown, ChevronUp, FileText } from 'lucide-react';

function IndustrialCompliance({ factories, minimal = false }) {
  const [expandedFactory, setExpandedFactory] = useState(null);

  const getESGGrade = (score) => {
    if (score >= 90) return 'A+';
    if (score >= 80) return 'A';
    if (score >= 70) return 'B';
    if (score >= 60) return 'C';
    return 'D';
  };

  const getComplianceBadge = (status) => {
    switch (status) {
      case 'Compliant':
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '0.2rem 0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--primary)', border: '1px solid var(--primary)', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 'bold' }}>
            <CheckCircle2 size={10} /> COMPLIANT
          </span>
        );
      case 'Warning':
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '0.2rem 0.5rem', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', border: '1px solid var(--warning)', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 'bold' }}>
            <AlertTriangle size={10} /> WARNING
          </span>
        );
      case 'Breached':
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '0.2rem 0.5rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: '1px solid var(--danger)', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 'bold' }}>
            <ShieldAlert size={10} /> BREACHED
          </span>
        );
      default:
        return null;
    }
  };

  if (minimal) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {factories.map(fac => {
          const loadPercent = Math.round((fac.emissionsRate / fac.maxAllowed) * 100);
          return (
            <div key={fac.id} className="glass-panel" style={{ padding: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ padding: '0.5rem', borderRadius: '8px', background: 'rgba(6, 182, 212, 0.1)', color: 'var(--secondary)' }}>
                  <Building2 size={16} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>{fac.name}</h4>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>ESG Grade: {getESGGrade(fac.esgScore)} ({fac.esgScore} pts)</span>
                </div>
              </div>

              <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  {fac.emissionsRate} kg/hr
                </span>
                {getComplianceBadge(fac.complianceStatus)}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Full Screen Mode
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {factories.map(fac => {
        const isExpanded = expandedFactory === fac.id;
        const loadPercent = Math.min(100, Math.round((fac.emissionsRate / fac.maxAllowed) * 100));
        
        // Progress bar color based on compliance
        const barColor = fac.complianceStatus === 'Breached' ? 'var(--danger)' : 
                         (fac.complianceStatus === 'Warning' ? 'var(--warning)' : 'var(--primary)');

        return (
          <div key={fac.id} className="factory-card glass-panel">
            
            {/* Main Details Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ padding: '0.75rem', borderRadius: '10px', background: 'rgba(6, 182, 212, 0.1)', color: 'var(--secondary)' }}>
                  <Building2 size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)' }}>{fac.name}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Plant ID: IND-{fac.id.toUpperCase()}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Emissions Rate</span>
                  <strong style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{fac.emissionsRate} kg/hr</strong>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Legal Cap</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{fac.maxAllowed} kg/hr</span>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>ESG Rating</span>
                  <span className="esg-score-badge">{getESGGrade(fac.esgScore)}</span>
                </div>

                <div>
                  {getComplianceBadge(fac.complianceStatus)}
                </div>

                <button 
                  className="btn btn-secondary" 
                  style={{ padding: '0.3rem', borderRadius: '50%' }}
                  onClick={() => setExpandedFactory(isExpanded ? null : fac.id)}
                >
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
              </div>
            </div>

            {/* Load Capacity Bar */}
            <div style={{ marginTop: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                <span>Emissions Threshold Utilization</span>
                <span>{loadPercent}% Capacity</span>
              </div>
              <div className="factory-bar-bg">
                <div 
                  className="factory-bar-fill" 
                  style={{ 
                    width: `${loadPercent}%`,
                    backgroundColor: barColor,
                    boxShadow: `0 0 8px ${barColor}`
                  }}
                ></div>
              </div>
            </div>

            {/* Expanded ESG Analytics Details */}
            {isExpanded && (
              <div style={{ 
                marginTop: '1rem', 
                paddingTop: '1rem', 
                borderTop: '1px solid rgba(255,255,255,0.05)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1.5rem',
                animation: 'slide-in-bottom 0.25s ease-out'
              }}>
                <div>
                  <h5 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    ESG Performance Breakdown
                  </h5>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Secondary Recycled Materials Index:</span>
                      <strong style={{ color: 'var(--primary)' }}>{(fac.esgScore * 0.95).toFixed(0)}%</strong>
                    </li>
                    <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Renewable Power Usage Ratio:</span>
                      <strong style={{ color: 'var(--primary)' }}>{(fac.esgScore * 0.85).toFixed(0)}%</strong>
                    </li>
                    <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Fugitive Greenhouse Gas Methane Seal:</span>
                      <strong style={{ color: fac.complianceStatus === 'Breached' ? 'var(--danger)' : 'var(--primary)' }}>
                        {fac.complianceStatus === 'Breached' ? 'Fail' : 'Pass'}
                      </strong>
                    </li>
                  </ul>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.5rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.02)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                    <strong>Regulatory Audit Action Required:</strong> {fac.complianceStatus === 'Breached' 
                      ? 'Immediate automated enforcement fine of $5,000/hr dispatched.' 
                      : (fac.complianceStatus === 'Warning' ? 'Carbon cap threshold approached. Inspect flue seals.' : 'Facility operations running within standard limits.')}
                  </div>
                </div>
              </div>
            )}

          </div>
        );
      })}
    </div>
  );
}

export default IndustrialCompliance;
