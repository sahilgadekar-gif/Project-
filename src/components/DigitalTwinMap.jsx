import React, { useEffect, useRef, useState } from 'react';
import { Layers, MapPin, Database, Compass } from 'lucide-react';

function DigitalTwinMap({ sensors, bins, trucks, policies, riverGarbage, kumbhStats, interactive = false, theme = 'dark' }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const layersRef = useRef([]);
  
  const [activeOverlay, setActiveOverlay] = useState('satellite'); // satellite, carbon, bins, fleet
  const [mapCenter, setMapCenter] = useState([20.0030, 73.7950]); // Godavari center

  // 1. INITIALIZE LEAFLET MAP ONCE
  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current, {
        center: mapCenter,
        zoom: 14,
        zoomControl: true,
        attributionControl: false
      });
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // 2. DYNAMICALLY SWAP BASEMAP LAYER BASED ON THEME AND ACTIVE OVERLAY
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    if (tileLayerRef.current) {
      mapInstanceRef.current.removeLayer(tileLayerRef.current);
    }

    let tileUrl = '';
    
    if (activeOverlay === 'satellite') {
      // Real satellite imagery background exactly like the user's reference image
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    } else {
      // Clean, professional vector GIS basemaps
      tileUrl = theme === 'dark'
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
    }

    tileLayerRef.current = L.tileLayer(tileUrl, {
      maxZoom: 18
    });
    tileLayerRef.current.addTo(mapInstanceRef.current);

  }, [theme, activeOverlay]);

  const panToLocation = (lat, lng, zoomLevel = 14) => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([lat, lng], zoomLevel);
      setMapCenter([lat, lng]);
    }
  };

  // 3. DRAW DYNAMIC SATELLITE LAYERS & GLOWING PLASTIC HOTSPOTS
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Clear old vector overlays
    layersRef.current.forEach(layer => {
      if (mapInstanceRef.current.hasLayer(layer)) {
        mapInstanceRef.current.removeLayer(layer);
      }
    });
    layersRef.current = [];

    // Nashik Godavari River bends polyline course
    const godavariPath = [
      [20.0160, 73.7550],
      [20.0210, 73.7660],
      [20.0160, 73.7810],
      [20.0075, 73.7885], // Ram Kund
      [19.9960, 73.7990], // Talkuteshwar
      [20.0010, 73.8150], // Tapovan downstream
      [19.9880, 73.8320],
      [19.9720, 73.8440]
    ];

    if (activeOverlay === 'satellite') {
      // A. Translucent red-orange water index path overlay (Sentinel-2 FDI)
      const waterMask = L.polyline(godavariPath, {
        color: '#EA4335',
        weight: 34,
        opacity: 0.5,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(mapInstanceRef.current);
      layersRef.current.push(waterMask);

      // B. Glowing high-reflectance debris pixel clusters
      riverGarbage.forEach(debris => {
        const color = debris.severity === 'critical' ? '#EF4444' : '#F59E0B';

        // Outer glow rings
        const outerGlow = L.circle([debris.lat, debris.lng], {
          radius: 80 + (debris.size * 2),
          color: color,
          fillColor: '#F59E0B',
          fillOpacity: 0.75,
          weight: 2
        }).addTo(mapInstanceRef.current)
          .bindPopup(`
            <strong style="color: ${color};">Sentinel-2 Satellite sweep</strong><br/>
            Target: <b>${debris.name}</b><br/>
            Reflectance Area: <b>${debris.size} sq meters</b><br/>
            Verification: <b>Automated FDI Spike</b>
          `);
        layersRef.current.push(outerGlow);

        // Core gold pixel
        const corePixel = L.circle([debris.lat, debris.lng], {
          radius: 35,
          color: '#FFFFFF',
          fillColor: '#FBBF24',
          fillOpacity: 0.95,
          weight: 1.5
        }).addTo(mapInstanceRef.current);
        layersRef.current.push(corePixel);
      });

      // C. Replicate text labels from reference image
      // Label 1: marine debris callout
      const labelDebris = L.marker([20.0050, 73.7930], {
        icon: L.divIcon({
          className: 'custom-map-label',
          html: `<div style="background: rgba(15,23,42,0.9); color: #ffffff; padding: 6px 12px; border: 1.5px solid #EA4335; border-radius: 6px; font-size: 11px; white-space: nowrap; font-weight: bold; box-shadow: 0 4px 12px rgba(0,0,0,0.5);">
                  ← marine debris that likely originate from the shoreline
                 </div>`,
          iconSize: [200, 30]
        })
      }).addTo(mapInstanceRef.current);
      layersRef.current.push(labelDebris);

      // Label 2: Sentinel-2 FDI caption
      const labelCaption = L.marker([19.9820, 73.8320], {
        icon: L.divIcon({
          className: 'custom-map-label',
          html: `<div style="text-align: right; color: #ffffff; text-shadow: 2px 2px 8px rgba(0,0,0,0.9); font-size: 13px; font-weight: 800; font-family: sans-serif;">
                  Sentinel-2<br/>FDI visualization
                 </div>`,
          iconSize: [150, 40]
        })
      }).addTo(mapInstanceRef.current);
      layersRef.current.push(labelCaption);

      // Label 3: Google background map caption
      const labelBg = L.marker([20.0210, 73.7550], {
        icon: L.divIcon({
          className: 'custom-map-label',
          html: `<div style="color: #ffffff; text-shadow: 2px 2px 8px rgba(0,0,0,0.9); font-size: 13px; font-weight: 800; font-family: sans-serif;">
                  Google Satellite<br/>Background Map
                 </div>`,
          iconSize: [180, 40]
        })
      }).addTo(mapInstanceRef.current);
      layersRef.current.push(labelBg);

    } else if (activeOverlay === 'carbon') {
      // Draw CPCB nodes
      sensors.forEach(sensor => {
        let lat = 20.0030, lng = 73.7950;
        if (sensor.id === 'Nashik-RamKund-01') { lat = 20.0072; lng = 73.7890; }
        else if (sensor.id === 'Nashik-Dwarka-02') { lat = 19.9780; lng = 73.8120; }
        else if (sensor.id === 'Nashik-Ambad-03') { lat = 19.9540; lng = 73.7380; }
        else if (sensor.id === 'Nashik-Panchavati-04') { lat = 20.0120; lng = 73.8050; }
        else if (sensor.id === 'Nashik-Tapovan-05') { lat = 19.9990; lng = 73.8180; }

        const color = sensor.status === 'critical' ? 'var(--color-red)' : 
                      (sensor.status === 'warning' ? 'var(--color-orange)' : 'var(--color-green)');

        const sensorMarker = L.circleMarker([lat, lng], {
          radius: 12,
          fillColor: color,
          color: '#ffffff',
          weight: 2,
          fillOpacity: 0.85
        }).addTo(mapInstanceRef.current)
          .bindPopup(`
            <strong>CPCB Station</strong><br/>
            Node: <b>${sensor.name}</b><br/>
            Index: <b style="color: ${color};">${sensor.value} ${sensor.unit}</b>
          `);
        layersRef.current.push(sensorMarker);
      });

    } else if (activeOverlay === 'bins') {
      // Draw smart bins location coordinates mapped around Nashik
      bins.forEach(bin => {
        let lat = 20.0075, lng = 73.7885;
        if (bin.id === 'Bin-101') { lat = 20.0072; lng = 73.7890; } // Ram Kund
        else if (bin.id === 'Bin-102') { lat = 20.0090; lng = 73.7920; } // Panchavati
        else if (bin.id === 'Bin-103') { lat = 19.9540; lng = 73.7380; } // Ambad
        else if (bin.id === 'Bin-104') { lat = 19.9780; lng = 73.8120; } // Dwarka
        else if (bin.id === 'Bin-105') { lat = 19.9650; lng = 73.7450; }
        else if (bin.id === 'Bin-106') { lat = 19.9990; lng = 73.8180; } // Tapovan

        const color = bin.fillLevel >= 85 ? 'var(--color-red)' : 
                      (bin.fillLevel >= 50 ? 'var(--color-orange)' : 'var(--color-green)');

        const binMarker = L.circleMarker([lat, lng], {
          radius: 8,
          fillColor: color,
          color: '#000000',
          weight: 1.5,
          fillOpacity: 0.9
        }).addTo(mapInstanceRef.current)
          .bindPopup(`
            <strong>Smart Bin: ${bin.id}</strong><br/>
            Location: <b>${bin.address}</b><br/>
            Capacity: <b>${bin.fillLevel}% full</b>
          `);
        layersRef.current.push(binMarker);
      });

    } else if (activeOverlay === 'fleet') {
      // Draw trucks coordinates
      trucks.forEach(truck => {
        const lat = 19.9700 + (truck.y / 430) * 0.04;
        const lng = 73.7400 + (truck.x / 750) * 0.07;

        const truckMarker = L.circleMarker([lat, lng], {
          radius: 10,
          fillColor: 'var(--accent)',
          color: '#ffffff',
          weight: 2,
          fillOpacity: 0.95
        }).addTo(mapInstanceRef.current)
          .bindPopup(`
            <strong>GPS Fleet Tracker</strong><br/>
            ID: <b>${truck.id}</b><br/>
            Capacity: <b>${truck.currentLoad}%</b><br/>
            Status: <b>${truck.status}</b>
          `);
        layersRef.current.push(truckMarker);
      });
    }

  }, [activeOverlay, sensors, riverGarbage, bins, trucks]);

  return (
    <div>
      <div className="map-container">
        <div ref={mapRef} style={{ width: '100%', height: '100%', zIndex: 1 }}></div>
        
        {/* Layer Toggles */}
        <div className="map-controls">
          <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 800, marginBottom: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Layers size={10} /> Sentinel-2 FDI sweeps
          </span>
          <button 
            className={`map-control-btn ${activeOverlay === 'satellite' ? 'active' : ''}`}
            onClick={() => setActiveOverlay('satellite')}
          >
            Sentinel River Debris
          </button>
          <button 
            className={`map-control-btn ${activeOverlay === 'carbon' ? 'active' : ''}`}
            onClick={() => setActiveOverlay('carbon')}
          >
            CPCB Station Nodes
          </button>
          <button 
            className={`map-control-btn ${activeOverlay === 'bins' ? 'active' : ''}`}
            onClick={() => setActiveOverlay('bins')}
          >
            Smart Waste Bins
          </button>
          <button 
            className={`map-control-btn ${activeOverlay === 'fleet' ? 'active' : ''}`}
            onClick={() => setActiveOverlay('fleet')}
          >
            Logistics Fleet GPS
          </button>
        </div>
      </div>

      {/* Target Focus buttons */}
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button className="btn btn-secondary" style={{ flexGrow: 1 }} onClick={() => panToLocation(20.0075, 73.7885, 14)}>
          <Compass size={14} /> Center on Godavari (Ram Kund)
        </button>
        <button className="btn btn-secondary" style={{ flexGrow: 1 }} onClick={() => panToLocation(19.9990, 73.8180, 14)}>
          <Compass size={14} /> Center on Godavari Delta (Tapovan)
        </button>
      </div>
    </div>
  );
}

export default DigitalTwinMap;
