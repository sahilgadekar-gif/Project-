import React, { useState } from 'react';
import { 
  MapPin, 
  Award, 
  Leaf, 
  Coins, 
  Trash2, 
  Compass,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

const REWARDS_LIST = [
  { id: 'bus', name: '1-Day Eco Bus Pass', cost: 400, desc: 'Unlimited public transit access.', code: 'ECOBUS400' },
  { id: 'coffee', name: '15% Off Green Cafe', cost: 200, desc: 'Valid at participating organic outlets.', code: 'ORGANIC15' },
  { id: 'plant', name: 'Organic Herb Seed Kit', cost: 800, desc: 'Grow basil, parsley & thyme at home.', code: 'GARDEN800' }
];

function CitizenAppFrame({ stats, bins, onTriggerReport }) {
  const [mobileTab, setMobileTab] = useState('map'); // map, rewards, carbon
  const [userPoints, setUserPoints] = useState(stats.points);
  const [redeemedCode, setRedeemedCode] = useState(null);
  
  // Local footprint calculator inputs
  const [travelDist, setTravelDist] = useState(120); // km/week
  const [energyUsage, setEnergyUsage] = useState(150); // kWh/month
  const [diet, setDiet] = useState('mixed'); // mixed, vegetarian, vegan

  // Recalculate personal carbon footprint
  const calculatePersonalEmissions = () => {
    let travelCO2 = travelDist * 0.18; // 180g per km
    let energyCO2 = (energyUsage * 0.38) / 4; // 380g per kWh, divided by 4 weeks
    let dietCO2 = diet === 'mixed' ? 45 : (diet === 'vegetarian' ? 22 : 10);
    return Math.round(travelCO2 + energyCO2 + dietCO2);
  };

  const handleRedeem = (cost, rewardName) => {
    if (userPoints >= cost) {
      setUserPoints(prev => prev - cost);
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();
      setRedeemedCode({ code, rewardName });
    }
  };

  const personalFootprint = calculatePersonalEmissions();

  return (
    <div className="phone-mockup">
      <div className="phone-notch"></div>
      
      {/* Scrollable screen */}
      <div className="phone-screen">
        {/* Header */}
        <header className="phone-header">
          <div className="phone-logo">
            <Leaf size={14} fill="currentColor" />
            <span>AuraCitizen</span>
          </div>
          <div className="phone-stat-badge">
            <Coins size={12} fill="currentColor" />
            <span>{userPoints} pts</span>
          </div>
        </header>

        {/* Dynamic Mobile Views */}
        {mobileTab === 'map' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: 'calc(100% - 70px)', overflowY: 'auto' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>Nearby Smart Bins</h4>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Tap full bins to trigger collection and earn points.</span>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {bins.map(bin => {
                const isFull = bin.fillLevel >= 85;
                return (
                  <div key={bin.id} className="phone-card" style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                        {bin.id} ({bin.type.toUpperCase()})
                      </span>
                      <span style={{ 
                        fontSize: '0.7rem', 
                        color: isFull ? 'var(--danger)' : (bin.fillLevel >= 50 ? 'var(--warning)' : 'var(--primary)'),
                        fontWeight: 'bold' 
                      }}>
                        {bin.fillLevel}% full
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
                      <MapPin size={10} className="text-secondary" />
                      <span>{bin.address}</span>
                    </div>

                    {/* Progress Fill Bar */}
                    <div style={{ height: '4px', width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ 
                        height: '100%', 
                        width: `${bin.fillLevel}%`, 
                        background: isFull ? 'var(--danger)' : (bin.fillLevel >= 50 ? 'var(--warning)' : 'var(--primary)')
                      }}></div>
                    </div>

                    {/* Empty Trigger action button */}
                    {isFull && (
                      <button 
                        className="btn" 
                        style={{ padding: '0.3rem 0.5rem', fontSize: '0.65rem', marginTop: '0.25rem', width: '100%' }}
                        onClick={() => onTriggerReport(bin.id)}
                      >
                        <Trash2 size={10} /> Report & Empty Bin (+50 pts)
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {mobileTab === 'rewards' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: 'calc(100% - 70px)', overflowY: 'auto' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>Redeem Rewards</h4>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Use your eco tokens to redeem sustainable items.</span>

            {redeemedCode && (
              <div className="phone-card" style={{ border: '1px solid var(--primary)', background: 'rgba(16, 185, 129, 0.05)', textAlign: 'center', padding: '1rem' }}>
                <Sparkles size={20} className="text-primary" style={{ margin: '0 auto 0.5rem auto' }} />
                <h5 style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>Redemption Successful!</h5>
                <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0.5rem 0' }}>{redeemedCode.rewardName}</p>
                <div style={{ padding: '0.4rem', background: '#090d16', border: '1px dashed var(--primary)', borderRadius: '6px', fontSize: '0.85rem', fontFamily: 'monospace', fontWeight: 'bold', color: 'var(--primary)' }}>
                  {redeemedCode.code}
                </div>
                <button 
                  className="btn btn-secondary" 
                  style={{ fontSize: '0.65rem', padding: '0.25rem 0.5rem', marginTop: '0.75rem', marginInline: 'auto' }}
                  onClick={() => setRedeemedCode(null)}
                >
                  Back to Rewards
                </button>
              </div>
            )}

            {!redeemedCode && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {REWARDS_LIST.map(reward => (
                  <div key={reward.id} className="phone-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ maxWidth: '70%' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{reward.name}</div>
                      <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{reward.desc}</div>
                    </div>
                    <button 
                      className={`btn ${userPoints >= reward.cost ? '' : 'btn-secondary'}`}
                      style={{ fontSize: '0.65rem', padding: '0.3rem 0.6rem' }}
                      disabled={userPoints < reward.cost}
                      onClick={() => handleRedeem(reward.cost, reward.name)}
                    >
                      {reward.cost} pts
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {mobileTab === 'carbon' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: 'calc(100% - 70px)', overflowY: 'auto' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>Weekly Carbon Footprint</h4>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Calculate and optimize your urban footprint.</span>

            <div className="phone-card" style={{ textAlign: 'center', background: 'rgba(6, 182, 212, 0.05)', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Weekly Emissions</span>
              <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--secondary)', margin: '0.25rem 0' }}>
                {personalFootprint} <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>kg CO₂</span>
              </h3>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.65rem', color: personalFootprint < 45 ? 'var(--primary)' : 'var(--warning)', fontWeight: 'bold' }}>
                <CheckCircle2 size={12} />
                <span>{personalFootprint < 45 ? 'Eco-Champion Score: A' : 'Footprint warning: B'}</span>
              </div>
            </div>

            {/* Sliders */}
            <div className="phone-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '0.75rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem' }}>
                  <span>Weekly Travel (Car/Transit)</span>
                  <span style={{ color: 'var(--secondary)', fontWeight: 'bold' }}>{travelDist} km</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="300" 
                  value={travelDist} 
                  onChange={(e) => setTravelDist(parseInt(e.target.value))} 
                  style={{ height: '4px' }} 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem' }}>
                  <span>Household Power Use</span>
                  <span style={{ color: 'var(--secondary)', fontWeight: 'bold' }}>{energyUsage} kWh/mo</span>
                </div>
                <input 
                  type="range" 
                  min="20" 
                  max="500" 
                  value={energyUsage} 
                  onChange={(e) => setEnergyUsage(parseInt(e.target.value))} 
                  style={{ height: '4px' }} 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '0.65rem' }}>Dietary Offset Target</span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.4rem', marginTop: '2px' }}>
                  <button 
                    className={`btn ${diet === 'mixed' ? '' : 'btn-secondary'}`}
                    style={{ fontSize: '0.6rem', padding: '0.25rem' }}
                    onClick={() => setDiet('mixed')}
                  >
                    Omnivore
                  </button>
                  <button 
                    className={`btn ${diet === 'vegetarian' ? '' : 'btn-secondary'}`}
                    style={{ fontSize: '0.6rem', padding: '0.25rem' }}
                    onClick={() => setDiet('vegetarian')}
                  >
                    Veggie
                  </button>
                  <button 
                    className={`btn ${diet === 'vegan' ? '' : 'btn-secondary'}`}
                    style={{ fontSize: '0.6rem', padding: '0.25rem' }}
                    onClick={() => setDiet('vegan')}
                  >
                    Vegan
                  </button>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>Pro Tip:</span>
              <span>
                {diet !== 'vegan' && 'Switch to vegetarian meals two days a week to reduce weekly footprint by 7.5 kg.'}
                {diet === 'vegan' && travelDist > 50 && 'Reduce car usage or use carbon-neutral bus lines to lower emissions.'}
                {diet === 'vegan' && travelDist <= 50 && 'Excellent metrics! Share your footprint scorecard to invite friends.'}
              </span>
            </div>
          </div>
        )}

        {/* Footer Navigation Bar */}
        <nav className="phone-nav">
          <div className={`phone-nav-item ${mobileTab === 'map' ? 'active' : ''}`} onClick={() => setMobileTab('map')}>
            <Compass size={16} />
            <span>Smart Map</span>
          </div>
          <div className={`phone-nav-item ${mobileTab === 'rewards' ? 'active' : ''}`} onClick={() => setMobileTab('rewards')}>
            <Award size={16} />
            <span>Rewards</span>
          </div>
          <div className={`phone-nav-item ${mobileTab === 'carbon' ? 'active' : ''}`} onClick={() => setMobileTab('carbon')}>
            <Leaf size={16} />
            <span>Footprint</span>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default CitizenAppFrame;
