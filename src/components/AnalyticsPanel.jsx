import React from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  BarChart, 
  Bar, 
  Cell 
} from 'recharts';

function AnalyticsPanel({ historicalData }) {
  
  // Static average waste stream composition for the bar chart
  const wasteComposition = [
    { name: 'Organic', amount: 48, color: 'var(--primary)' },
    { name: 'Plastic', amount: 26, color: 'var(--warning)' },
    { name: 'Metal', amount: 12, color: 'var(--secondary)' },
    { name: 'E-Waste', amount: 8, color: 'var(--accent)' },
    { name: 'Hazardous', amount: 6, color: 'var(--danger)' }
  ];

  // Custom tooltips styling for dark glassmorphism theme
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ 
          background: 'rgba(3, 7, 18, 0.95)', 
          border: '1px solid var(--border-color)', 
          padding: '0.5rem 0.75rem', 
          borderRadius: '8px', 
          fontSize: '0.75rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
        }}>
          <p style={{ margin: '0 0 4px 0', fontWeight: 'bold', color: 'var(--text-primary)' }}>{`Time: ${label}`}</p>
          {payload.map((p, idx) => (
            <p key={idx} style={{ margin: 0, color: p.color }}>
              {`${p.name}: ${p.value} ${p.name === 'Emissions' ? 'ppm' : 'µg/m³'}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ 
          background: 'rgba(3, 7, 18, 0.95)', 
          border: '1px solid var(--border-color)', 
          padding: '0.5rem 0.75rem', 
          borderRadius: '8px', 
          fontSize: '0.75rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
        }}>
          <p style={{ margin: 0, fontWeight: 'bold', color: 'var(--text-primary)' }}>
            {`${label}: ${payload[0].value}% of stream`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', width: '100%', height: '220px' }}>
      
      {/* 1. Time Series Area Chart */}
      <div style={{ width: '100%', height: '100%' }}>
        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 800, display: 'block', marginBottom: '0.5rem', textAlign: 'center' }}>
          CO₂ Index & PM2.5 Telemetry (24h)
        </span>
        <ResponsiveContainer width="100%" height="90%">
          <AreaChart data={historicalData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPM25" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--warning)" stopOpacity="0.2"/>
                <stop offset="95%" stopColor="var(--warning)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={9} />
            <YAxis stroke="var(--text-muted)" fontSize={9} />
            <Tooltip content={<CustomTooltip />} />
            <Area name="Emissions" type="monotone" dataKey="emissions" stroke="var(--secondary)" fillOpacity={1} fill="url(#colorEmissions)" />
            <Area name="PM2.5" type="monotone" dataKey="PM25" stroke="var(--warning)" fillOpacity={1} fill="url(#colorPM25)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* 2. Bar Chart of Waste Composition */}
      <div style={{ width: '100%', height: '100%' }}>
        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 800, display: 'block', marginBottom: '0.5rem', textAlign: 'center' }}>
          Aggregate Waste Stream Segregation (%)
        </span>
        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={wasteComposition} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={9} />
            <YAxis stroke="var(--text-muted)" fontSize={9} />
            <Tooltip content={<CustomBarTooltip />} />
            <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]}>
              {wasteComposition.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default AnalyticsPanel;
