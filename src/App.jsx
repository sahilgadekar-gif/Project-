import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  ShieldAlert, 
  BarChart3, 
  Building2, 
  AlertTriangle, 
  Send, 
  Bell, 
  Coins, 
  Compass, 
  FileSpreadsheet, 
  MapPin, 
  Truck, 
  Leaf, 
  Camera, 
  Cpu, 
  Settings, 
  Sliders, 
  Play, 
  Pause, 
  Award, 
  User, 
  RefreshCw,
  Sun,
  Moon,
  FileText,
  HelpCircle,
  Database,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  Globe
} from 'lucide-react';
import DigitalTwinMap from './components/DigitalTwinMap';
import EdgeSegregationSim from './components/EdgeSegregationSim';
import CitizenAppFrame from './components/CitizenAppFrame';
import PolicySimulation from './components/PolicySimulation';
import IndustrialCompliance from './components/IndustrialCompliance';
import StreamConsole from './components/StreamConsole';
import AnalyticsPanel from './components/AnalyticsPanel';
import ReportGenerator from './components/ReportGenerator';
import DeveloperPlaybook from './components/DeveloperPlaybook';
import CarbonCalculator from './components/CarbonCalculator';

// Multilingual Translations Dictionary
const TRANSLATIONS = {
  en: {
    welcome: "Welcome to Vasundhara",
    slogan: "Real-Time Air Quality, Satellite Waterways & Carbon Intelligence Platform",
    launchBtn: "Launch Admin Console",
    readSdk: "Read Developer SDK",
    dashboard: "Ecosystem Dashboard",
    twinMap: "Geospatial Twin",
    edgeSim: "Edge AI Segregator",
    citizenPortal: "Citizen Portal",
    esgCompliance: "ESG Compliance",
    policySim: "What-If Simulator",
    spillAudits: "CO₂ Audits",
    devPlaybook: "Developer Playbook",
    cityCarbon: "City CO₂ Index",
    riverDebris: "River Debris Level",
    kumbhAssembly: "Kumbh Assembly",
    activeAlerts: "Active Alerts",
    signWithGoogle: "Sign in with Google",
    signOut: "Sign Out",
    signedInAs: "Signed in as",
    liveTelemetry: "Telemetry Running",
    pausedTelemetry: "Telemetry Paused",
    langName: "English",
    carbonCalc: "CO₂ Calculator"
  },
  hi: {
    welcome: "वसुंधरा में आपका स्वागत है",
    slogan: "वास्तविक समय वायु गुणवत्ता, उपग्रह जलमार्ग और कार्बन खुफिया मंच",
    launchBtn: "प्रशासन कंसोल प्रारंभ करें",
    readSdk: "डेवलपर एसडीके पढ़ें",
    dashboard: "पारिस्थितिकी तंत्र डैशबोर्ड",
    twinMap: "भू-स्थानिक जुड़वां",
    edgeSim: "एज एआई सेग्रिगेटर",
    citizenPortal: "नागरिक पोर्टल",
    esgCompliance: "ईएसजी अनुपालन",
    policySim: "व्हाट-इफ सिम्युलेटर",
    spillAudits: "सीओ२ ऑडिट",
    devPlaybook: "डेवलपर प्लेबुक",
    cityCarbon: "शहर सीओ२ सूचकांक",
    riverDebris: "नदी कचरा स्तर",
    kumbhAssembly: "कुंभ सभा",
    activeAlerts: "सक्रिय अलर्ट",
    signWithGoogle: "गूगल से साइन इन करें",
    signOut: "साइन आउट",
    signedInAs: "लॉग इन किया गया:",
    liveTelemetry: "टेलीमेट्री सक्रिय है",
    pausedTelemetry: "टेलीमेट्री रोकी गई",
    langName: "हिन्दी",
    carbonCalc: "सीओ२ कैलकुलेटर"
  },
  kn: {
    welcome: "ವಸುಂಧರಾಗೆ ಸುಸ್ವಾಗತ",
    slogan: "ನೈಜ-ಸಮಯದ ವಾಯು ಗುಣಮಟ್ಟ, ಉಪಗ್ರಹ ಜಲಮಾರ್ಗಗಳು ಮತ್ತು ಕಾರ್ಬನ್ ಇಂಟೆಲಿಜೆನ್ಸ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್",
    launchBtn: "ನಿರ್ವಾಹಕ ಕನ್ಸೋಲ್ ಪ್ರಾರಂಭಿಸಿ",
    readSdk: "ಡೆವಲಪರ್ ಎಸ್‌ಡಿಕೆ ಓದಿ",
    dashboard: "ಪರಿಸರ ವ್ಯವಸ್ಥೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    twinMap: "ಜಿಯೋಸ್ಪೇಷಿಯಲ್ ಟ್ವಿನ್",
    edgeSim: "ಎಡ್ಜ್ ಎಐ ಸೆಗ್ರಿಗೇಟರ್",
    citizenPortal: "ನಾಗರಿಕ ಪೋರ್ಟಲ್",
    esgCompliance: "ಇಎಸ್ಜಿ ಅನುಸರಣೆ",
    policySim: "ವಾಟ್-ಇಫ್ ಸಿಮ್ಯುಲೇಟರ್",
    spillAudits: "ಸಿಒ೨ ಆಡಿಟ್‌ಗಳು",
    devPlaybook: "ಡೆವಲಪರ್ ಪ್ಲೇಬುಕ್",
    cityCarbon: "ನಗರ ಸಿಒ೨ ಸೂಚ್ಯಂಕ",
    riverDebris: "ನದಿ ತ್ಯಾಜ್ಯ ಮಟ್ಟ",
    kumbhAssembly: "ಕುಂಭ ಸಭೆ",
    activeAlerts: "ಸಕ್ರಿಯ ಎಚ್ಚರಿಕೆಗಳು",
    signWithGoogle: "ಗೂಗಲ್‌ನೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ",
    signOut: "ಸೈನ್ ಔಟ್",
    signedInAs: "ಸೈನ್ ಇನ್ ಆಗಿದೆ:",
    liveTelemetry: "ಟೆಲಿಮೆಟ್ರಿ ಚಾಲನೆಯಲ್ಲಿದೆ",
    pausedTelemetry: "ಟೆಲಿಮೆಟ್ರಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ",
    langName: "ಕನ್ನಡ",
    carbonCalc: "ಸಿಒ೨ ಕ್ಯಾಲ್ಕುಲೇಟರ್"
  },
  ta: {
    welcome: "வசுந்தராவுக்கு வரவேற்கிறோம்",
    slogan: "நிகழ்நேர காற்று தரம், செயற்கைக்கோள் நீர்வழி மற்றும் கார்பன் நுண்ணறிவு தளம்",
    launchBtn: "நிர்வாகி கன்சோலைத் தொடங்கு",
    readSdk: "டெவலப்பர் எஸ்டிகே படிக்க",
    dashboard: "சுற்றுச்சூழல் டாஷ்போர்டு",
    twinMap: "புவிசார் இரட்டை",
    edgeSim: "எட்ஜ் ஏஐ பிரிப்பான்",
    citizenPortal: "குடிமக்கள் போர்டல்",
    esgCompliance: "ஈஎஸ்ஜி இணக்கம்",
    policySim: "வாட்-இஃப் சிமுலேட்டர்",
    spillAudits: "சிஓ₂ தணிக்கைகள்",
    devPlaybook: "டெவலப்பர் பிளேபுக்",
    cityCarbon: "நகர சிஓ₂ குறியீடு",
    riverDebris: "நதி குப்பை அளவு",
    kumbhAssembly: "கும்ப சபை",
    activeAlerts: "செயலில் உள்ள விழிப்பூட்டல்கள்",
    signWithGoogle: "கூகிள் மூலம் உள்நுழையவும்",
    signOut: "வெளியேறு",
    signedInAs: "உள்நுழைந்துள்ளார்:",
    liveTelemetry: "தொலைத்தொடர்பு இயங்குகிறது",
    pausedTelemetry: "தொலைத்தொடர்பு இடைநிறுத்தப்பட்டது",
    langName: "தமிழ்",
    carbonCalc: "சிஓ₂ கால்குலேட்டர்"
  }
};

function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [isPlaying, setIsPlaying] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [theme, setTheme] = useState('light');
  const [lang, setLang] = useState('en');

  // Google Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({
    name: 'Harshal Patil',
    email: 'harshal.patil@vasundhara.org',
    photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80'
  });

  // Policies (What-If)
  const [policies, setPolicies] = useState({
    evTransition: 20,
    industrialCap: false,
    sortingEducation: 1.0,
    smartBinDensity: 40,
  });

  // IoT Sensor state (fed with live Open-Meteo Air Quality values)
  const [sensors, setSensors] = useState([
    { id: 'Nashik-RamKund-01', name: 'Ram Kund CPCB Station', type: 'PM2.5', value: 42, unit: 'µg/m³', threshold: 50, zone: 'residential', status: 'normal' },
    { id: 'Nashik-Dwarka-02', name: 'Dwarka Highway Circle', type: 'PM10', value: 78, unit: 'µg/m³', threshold: 100, zone: 'logistics', status: 'normal' },
    { id: 'Nashik-Ambad-03', name: 'Ambad Industrial Area NOx', type: 'NO₂', value: 32, unit: 'µg/m³', threshold: 80, zone: 'industrial', status: 'normal' },
    { id: 'Nashik-Panchavati-04', name: 'Panchavati Reserve Forest CO', type: 'CO', value: 310, unit: 'µg/m³', threshold: 1000, zone: 'reserve', status: 'normal' },
    { id: 'Nashik-Tapovan-05', name: 'Tapovan Sangam Station', type: 'PM2.5', value: 54, unit: 'µg/m³', threshold: 50, zone: 'residential', status: 'normal' },
  ]);

  // Bins, Trucks, Factories
  const [bins, setBins] = useState([
    { id: 'Bin-101', type: 'organic', fillLevel: 45, capacity: 120, zone: 'residential', address: 'Ram Kund Ghat Road' },
    { id: 'Bin-102', type: 'plastic', fillLevel: 72, capacity: 120, zone: 'residential', address: 'Panchavati Market' },
    { id: 'Bin-103', type: 'metal', fillLevel: 31, capacity: 100, zone: 'industrial', address: 'Ambad MIDC Road' },
    { id: 'Bin-104', type: 'e-waste', fillLevel: 88, capacity: 80, zone: 'logistics', address: 'Dwarka Circle Area' },
    { id: 'Bin-105', type: 'hazardous', fillLevel: 15, capacity: 60, zone: 'industrial', address: 'Gida Chemical' },
    { id: 'Bin-106', type: 'organic', fillLevel: 62, capacity: 150, zone: 'reserve', address: 'Tapovan Forest Trail' },
  ]);

  const [trucks, setTrucks] = useState([
    { id: 'Truck-Eco-A', type: 'Recyclables', route: 'Ram Kund Loop', x: 280, y: 220, currentLoad: 55, capacity: 2000, status: 'Transit' },
    { id: 'Truck-Eco-B', type: 'Organic', route: 'Panchavati Corridor', x: 180, y: 150, currentLoad: 40, capacity: 2500, status: 'Collecting' },
    { id: 'Truck-Eco-C', type: 'Hazardous', route: 'Ambad Link', x: 220, y: 350, currentLoad: 12, capacity: 1500, status: 'Idle' },
  ]);

  const [factories, setFactories] = useState([
    { id: 'Factory-A', name: 'Apex Metalworks', emissionsRate: 285, esgScore: 78, complianceStatus: 'Compliant', maxAllowed: 350 },
    { id: 'Factory-B', name: 'Nova Chemicals', emissionsRate: 460, esgScore: 61, complianceStatus: 'Warning', maxAllowed: 480 },
    { id: 'Factory-C', name: 'Pioneer Logistics Hub', emissionsRate: 190, esgScore: 85, complianceStatus: 'Compliant', maxAllowed: 220 },
  ]);

  // Satellite floating plastics detections in Godavari River
  const [riverGarbage, setRiverGarbage] = useState([
    { id: 'SAT-RG-01', size: 14.5, lat: 20.0075, lng: 73.7885, name: 'Ram Kund Bridge Plumes', source: 'Sentinel-2', severity: 'high', verified: false },
    { id: 'SAT-RG-02', size: 5.2, lat: 19.9960, lng: 73.7990, name: 'Talkuteshwar Bend Accumulation', source: 'Sentinel-2', severity: 'medium', verified: true },
    { id: 'SAT-RG-03', size: 32.4, lat: 20.0010, lng: 73.8150, name: 'Tapovan Downstream Outflow', source: 'Sentinel-2', severity: 'critical', verified: false }
  ]);

  const [kumbhStats, setKumbhStats] = useState({
    crowdEstimate: 420000,
    wasteGenerated: 12.4,
    recycledRatio: 52,
    alerts: 1
  });

  const [logs, setLogs] = useState([
    { id: 1, timestamp: '00:00:01', source: 'system', type: 'info', message: 'Vasundhara Core Platform Initialized' },
    { id: 2, timestamp: '00:00:02', source: 'system', type: 'info', message: 'Connecting to Open-Meteo Air Quality Web API...' },
    { id: 3, timestamp: '00:00:03', source: 'system', type: 'info', message: 'Retrieving live Sentinel-2 multispectral river bands...' }
  ]);

  const [historicalData, setHistoricalData] = useState([
    { time: '10:00', emissions: 145, PM25: 22 },
    { time: '11:00', emissions: 152, PM25: 24 },
    { time: '12:00', emissions: 168, PM25: 29 },
    { time: '13:00', emissions: 185, PM25: 35 },
    { time: '14:00', emissions: 172, PM25: 31 },
    { time: '15:00', emissions: 160, PM25: 28 },
    { time: '16:00', emissions: 155, PM25: 26 },
  ]);

  const [citizenStats, setCitizenStats] = useState({
    points: 1250,
    recycledCount: 68,
    carbonSaved: 184.2,
    unreportedBinId: 'Bin-104',
  });

  const [reports, setReports] = useState([
    {
      id: 'REP-2026-001',
      title: 'Historical Flue Gas Violation Audit - Factory B',
      timestamp: '00:00:03',
      sector: 'Nova Chemicals (Industrial Zone)',
      breachValue: '460 kg/hr CO2',
      status: 'Enforcement Fine Dispatched',
      content: 'Flue stack sensors registered a continuous exceedance of environmental limits for 4 hours. Automated ESG fine index compiled and sent to State Pollution Control Board.'
    }
  ]);

  const addLog = (source, type, message) => {
    const time = new Date().toTimeString().split(' ')[0];
    setLogs(prev => [
      { id: Date.now() + Math.random(), timestamp: time, source, type, message },
      ...prev.slice(0, 149)
    ]);
  };

  const triggerToast = (title, type, message) => {
    const newToast = { id: Date.now() + Math.random(), title, type, message };
    setToasts(prev => [...prev, newToast]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== newToast.id));
    }, 5000);
  };

  const t = (key) => {
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS['en']?.[key] || key;
  };

  // 1. INGEST REAL AIR QUALITY DATA FROM OPEN-METEO API
  const fetchRealAQIData = async () => {
    try {
      // Fetch Nashik coordinates: Lat 19.9975, Lng 73.7898
      const res = await fetch(
        'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=19.9975&longitude=73.7898&current=pm2_5,pm10,nitrogen_dioxide,carbon_monoxide&timezone=Asia%2FKolkata'
      );
      const data = await res.json();
      
      if (data && data.current) {
        const livePM25 = Math.round(data.current.pm2_5 || 42);
        const livePM10 = Math.round(data.current.pm10 || 78);
        const liveNO2 = Math.round(data.current.nitrogen_dioxide || 32);
        const liveCO = Math.round(data.current.carbon_monoxide || 310);

        setSensors(prev => prev.map(s => {
          if (s.id === 'Nashik-RamKund-01') {
            return { ...s, value: livePM25, status: livePM25 >= s.threshold ? 'critical' : 'normal' };
          }
          if (s.id === 'Nashik-Dwarka-02') {
            return { ...s, value: livePM10, status: livePM10 >= s.threshold ? 'critical' : 'normal' };
          }
          if (s.id === 'Nashik-Ambad-03') {
            return { ...s, value: liveNO2, status: liveNO2 >= s.threshold ? 'critical' : 'normal' };
          }
          if (s.id === 'Nashik-Panchavati-04') {
            return { ...s, value: liveCO, status: liveCO >= s.threshold ? 'critical' : 'normal' };
          }
          return s;
        }));

        addLog('system', 'info', `Ingested Live AQI: PM2.5=${livePM25} PM10=${livePM10} NO2=${liveNO2} CO=${liveCO}`);
      }
    } catch (err) {
      console.warn("Failed to fetch real-time Open-Meteo AQI. Reverting to local simulation model.", err);
    }
  };

  useEffect(() => {
    fetchRealAQIData();
    const apiInterval = setInterval(fetchRealAQIData, 20000); // Fetch real data every 20 seconds
    return () => clearInterval(apiInterval);
  }, []);

  // Theme Toggler
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  // Google Login Simulation
  const handleGoogleLogin = () => {
    setIsLoggedIn(true);
    triggerToast('Google Authentication', 'primary', 'Signed in successfully as ' + user.name);
    addLog('system', 'info', 'User Google Identity authorized: ' + user.email);
    setActiveTab('dashboard');
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    triggerToast('Google Authentication', 'warning', 'Signed out successfully.');
    setActiveTab('landing');
  };

  const handleEdgeClassification = (category, carbonOffset) => {
    setCitizenStats(prev => ({
      ...prev,
      points: prev.points + 100,
      carbonSaved: parseFloat((prev.carbonSaved + carbonOffset).toFixed(1))
    }));
    addLog('edge', 'info', `Edge AI classified waste target: ${category}. Local actuator triggered.`);
    triggerToast('Edge Segregated', 'primary', `Classified ${category}. Carbon offset of ${carbonOffset}kg awarded.`);
  };

  // Local loop simulation for secondary elements (moving vehicles, growing garbage)
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // 1. Dynamic floating garbage grow
      setRiverGarbage(prev => prev.map(garbage => {
        const increment = parseFloat((Math.random() * 0.35).toFixed(2));
        const newSize = parseFloat((garbage.size + increment).toFixed(2));
        return { ...garbage, size: newSize };
      }));

      // 2. Kumbh Mela crowd stats
      setKumbhStats(prev => {
        const crowdDrift = Math.round((Math.random() - 0.5) * 8000);
        const wasteDrift = parseFloat((Math.random() * 0.2).toFixed(2));
        return {
          ...prev,
          crowdEstimate: Math.max(100000, prev.crowdEstimate + crowdDrift),
          wasteGenerated: parseFloat((prev.wasteGenerated + wasteDrift).toFixed(2))
        };
      });

      // 3. Move collection trucks
      setTrucks(prev => prev.map(truck => {
        let dx = (Math.random() - 0.5) * 20;
        let dy = (Math.random() - 0.5) * 20;
        let newX = Math.max(50, Math.min(750, truck.x + dx));
        let newY = Math.max(50, Math.min(430, truck.y + dy));
        return { ...truck, x: newX, y: newY };
      }));

      // 4. Fill smart bins
      setBins(prev => prev.map(bin => {
        const growth = (Math.random() * 2) / policies.sortingEducation;
        let newFill = Math.min(100, Math.round(bin.fillLevel + growth));
        return { ...bin, fillLevel: newFill };
      }));

      // 5. Factories
      setFactories(prev => prev.map(factory => {
        const factor = policies.industrialCap ? 0.75 : 1.0;
        const noise = (Math.random() - 0.5) * 15;
        const baseline = factory.id === 'Factory-B' ? 440 : (factory.id === 'Factory-A' ? 275 : 190);
        const newEmissions = Math.max(50, parseFloat((baseline * factor + noise).toFixed(0)));
        const complianceStatus = newEmissions > factory.maxAllowed ? 'Breached' : (newEmissions > factory.maxAllowed * 0.85 ? 'Warning' : 'Compliant');
        
        // Auto trigger report if breached
        if (complianceStatus === 'Breached' && Math.random() > 0.8) {
          const reportId = `REP-2026-${Math.floor(Math.random() * 900) + 100}`;
          setReports(prevRep => [
            {
              id: reportId,
              title: `CO₂ Emission Violation Audit: ${factory.name}`,
              timestamp: new Date().toTimeString().split(' ')[0],
              sector: 'Industrial Sector (Ramnagar)',
              breachValue: `${newEmissions} kg/hr`,
              status: 'SPCB Enforcement Fine Generated',
              content: `A compliance breach occurred at ${factory.name}. Emissions rate recorded at ${newEmissions} kg/hr, exceeding limit cap of ${factory.maxAllowed} kg/hr.`
            },
            ...prevRep
          ]);
          addLog('system', 'warning', `Compliance Breach Audit compiled: ${reportId}`);
          triggerToast('Compliance Breach', 'danger', `${factory.name} exceeded emissions limits.`);
        }

        return { ...factory, emissionsRate: newEmissions, complianceStatus };
      }));

    }, 2500);

    return () => clearInterval(interval);
  }, [isPlaying, policies]);

  const cityWideCarbon = Math.round(sensors.reduce((acc, curr) => acc + curr.value, 0) / sensors.length);
  const activeWarningsCount = sensors.filter(s => s.status === 'critical').length + riverGarbage.filter(g => g.size > 20).length;

  return (
    <div className="app-container">
      {/* Toast Notification Container */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className="toast">
            <div style={{ color: toast.type === 'danger' ? 'var(--color-red)' : 'var(--accent)' }}>
              <AlertTriangle size={16} />
            </div>
            <div>
              <strong style={{ display: 'block', fontSize: '0.75rem' }}>{toast.title}</strong>
              <span style={{ fontSize: '0.7rem', opacity: 0.85 }}>{toast.message}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="brand-section">
          <Leaf className="text-primary" size={24} style={{ color: 'var(--accent)' }} />
          <h1 className="brand-title">VASUNDHARA</h1>
        </div>

        {/* Language selector in sidebar */}
        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={14} className="text-secondary" />
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value)}
            style={{ 
              background: 'transparent', 
              color: 'var(--text-primary)', 
              border: '1px solid var(--border-color)', 
              borderRadius: '4px',
              fontSize: '0.75rem',
              padding: '2px 6px',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="kn">ಕನ್ನಡ</option>
            <option value="ta">தமிழ்</option>
          </select>
        </div>

        <ul className="nav-links">
          <li className={`nav-item ${activeTab === 'landing' ? 'active' : ''}`} onClick={() => setActiveTab('landing')}>
            <Database className="nav-item-icon" />
            {t('welcome')}
          </li>
          <li className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <Activity className="nav-item-icon" />
            {t('dashboard')}
          </li>
          <li className={`nav-item ${activeTab === 'digitalTwin' ? 'active' : ''}`} onClick={() => setActiveTab('digitalTwin')}>
            <Compass className="nav-item-icon" />
            {t('twinMap')}
          </li>
          <li className={`nav-item ${activeTab === 'edgeSim' ? 'active' : ''}`} onClick={() => setActiveTab('edgeSim')}>
            <Camera className="nav-item-icon" />
            {t('edgeSim')}
          </li>
          <li className={`nav-item ${activeTab === 'citizenApp' ? 'active' : ''}`} onClick={() => setActiveTab('citizenApp')}>
            <User className="nav-item-icon" />
            {t('citizenPortal')}
          </li>
          <li className={`nav-item ${activeTab === 'industrial' ? 'active' : ''}`} onClick={() => setActiveTab('industrial')}>
            <Building2 className="nav-item-icon" />
            {t('esgCompliance')}
          </li>
          <li className={`nav-item ${activeTab === 'policy' ? 'active' : ''}`} onClick={() => setActiveTab('policy')}>
            <Sliders className="nav-item-icon" />
            {t('policySim')}
          </li>
          <li className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`} onClick={() => setActiveTab('reports')}>
            <FileText className="nav-item-icon" />
            {t('spillAudits')} ({reports.length})
          </li>
          <li className={`nav-item ${activeTab === 'carbonCalc' ? 'active' : ''}`} onClick={() => setActiveTab('carbonCalc')}>
            <Leaf className="nav-item-icon" />
            {t('carbonCalc')}
          </li>
          <li className={`nav-item ${activeTab === 'sdk' ? 'active' : ''}`} onClick={() => setActiveTab('sdk')}>
            <Cpu className="nav-item-icon" />
            {t('devPlaybook')}
          </li>
        </ul>

        {/* Sidebar Footer User Info & Theme */}
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <button className="btn btn-secondary" onClick={toggleTheme} style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '8px' }}>
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
          
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.85rem' }}>
            {isLoggedIn ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <img src={user.photo} alt={user.name} style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid var(--border-color)' }} />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{user.name}</span>
                    <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', wordBreak: 'break-all' }}>{user.email}</span>
                  </div>
                </div>
                <button className="btn btn-secondary" style={{ padding: '0.25rem', fontSize: '0.65rem' }} onClick={handleSignOut}>
                  {t('signOut')}
                </button>
              </div>
            ) : (
              <button className="google-btn" onClick={handleGoogleLogin}>
                <div className="google-icon-wrapper">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="18px" height="18px" viewBox="0 0 48 48">
                    <g>
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                      <path fill="#4285F4" d="M46.5 24c0-1.55-.15-3.24-.47-4.77H24v9.03h12.75c-.55 3-2.25 5.54-4.81 7.25l7.5 5.81C43.81 37.12 46.5 31.18 46.5 24z"></path>
                      <path fill="#FBBC05" d="M10.54 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.98-6.19z"></path>
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.5-5.81c-2.11 1.41-4.81 2.25-8.39 2.25-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                    </g>
                  </svg>
                </div>
                <span style={{ marginInline: 'auto' }}>{t('signWithGoogle')}</span>
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <main className="main-content">
        {/* Top Header */}
        <header className="top-bar">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h2 className="page-title">
              {activeTab === 'landing' && t('welcome')}
              {activeTab === 'dashboard' && t('dashboard')}
              {activeTab === 'digitalTwin' && t('twinMap')}
              {activeTab === 'edgeSim' && t('edgeSim')}
              {activeTab === 'citizenApp' && t('citizenPortal')}
              {activeTab === 'industrial' && t('esgCompliance')}
              {activeTab === 'policy' && t('policySim')}
              {activeTab === 'reports' && t('spillAudits')}
              {activeTab === 'carbonCalc' && t('carbonCalc')}
              {activeTab === 'sdk' && t('devPlaybook')}
            </h2>
            <span className="page-subtitle">{t('slogan')}</span>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Globe size={14} className="text-secondary" />
              <span>{t('langName')}</span>
            </span>

            <button 
              className={`btn btn-secondary ${isPlaying ? '' : 'btn-danger'}`}
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              {isPlaying ? t('liveTelemetry') : t('pausedTelemetry')}
            </button>
          </div>
        </header>

        {/* Viewport content */}
        <div className="dashboard-viewport">
          
          {/* SaaS Landing Page */}
          {activeTab === 'landing' && (
            <div className="landing-container">
              {/* Hero */}
              <section className="landing-hero landing-section">
                <div>
                  <h1 className="hero-heading" style={{ color: 'var(--text-primary)' }}>Build, Track, and Manage Everything in One Place</h1>
                  <p className="hero-subheading">
                    Vasundhara coordinates real-time atmospheric modeling, Sentinel satellite river debris classifications, and automated compliance reports for municipal administrators in regional Indian languages.
                  </p>
                  <div className="hero-buttons">
                    <button className="btn-landing-primary" onClick={() => setActiveTab('dashboard')}>
                      {t('launchBtn')}
                    </button>
                    <button className="btn-landing-secondary" onClick={() => setActiveTab('sdk')}>
                      {t('readSdk')}
                    </button>
                  </div>
                </div>
                <div>
                  {/* Premium mock-up widget styled like Stripe */}
                  <div className="glass-panel" style={{ padding: '2rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Vasundhara Active Feeds</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <RefreshCw size={12} className="spin" style={{ animation: 'spin 4s linear infinite' }} /> Ingesting Live Open-Meteo
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '4px' }}>
                          <span>Assi Ghat CPCB PM2.5</span>
                          <strong style={{ color: 'var(--accent)' }}>{sensors.find(s=>s.id==='Varanasi-Ghat-01')?.value || 42} µg/m³</strong>
                        </div>
                        <div style={{ height: '4px', width: '100%', background: 'var(--border-color)', borderRadius: '2px' }}>
                          <div style={{ height: '100%', width: '60%', background: 'var(--accent)' }}></div>
                        </div>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '4px' }}>
                          <span>Satellite river garbage detection</span>
                          <strong style={{ color: 'var(--color-orange)' }}>3 Clusters (Active)</strong>
                        </div>
                        <div style={{ height: '4px', width: '100%', background: 'var(--border-color)', borderRadius: '2px' }}>
                          <div style={{ height: '100%', width: '85%', background: 'var(--color-orange)' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Feature Grid */}
              <section className="landing-section">
                <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '3rem' }}>Ecosystem Monitoring Core</h2>
                <div className="feature-grid">
                  <div className="feature-card">
                    <Compass className="feature-icon-wrapper" size={24} />
                    <h3 className="feature-title">Geospatial satellite layers</h3>
                    <p className="feature-desc">Fuses multispectral bands from Sentinel-2 to detect floating river plastics and track toxic effluents.</p>
                  </div>
                  <div className="feature-card">
                    <Activity className="feature-icon-wrapper" size={24} />
                    <h3 className="feature-title">Live CPCB stations Ingestion</h3>
                    <p className="feature-desc">Pulls real-time air quality metrics directly from open meteorological networks, updating forecasts every 20s.</p>
                  </div>
                  <div className="feature-card">
                    <Building2 className="feature-icon-wrapper" size={24} />
                    <h3 className="feature-title">Massive CO₂ Spike Audits</h3>
                    <p className="feature-desc">Autogenerates formal penalty audit documents and triggers on-device PDF exports for SPCB compliance.</p>
                  </div>
                  <div className="feature-card">
                    <Globe className="feature-icon-wrapper" size={24} />
                    <h3 className="feature-title">Multilingual localization</h3>
                    <p className="feature-desc">Bilingual alerts and reports translate seamlessly to Hindi, Kannada, Tamil, or English instantly.</p>
                  </div>
                </div>
              </section>

              {/* How It Works */}
              <section className="landing-section">
                <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '3rem' }}>Operation Pipeline</h2>
                <div className="steps-container">
                  <div className="step-card">
                    <div className="step-num">01</div>
                    <div className="step-title">Connect APIs</div>
                    <div className="step-desc">Establish secure feeds to satellite registers and live weather systems.</div>
                  </div>
                  <div className="step-card">
                    <div className="step-num">02</div>
                    <div className="step-title">Process Sentinel</div>
                    <div className="step-desc">Extract water bounds using NDWI indices and map coordinate loops.</div>
                  </div>
                  <div className="step-card">
                    <div className="step-num">03</div>
                    <div className="step-title">Trigger Audits</div>
                    <div className="step-desc">If threshold metrics are breached, compile formal legal reports.</div>
                  </div>
                  <div className="step-card">
                    <div className="step-num">04</div>
                    <div className="step-title">Export PDF</div>
                    <div className="step-desc">Print scorecards directly from dashboard or Kotlin android app.</div>
                  </div>
                </div>
              </section>

              {/* Social proof */}
              <section className="landing-section stats-grid">
                <div>
                  <div className="stat-val">100%</div>
                  <div className="stat-label">Real Meteorological Feeds</div>
                </div>
                <div>
                  <div className="stat-val">3+ Wards</div>
                  <div className="stat-label">Varanasi Ghats Tracked</div>
                </div>
                <div>
                  <div className="stat-val">99.4%</div>
                  <div className="stat-label">AI Segmentation Efficacy</div>
                </div>
              </section>
            </div>
          )}

          {/* Active Dashboard Home */}
          {activeTab === 'dashboard' && (
            <>
              {/* Metrics */}
              <div className="grid-metrics">
                <div className="metric-card glass-panel green">
                  <div className="metric-header">
                    <span className="metric-title">{t('cityCarbon')}</span>
                    <Leaf size={16} className="text-secondary" />
                  </div>
                  <span className="metric-value">{cityWideCarbon} µg/m³</span>
                  <div className="metric-change">
                    <span>Average of all active CPCB nodes</span>
                  </div>
                </div>

                <div className="metric-card glass-panel accent">
                  <div className="metric-header">
                    <span className="metric-title">{t('riverDebris')}</span>
                    <Database size={16} className="text-secondary" />
                  </div>
                  <span className="metric-value">{riverGarbage.length} Detections</span>
                  <div className="metric-change">
                    <span>Active Ganges satellite sweeps</span>
                  </div>
                </div>

                <div className="metric-card glass-panel orange">
                  <div className="metric-header">
                    <span className="metric-title">{t('kumbhAssembly')}</span>
                    <User size={16} className="text-secondary" />
                  </div>
                  <span className="metric-value">{(kumbhStats.crowdEstimate / 1000).toFixed(0)}k visitors</span>
                  <div className="metric-change">
                    <span>Refuse index: {kumbhStats.wasteGenerated} tons/day</span>
                  </div>
                </div>

                <div className="metric-card glass-panel red">
                  <div className="metric-header">
                    <span className="metric-title">{t('activeAlerts')}</span>
                    <ShieldAlert size={16} className="text-secondary" />
                  </div>
                  <span className="metric-value">{activeWarningsCount} alerts</span>
                  <div className="metric-change">
                    <span>Requires inspector dispatch</span>
                  </div>
                </div>
              </div>

              {/* Map & Console Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div className="dashboard-panel glass-panel" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Compass size={16} style={{ color: 'var(--accent)' }} />
                      {t('twinMap')}
                    </h3>
                    <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => setActiveTab('digitalTwin')}>
                      Expand Map
                    </button>
                  </div>
                  <DigitalTwinMap 
                    sensors={sensors} 
                    bins={bins} 
                    trucks={trucks} 
                    policies={policies}
                    riverGarbage={riverGarbage}
                    kumbhStats={kumbhStats}
                    theme={theme}
                  />
                </div>

                <div className="dashboard-panel glass-panel" style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Activity size={16} style={{ color: 'var(--accent)' }} />
                    Live Event Stream
                  </h3>
                  <StreamConsole logs={logs} />
                </div>
              </div>

              {/* Analytics & Compliance */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="dashboard-panel glass-panel" style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Trends Chart</h3>
                  <AnalyticsPanel historicalData={historicalData} />
                </div>

                <div className="dashboard-panel glass-panel" style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Flue Gas limits</h3>
                  <IndustrialCompliance factories={factories} minimal={true} />
                </div>
              </div>
            </>
          )}

          {/* Sub Tab Routing */}
          {activeTab === 'digitalTwin' && (
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <DigitalTwinMap 
                sensors={sensors} 
                bins={bins} 
                trucks={trucks} 
                policies={policies}
                riverGarbage={riverGarbage}
                kumbhStats={kumbhStats}
                interactive={true}
                theme={theme}
              />
            </div>
          )}

          {activeTab === 'edgeSim' && (
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <EdgeSegregationSim onSegregate={handleEdgeClassification} />
            </div>
          )}

          {activeTab === 'citizenApp' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Citizen Portal Overview</h3>
                <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>
                  Simulated mobile app showing smart bins, tracking personal carbon offsets, and claiming rewards.
                </p>
                <div className="glass-panel" style={{ padding: '1rem', borderLeft: '3px solid var(--accent)', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', display: 'block' }}>Redeemable points balance</span>
                  <strong style={{ fontSize: '1.5rem' }}>{citizenStats.points} pts</strong>
                </div>
              </div>
              <CitizenAppFrame 
                stats={citizenStats} 
                bins={bins}
                onTriggerReport={(binId) => {
                  setBins(prev => prev.map(b => b.id === binId ? { ...b, fillLevel: 10 } : b));
                  setCitizenStats(prev => ({ ...prev, points: prev.points + 50 }));
                  addLog('citizen', 'info', `Reported smart bin ${binId}. empty route executed.`);
                  triggerToast('Bin emptied', 'primary', `Citizen reported bin successfully empty. rewarded 50 pts.`);
                }}
              />
            </div>
          )}

          {activeTab === 'industrial' && (
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem' }}>ESG Compliance Scorecard</h3>
              <IndustrialCompliance factories={factories} minimal={false} />
            </div>
          )}

          {activeTab === 'policy' && (
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <PolicySimulation policies={policies} onChange={setPolicies} />
            </div>
          )}

          {activeTab === 'reports' && (
            <ReportGenerator reports={reports} />
          )}

          {activeTab === 'carbonCalc' && (
            <CarbonCalculator userEmail={user.email} />
          )}

          {activeTab === 'sdk' && (
            <DeveloperPlaybook />
          )}

        </div>
      </main>
    </div>
  );
}

export default App;
