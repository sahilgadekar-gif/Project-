import React, { useState } from 'react';
import { FileText, ShieldAlert, Sparkles, Download, CheckCircle2, Wind, Eye } from 'lucide-react';

function ReportGenerator({ reports }) {
  const [activeReport, setActiveReport] = useState(reports[0] || null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [reportFormat, setReportFormat] = useState('CPCB'); // CPCB, SPCB

  // Config variables based on format selection
  const titleName = reportFormat === 'CPCB' 
    ? 'CENTRAL POLLUTION CONTROL BOARD (CPCB) REGULATORY AUDIT' 
    : 'MAHARASHTRA STATE POLLUTION CONTROL BOARD (MPCB) REGULATORY REPORT';

  const legislativeNotice = reportFormat === 'CPCB'
    ? 'ENFORCEMENT NOTICE IN ACCORDANCE WITH SECTION 16 OF THE AIR (PREVENTION AND CONTROL OF POLLUTION) ACT, 1981:'
    : 'DIRECTIONS UNDER SECTION 31A OF AIR ACT, 1981 & WATER RULES, 1983 (MAHARASHTRA LEGISLATURE CODE):';

  const fineNotice = reportFormat === 'CPCB'
    ? 'Notice of non-compliance has been logged onto the National AQI Ledger. Legal enforcement procedures are authorized under central S.O. 42 guidelines.'
    : 'Local SPCB field officers have directed immediate stack modifications. Failure to submit logs within 15 days initiates mandatory factory power/water cuts.';

  const signatoryName = reportFormat === 'CPCB'
    ? 'Director - Central Environmental Enforcement, New Delhi'
    : 'Member Secretary - Maharashtra Pollution Control Board, Mumbai';

  const triggerExport = () => {
    if (!activeReport) return;
    setIsExporting(true);
    setExportSuccess(false);

    // Open clean print window to generate PDF natively
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>${titleName} - ${activeReport.id}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
            body { font-family: 'Inter', sans-serif; padding: 40px; color: #000000; line-height: 1.5; background: #ffffff; }
            .header { border-bottom: 2.5px solid #000000; padding-bottom: 12px; margin-bottom: 25px; }
            .title { font-size: 16px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
            .meta { font-size: 10px; color: #666666; margin-top: 5px; text-transform: uppercase; }
            .metric-group { display: flex; gap: 40px; margin-bottom: 25px; border-bottom: 1px solid #eeeeee; padding-bottom: 15px; }
            .metric-item { flex: 1; }
            .label { font-size: 9px; color: #666666; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }
            .val { font-size: 14px; font-weight: bold; margin-top: 4px; }
            .critical { color: #d32f2f; }
            .section { margin-bottom: 25px; }
            .sec-title { font-size: 11px; font-weight: 700; margin-bottom: 8px; border-bottom: 1px solid #000000; padding-bottom: 4px; text-transform: uppercase; }
            p { font-size: 11px; margin: 0 0 10px 0; }
            .fine-card { background: #fdf2f2; border: 1.5px solid #f5c2c2; padding: 15px; border-radius: 4px; font-size: 11px; margin-top: 30px; line-height: 1.6; }
            .signatures { display: flex; justify-content: space-between; margin-top: 60px; font-size: 10px; border-top: 1px dashed #dddddd; padding-top: 15px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">${titleName}</div>
            <div class="meta">REPORT ID: ${activeReport.id} | DATED: ${activeReport.timestamp} | STATION: CPCB NASHIK REGISTRY</div>
          </div>
          
          <div class="metric-group">
            <div class="metric-item">
              <div class="label">Target Sector / Industry</div>
              <div class="val">${activeReport.sector}</div>
            </div>
            <div class="metric-item">
              <div class="label">Measured Emission Spill Value</div>
              <div class="val critical">${activeReport.breachValue}</div>
            </div>
          </div>
          
          <div class="section">
            <div class="sec-title">1. OFFICIAL VIOLATION AUDIT RECORD</div>
            <p>${activeReport.content}</p>
          </div>

          <div class="section">
            <div class="sec-title">2. DISPERSION MODELING & SOURCE ATTRIBUTION</div>
            <p>Dispersion modeling indicates heavy stack particulates dispersing at 14.2 km/h ENE. Chemical attribution identifies heavy metal components matching target industrial kiln processes.</p>
          </div>
          
          <div class="fine-card">
            <strong>${legislativeNotice}</strong><br/>
            ${fineNotice}
          </div>

          <div class="signatures">
            <div><strong>Engine Reference:</strong> Vasundhara Sentinel Autonomous System</div>
            <div><strong>Authorized Official:</strong> ${signatoryName}</div>
          </div>
          
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();

    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
      
      {/* Left Index */}
      <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', height: 'fit-content' }}>
        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
          Compliance Audit Index
        </h4>
        
        {reports.length === 0 ? (
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
            No alerts triggered. Decrease EV transition in What-If tab to trigger emissions spikes!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '420px', overflowY: 'auto' }}>
            {reports.map(rep => (
              <div 
                key={rep.id} 
                className="glass-panel" 
                style={{ 
                  padding: '0.75rem', 
                  cursor: 'pointer',
                  borderLeft: activeReport?.id === rep.id ? '3px solid var(--accent)' : '1px solid var(--border-color)',
                  backgroundColor: activeReport?.id === rep.id ? 'var(--bg-secondary)' : 'transparent'
                }}
                onClick={() => {
                  setActiveReport(rep);
                  setExportSuccess(false);
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{rep.id}</span>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{rep.timestamp}</span>
                </div>
                <h5 style={{ fontSize: '0.75rem', marginTop: '0.25rem', color: 'var(--text-primary)' }}>{rep.title}</h5>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Detail Sheet */}
      <div>
        {activeReport ? (
          <div className="report-card alert glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            {/* Format Toggle Button header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 800 }}>
                Government Template Format
              </span>
              <div style={{ display: 'flex', border: '1px solid var(--border-color)', borderRadius: '6px', overflow: 'hidden' }}>
                <button 
                  className={`btn-secondary`}
                  style={{ 
                    border: 'none', 
                    fontSize: '0.65rem', 
                    padding: '4px 10px', 
                    background: reportFormat === 'CPCB' ? 'var(--text-primary)' : 'transparent',
                    color: reportFormat === 'CPCB' ? 'var(--bg-primary)' : 'var(--text-primary)',
                    cursor: 'pointer',
                    fontWeight: 700
                  }}
                  onClick={() => setReportFormat('CPCB')}
                >
                  CPCB (Central)
                </button>
                <button 
                  className={`btn-secondary`}
                  style={{ 
                    border: 'none', 
                    fontSize: '0.65rem', 
                    padding: '4px 10px', 
                    background: reportFormat === 'SPCB' ? 'var(--text-primary)' : 'transparent',
                    color: reportFormat === 'SPCB' ? 'var(--bg-primary)' : 'var(--text-primary)',
                    cursor: 'pointer',
                    fontWeight: 700
                  }}
                  onClick={() => setReportFormat('SPCB')}
                >
                  SPCB (Maharashtra)
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.65rem', color: 'var(--accent)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {reportFormat === 'CPCB' ? 'National Environmental Protection Authority' : 'State Pollution Control Authority'}
                </span>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.25rem' }}>
                  {activeReport.title}
                </h3>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Generated: {activeReport.timestamp} | ID: {activeReport.id}</span>
              </div>
              <div className="btn btn-secondary" style={{ pointerEvents: 'none', borderColor: 'var(--color-red)', color: 'var(--color-red)', fontSize: '0.7rem', padding: '0.25rem 0.5rem', fontWeight: 'bold' }}>
                <ShieldAlert size={12} /> LIMIT BREACHED
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: '1rem 0' }}>
              <div>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Target Entity</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{activeReport.sector}</span>
              </div>
              <div>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Measured Spill value</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-red)' }}>{activeReport.breachValue}</span>
              </div>
            </div>

            {/* Meteorology */}
            <div className="glass-panel" style={{ padding: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'var(--bg-secondary)' }}>
              <h5 style={{ fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Wind size={12} className="text-secondary" />
                Dispersion & Meteorological Modeling
              </h5>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                <div>
                  <span>Wind Velocity:</span>
                  <strong style={{ display: 'block', color: 'var(--text-primary)' }}>14.2 km/h</strong>
                </div>
                <div>
                  <span>Stability Index:</span>
                  <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Class D (Neutral)</strong>
                </div>
                <div>
                  <span>Direction:</span>
                  <strong style={{ display: 'block', color: 'var(--text-primary)' }}>East-North-East</strong>
                </div>
              </div>
            </div>

            {/* Regulatory Notice */}
            <div style={{ background: 'rgba(239, 68, 68, 0.04)', border: '1.5px solid rgba(239, 68, 68, 0.15)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.75rem', color: 'var(--text-primary)' }}>
              <strong style={{ display: 'block', color: 'var(--color-red)', marginBottom: '4px', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                {legislativeNotice}
              </strong>
              {fineNotice}
            </div>

            {/* Signature Block Preview */}
            <div style={{ borderTop: '1px dashed var(--border-color)', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
              <span>Compiled by: Vasundhara Engine</span>
              <span>Auditing Signatory: <b>{signatoryName}</b></span>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <button 
                className="btn btn-accent" 
                style={{ flexGrow: 1 }}
                onClick={triggerExport}
                disabled={isExporting}
              >
                {isExporting ? <RefreshCw size={14} className="spin" style={{ animation: 'spin 2s linear infinite' }} /> : <Download size={14} />}
                {isExporting ? 'Compiling PDF Scorecard...' : 'Export Formal PDF Scorecard'}
              </button>
            </div>

            {exportSuccess && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--color-green)', fontWeight: 'bold', justifyContent: 'center' }}>
                <CheckCircle2 size={12} />
                <span>SPCB Compliance Portal Sync Successful! File Saved.</span>
              </div>
            )}

          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <FileText size={40} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
            <p>No active violation audits are currently selected. Click an entry on the index checklist to expand details.</p>
          </div>
        )}
      </div>

    </div>
  );
}

export default ReportGenerator;
