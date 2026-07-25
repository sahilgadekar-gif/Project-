import React, { useState } from 'react';
import { Camera, RefreshCw, Upload, ShieldAlert, Cpu, ArrowRight } from 'lucide-react';

const PRESETS = [
  {
    id: 'bottle',
    name: 'PET Water Bottle',
    category: 'plastic',
    confidence: 98,
    carbonOffset: 0.15,
    details: 'Standard PET container. Highly recyclable.',
    pathway: 'Melt, shred, and pelletize for secondary textile/packaging supply chains.',
    svg: (
      <svg viewBox="0 0 100 100" className="camera-image-display" style={{ padding: '20px' }}>
        <rect x="42" y="15" width="16" height="12" rx="2" fill="#60a5fa" />
        <rect x="45" y="27" width="10" height="5" fill="#3b82f6" />
        <path d="M 35,40 C 35,32 65,32 65,40 L 65,80 C 65,85 35,85 35,80 Z" fill="#93c5fd" opacity="0.8" />
        <rect x="35" y="52" width="30" height="12" fill="#2563eb" />
        <line x1="40" y1="45" x2="60" y2="45" stroke="#3b82f6" strokeWidth="2" />
        <line x1="40" y1="70" x2="60" y2="70" stroke="#3b82f6" strokeWidth="2" />
      </svg>
    )
  },
  {
    id: 'apple',
    name: 'Eaten Apple Core',
    category: 'organic',
    confidence: 99,
    carbonOffset: 0.08,
    details: 'Biodegradable fruit scrap. Rapid decomposition.',
    pathway: 'Route to Municipal Anaerobic Digestion plant to capture methane for green energy grid.',
    svg: (
      <svg viewBox="0 0 100 100" className="camera-image-display" style={{ padding: '20px' }}>
        {/* Leaf */}
        <path d="M 52,15 C 60,10 65,22 52,22 Z" fill="#10b981" />
        {/* Stem */}
        <path d="M 50,25 C 50,15 54,18 52,15" stroke="#78350f" strokeWidth="3" fill="none" />
        {/* Apple body */}
        <path d="M 50,25 C 38,25 32,35 38,45 C 44,45 42,65 38,65 C 32,75 38,85 50,85 C 62,85 68,75 62,65 C 58,65 56,45 62,45 C 68,35 62,25 50,25 Z" fill="#ef4444" />
        {/* Core eaten bites */}
        <path d="M 38,45 C 46,45 46,65 38,65 Z" fill="#fef08a" />
        <path d="M 62,45 C 54,45 54,65 62,65 Z" fill="#fef08a" />
        {/* Seeds */}
        <circle cx="46" cy="52" r="2" fill="#451a03" />
        <circle cx="54" cy="58" r="2" fill="#451a03" />
      </svg>
    )
  },
  {
    id: 'phone',
    name: 'Legacy Smartphone',
    category: 'e-waste',
    confidence: 94,
    carbonOffset: 3.20,
    details: 'Damaged battery & PCB. Contains heavy metals.',
    pathway: 'Hand over to authorized e-scrap smelter for rare earth element & gold reclamation.',
    svg: (
      <svg viewBox="0 0 100 100" className="camera-image-display" style={{ padding: '20px' }}>
        <rect x="30" y="15" width="40" height="70" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="3" />
        {/* Screen */}
        <rect x="34" y="20" width="32" height="52" rx="2" fill="#0f172a" />
        {/* Home button */}
        <circle cx="50" cy="78" r="3" fill="#475569" />
        {/* Speaker / camera */}
        <rect x="44" y="17" width="12" height="2" rx="1" fill="#475569" />
        {/* Cracks */}
        <line x1="34" y1="35" x2="52" y2="48" stroke="#64748b" strokeWidth="1.5" />
        <line x1="52" y1="48" x2="66" y2="40" stroke="#64748b" strokeWidth="1.5" />
        <line x1="52" y1="48" x2="48" y2="72" stroke="#64748b" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 'battery',
    name: 'Car Lead Battery',
    category: 'hazardous',
    confidence: 91,
    carbonOffset: -1.50, // Negative offset indicates safety compliance cost rather than carbon capture
    details: 'Sulfuric acid and lead components. Highly toxic.',
    pathway: 'Specialized chemical isolation process. Neutralize acid and extract heavy lead safely.',
    svg: (
      <svg viewBox="0 0 100 100" className="camera-image-display" style={{ padding: '20px' }}>
        <rect x="25" y="25" width="50" height="50" rx="4" fill="#1e1b4b" stroke="#312e81" strokeWidth="3" />
        {/* Terminals */}
        <rect x="30" y="18" width="10" height="8" fill="#94a3b8" />
        <rect x="60" y="18" width="10" height="8" fill="#94a3b8" />
        {/* Plus / Minus signs */}
        <text x="35" y="40" fill="#ef4444" fontSize="14" fontWeight="bold" textAnchor="middle">-</text>
        <text x="65" y="40" fill="#22c55e" fontSize="14" fontWeight="bold" textAnchor="middle">+</text>
        {/* Hazard sign */}
        <polygon points="50,45 38,65 62,65" fill="#eab308" />
        <text x="50" y="63" fill="#000" fontSize="11" fontWeight="extrabold" textAnchor="middle">!</text>
      </svg>
    )
  }
];

function EdgeSegregationSim({ onSegregate }) {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedResult, setAnalyzedResult] = useState(null);
  const [isUploaded, setIsUploaded] = useState(false);

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setAnalyzedResult(null);

    // Simulate edge camera processing latency
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzedResult({
        ...selectedPreset,
        cameraName: 'CCTV-Zone-B-08',
        timestamp: new Date().toLocaleTimeString()
      });
    }, 1800);
  };

  const handleCustomUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Simulate uploading a file. Choose a random category
    const categories = ['organic', 'plastic', 'e-waste', 'hazardous', 'metal'];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    
    setIsUploaded(true);
    const mockPreset = {
      id: 'uploaded-item',
      name: file.name.substring(0, 20) || 'Uploaded Image',
      category: randomCategory,
      confidence: Math.floor(Math.random() * 15) + 82, // 82% to 97%
      carbonOffset: parseFloat((Math.random() * 2.5).toFixed(2)),
      details: 'Custom user-uploaded object detected via mobile node scan.',
      pathway: randomCategory === 'organic' 
        ? 'Anaerobic bio-composting in municipality bins.' 
        : (randomCategory === 'plastic' ? 'Secondary grinding and thermal washing.' : 'Advanced sorting facility logistics dispatch.'),
      svg: (
        <svg viewBox="0 0 100 100" className="camera-image-display" style={{ padding: '20px' }}>
          <rect x="20" y="20" width="60" height="60" rx="10" fill="rgba(6, 182, 212, 0.15)" stroke="var(--secondary)" strokeWidth="2" strokeDasharray="4 4" />
          <Camera cx="50" cy="50" className="text-secondary" style={{ width: '40px', height: '40px', transform: 'translate(30px, 30px)' }} />
          <text x="50" y="70" fill="var(--text-secondary)" fontSize="7" textAnchor="middle">IMAGE UPLOADED</text>
        </svg>
      )
    };

    setSelectedPreset(mockPreset);
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzedResult({
        ...mockPreset,
        cameraName: 'Citizen-Mobile-AI',
        timestamp: new Date().toLocaleTimeString()
      });
    }, 2000);
  };

  const executeSortingActuator = () => {
    if (!analyzedResult) return;
    onSegregate?.(analyzedResult);
    // Reset state
    setAnalyzedResult(null);
    setIsUploaded(false);
    setSelectedPreset(PRESETS[0]);
  };

  return (
    <div className="edge-container">
      {/* Left Column: Camera Feed Simulation */}
      <div>
        <div className={`edge-camera-feed ${isAnalyzing ? 'analyzing' : ''}`}>
          <div className="camera-overlay-grid"></div>
          <div className={`camera-scanline ${isAnalyzing ? 'active' : ''}`}></div>
          <div className="camera-target-box">
            <span className="camera-target-corner tl"></span>
            <span className="camera-target-corner tr"></span>
            <span className="camera-target-corner bl"></span>
            <span className="camera-target-corner br"></span>
          </div>

          {/* Telemetry metadata overlay */}
          <div className="camera-telemetry">
            <div>CAM ID: CCTV-ZONE-B-08</div>
            <div>FPS: {isAnalyzing ? '24.2' : '30.0'} | MODE: AUTO_SEG</div>
            <div>NET: YOLO-v10-Waste-Edge [12ms]</div>
            <div>STATUS: {isAnalyzing ? 'PROCESSING...' : 'STANDBY'}</div>
          </div>

          {/* Render selected asset SVG */}
          {selectedPreset.svg}
        </div>

        {/* Preset selections */}
        <div style={{ marginTop: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 800, display: 'block', marginBottom: '0.5rem' }}>
            Choose Mock Waste Target
          </span>
          <div className="edge-presets">
            {PRESETS.map(preset => (
              <div 
                key={preset.id} 
                className={`edge-preset-card ${selectedPreset.id === preset.id ? 'active' : ''}`}
                onClick={() => {
                  if (isAnalyzing) return;
                  setIsUploaded(false);
                  setSelectedPreset(preset);
                  setAnalyzedResult(null);
                }}
              >
                <div style={{ width: '100%', height: '40px', display: 'flex', justifyContent: 'center' }}>
                  {React.cloneElement(preset.svg, { style: { padding: '5px', height: '100%' } })}
                </div>
                <div className="edge-preset-name">{preset.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Upload Trigger */}
        <div style={{ marginTop: '1rem' }}>
          <label className="file-uploader" style={{ display: 'block' }}>
            <Upload className="file-uploader-icon" style={{ margin: '0 auto 6px auto' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 600, display: 'block' }}>Upload Custom Waste Photo</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Simulate citizen camera report segregation</span>
            <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleCustomUpload} disabled={isAnalyzing} />
          </label>
        </div>
      </div>

      {/* Right Column: Classification Results */}
      <div className="edge-results-panel">
        <div className="glass-panel" style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 800 }}>
            Edge Detection Summary
          </span>

          <div style={{ marginTop: '1rem', flexGrow: 1 }}>
            {!isAnalyzing && !analyzedResult && (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
                <Cpu size={36} className="text-secondary" style={{ margin: '0 auto 1rem auto', opacity: 0.6 }} />
                <p style={{ fontSize: '0.85rem' }}>Align an object in the viewfinder and click <strong>Initiate Segment Scan</strong> to run local AI classification.</p>
                <button 
                  className="btn" 
                  style={{ margin: '1.5rem auto 0 auto' }} 
                  onClick={startAnalysis}
                >
                  Initiate Segment Scan
                </button>
              </div>
            )}

            {isAnalyzing && (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <RefreshCw size={36} className="text-secondary" style={{ margin: '0 auto 1rem auto', animation: 'spin 2s linear infinite' }} />
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>Edge Classifier Processing...</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Extracting dimensional and texture features. Quantifying density offsets.</p>
              </div>
            )}

            {analyzedResult && !isAnalyzing && (
              <div style={{ animation: 'slide-in-bottom 0.25s ease-out', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>{analyzedResult.name}</h3>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Classified by: {analyzedResult.cameraName}</span>
                  </div>
                  <div className={`classification-badge ${analyzedResult.category}`}>
                    {analyzedResult.category}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <div className="glass-panel" style={{ padding: '0.75rem' }}>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>AI Confidence</span>
                    <strong style={{ fontSize: '1.25rem', color: 'var(--secondary)' }}>{analyzedResult.confidence}%</strong>
                  </div>
                  <div className="glass-panel" style={{ padding: '0.75rem' }}>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>CO₂ Reduction</span>
                    <strong style={{ fontSize: '1.25rem', color: analyzedResult.carbonOffset > 0 ? 'var(--primary)' : 'var(--danger)' }}>
                      {analyzedResult.carbonOffset > 0 ? `+${analyzedResult.carbonOffset}` : analyzedResult.carbonOffset} kg
                    </strong>
                  </div>
                </div>

                <div className="glass-panel" style={{ padding: '0.85rem' }}>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>Object Intelligence Details:</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{analyzedResult.details}</p>
                </div>

                <div className="glass-panel" style={{ padding: '0.85rem', borderLeft: '3px solid var(--secondary)' }}>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.25rem', color: 'var(--secondary)' }}>Suggested recycling pathway:</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{analyzedResult.pathway}</p>
                </div>

                <button 
                  className="btn" 
                  style={{ width: '100%', marginTop: '1rem' }} 
                  onClick={executeSortingActuator}
                >
                  Confirm & Route to Actuator
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EdgeSegregationSim;
