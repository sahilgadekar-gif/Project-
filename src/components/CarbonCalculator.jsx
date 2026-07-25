import React, { useState } from 'react';
import { Leaf, Mail, Download, RefreshCw, Send, CheckCircle2 } from 'lucide-react';

function CarbonCalculator({ userEmail }) {
  const [distance, setDistance] = useState(25);
  const [vehicle, setVehicle] = useState('petrol'); // petrol, diesel, ev, bike, transit
  const [electricity, setElectricity] = useState(12); // kWh/day
  const [waste, setWaste] = useState(3.5); // kg/day
  const [recycle, setRecycle] = useState(30); // percentage
  const [emailInput, setEmailInput] = useState(userEmail || 'harshal.patil@vasundhara.org');
  const [emailSent, setEmailSent] = useState(false);

  // Dynamic factors
  const travelFactor = vehicle === 'petrol' ? 0.18 :
                       (vehicle === 'diesel' ? 0.22 :
                       (vehicle === 'ev' ? 0.05 :
                       (vehicle === 'bike' ? 0.08 : 0.03))); // transit

  const travelEmissions = parseFloat((distance * travelFactor).toFixed(2));
  const electricityEmissions = parseFloat((electricity * 0.82).toFixed(2)); // Indian grid factor: 0.82kg/kWh
  const wasteEmissions = parseFloat((waste * 0.45 * (1 - recycle / 100)).toFixed(2));
  const totalEmissions = parseFloat((travelEmissions + electricityEmissions + wasteEmissions).toFixed(2));

  // Determine category
  const category = totalEmissions < 5.0 ? 'Low' : (totalEmissions < 15.0 ? 'Medium' : 'High');
  const ratingColor = category === 'Low' ? 'var(--color-green)' : (category === 'Medium' ? 'var(--color-orange)' : 'var(--color-red)');

  // Formulate mitigation guidelines dynamically
  const getMitigationSteps = () => {
    const steps = [];
    if (travelEmissions >= electricityEmissions && travelEmissions >= wasteEmissions) {
      steps.push(`Swap ${Math.round(distance * 0.5)}km of driving for public transit to offset ${Math.round(distance * 0.5 * travelFactor)}kg CO₂ daily.`);
      steps.push("Transition to an EV charged with rooftop solar grids to reduce mobility footprint by 90%.");
    } else if (electricityEmissions >= travelEmissions && electricityEmissions >= wasteEmissions) {
      steps.push("Install standard solar panels (reduces grid footprint by 82% in Maharashtra grid zones).");
      steps.push("Upgrade legacy lighting fixtures and switch off phantom appliance loads during peak hours.");
    } else {
      steps.push("Implement home composting for organic waste (reduces trash landfill methane output by 65%).");
      steps.push(`Increase dry recycling sorting rate from ${recycle}% to 80% to save ${Math.round(waste * 0.45 * 0.5)}kg CO₂.`);
    }
    return steps;
  };

  const stepsList = getMitigationSteps();

  const handleEmailReport = () => {
    setEmailSent(true);

    // 1. Open browser print layout for local PDF download
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Vasundhara Daily Carbon Audit - ${emailInput}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&display=swap');
            body { font-family: 'Inter', sans-serif; padding: 40px; color: #000000; line-height: 1.5; }
            .header { border-bottom: 2px solid #000000; padding-bottom: 10px; margin-bottom: 20px; }
            .title { font-size: 20px; font-weight: 800; text-transform: uppercase; }
            .metric-group { display: flex; gap: 40px; margin-bottom: 25px; border-bottom: 1px solid #eeeeee; padding-bottom: 15px; }
            .metric-item { flex: 1; }
            .label { font-size: 9px; color: #666666; text-transform: uppercase; }
            .val { font-size: 16px; font-weight: bold; }
            .rating { color: ${ratingColor}; font-weight: bold; }
            .section { margin-bottom: 20px; }
            .sec-title { font-size: 13px; font-weight: 700; margin-bottom: 8px; border-bottom: 1px solid #000000; padding-bottom: 4px; }
            li { font-size: 12px; margin-bottom: 6px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">VASUNDHARA PERSONAL CARBON AUDIT</div>
            <div class="meta">REGISTERED EMAIL: ${emailInput} | DATED: ${new Date().toLocaleDateString()}</div>
          </div>
          <div class="metric-group">
            <div class="metric-item">
              <div class="label">Daily Carbon Footprint</div>
              <div class="val">${totalEmissions} kg CO₂/day</div>
            </div>
            <div class="metric-item">
              <div class="label">Impact Level Rating</div>
              <div class="val rating">${category.toUpperCase()} IMPACT</div>
            </div>
          </div>
          <div class="section">
            <div class="sec-title">1. INPUT DATA VARIABLES SUMMARY</div>
            <ul>
              <li>Daily Travel: <strong>${distance} km</strong> (${vehicle.toUpperCase()}) -> ${travelEmissions} kg CO₂</li>
              <li>Electricity consumption: <strong>${electricity} kWh</strong> -> ${electricityEmissions} kg CO₂</li>
              <li>Solid waste generated: <strong>${waste} kg</strong> (Recycling sorting: ${recycle}%) -> ${wasteEmissions} kg CO₂</li>
            </ul>
          </div>
          <div class="section">
            <div class="sec-title">2. STEPS TO MITIGATE FOOTPRINT</div>
            <ul>
              ${stepsList.map(step => `<li>${step}</li>`).join('')}
            </ul>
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

    // 2. Open client mail dispatcher pre-filled with data summary
    const mailSubject = encodeURIComponent("Vasundhara Daily Carbon Footprint Report Summary");
    const mailBody = encodeURIComponent(
      `Dear User,\n\n` +
      `Your daily carbon footprint has been calculated at ${totalEmissions} kg CO₂/day. (Impact Level Rating: ${category.toUpperCase()}).\n\n` +
      `🌿 Steps to overcome emissions:\n` +
      `1. ${stepsList[0]}\n` +
      `2. ${stepsList[1]}\n\n` +
      `Attached is the compiled Vasundhara Compliance Scorecard PDF (downloaded on your machine).\n\n` +
      `Sent via Vasundhara Environmental Sentinel Platform.`
    );
    
    setTimeout(() => {
      window.open(`mailto:${emailInput}?subject=${mailSubject}&body=${mailBody}`, '_blank');
      setTimeout(() => setEmailSent(false), 3000);
    }, 1000);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      
      {/* Left Form */}
      <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Leaf size={16} className="text-secondary" style={{ color: 'var(--accent)' }} />
          Daily footprint variables
        </h4>

        <div className="calculator-form-group">
          <label className="calculator-label">Daily Travel Distance (km)</label>
          <input 
            type="number" 
            className="calculator-input" 
            value={distance} 
            onChange={(e) => setDistance(parseFloat(e.target.value) || 0)} 
          />
        </div>

        <div className="calculator-form-group">
          <label className="calculator-label">Vehicle Fuel/Transit Type</label>
          <select className="calculator-select" value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
            <option value="petrol">Petrol Car</option>
            <option value="diesel">Diesel Car</option>
            <option value="ev">Electric Vehicle (EV)</option>
            <option value="bike">Motorcycle/Bike</option>
            <option value="transit">Public Bus/Metro</option>
          </select>
        </div>

        <div className="calculator-form-group">
          <label className="calculator-label">Electricity Consumption (kWh/day)</label>
          <input 
            type="number" 
            className="calculator-input" 
            value={electricity} 
            onChange={(e) => setElectricity(parseFloat(e.target.value) || 0)} 
          />
        </div>

        <div className="calculator-form-group">
          <label className="calculator-label">Solid Waste Generated (kg/day)</label>
          <input 
            type="number" 
            className="calculator-input" 
            value={waste} 
            onChange={(e) => setWaste(parseFloat(e.target.value) || 0)} 
          />
        </div>

        <div className="calculator-form-group">
          <label className="calculator-label">Recycling Sorting Rate (%)</label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={recycle} 
            onChange={(e) => setRecycle(parseInt(e.target.value) || 0)} 
            style={{ width: '100%', accentColor: 'var(--accent)' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
            <span>0% Landfill</span>
            <span>{recycle}% Sorted</span>
            <span>100% Recycled</span>
          </div>
        </div>
      </div>

      {/* Right Output Sheet */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Footprint Indicator */}
        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: `4px solid ${ratingColor}`, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 800 }}>
            DAILY EMISSION CALCULATION
          </span>
          <strong style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {totalEmissions} <span style={{ fontSize: '1rem', fontWeight: 500 }}>kg CO₂/day</span>
          </strong>
          <span style={{ fontSize: '0.75rem', color: ratingColor, fontWeight: 'bold' }}>
            Rating: {category} Environmental Impact
          </span>
        </div>

        {/* Dynamic Recovery Tips */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h5 style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            🌿 Recovery Action Protocol
          </h5>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            {stepsList.map((step, idx) => (
              <li key={idx} style={{ borderLeft: '2px solid var(--border-color)', paddingLeft: '8px' }}>
                {step}
              </li>
            ))}
          </ul>
        </div>

        {/* Email Dispatcher Widget */}
        <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <label className="calculator-label">Email to send PDF report to</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input 
              type="email" 
              className="calculator-input" 
              style={{ flexGrow: 1 }} 
              value={emailInput} 
              onChange={(e) => setEmailInput(e.target.value)} 
            />
            <button className="btn btn-accent" onClick={handleEmailReport}>
              <Mail size={14} /> Send Report
            </button>
          </div>
          {emailSent && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: 'var(--color-green)', fontWeight: 'bold' }}>
              <CheckCircle2 size={12} /> Pre-filled mail protocol launched. Save PDF to attach.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

export default CarbonCalculator;
