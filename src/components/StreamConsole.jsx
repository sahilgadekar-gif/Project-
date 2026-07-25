import React, { useState } from 'react';
import { Terminal, Shield, Cpu, Compass, User, Info, Wifi } from 'lucide-react';

function StreamConsole({ logs }) {
  const [filter, setFilter] = useState('all');

  const filteredLogs = logs.filter(log => {
    if (filter === 'all') return true;
    return log.source === filter;
  });

  const getSourceIcon = (source) => {
    switch (source) {
      case 'iot':
        return <Wifi size={10} />;
      case 'edge':
        return <Cpu size={10} />;
      case 'gps':
        return <Compass size={10} />;
      case 'citizen':
        return <User size={10} />;
      default:
        return <Info size={10} />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
      {/* Filters header bar */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {['all', 'iot', 'edge', 'gps', 'citizen', 'system'].map(src => (
          <button
            key={src}
            className={`btn btn-secondary ${filter === src ? 'active' : ''}`}
            style={{ 
              fontSize: '0.65rem', 
              padding: '0.2rem 0.5rem',
              borderRadius: '6px',
              textTransform: 'uppercase',
              backgroundColor: filter === src ? 'var(--secondary-glow)' : 'transparent',
              borderColor: filter === src ? 'var(--secondary)' : 'var(--border-color)',
              color: filter === src ? 'var(--secondary)' : 'var(--text-secondary)'
            }}
            onClick={() => setFilter(src)}
          >
            {src}
          </button>
        ))}
      </div>

      {/* Terminal Display Panel */}
      <div className="console-container" style={{ flexGrow: 1 }}>
        {filteredLogs.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0', fontStyle: 'italic' }}>
            No matching events in the pipeline cache.
          </div>
        ) : (
          filteredLogs.map(log => (
            <div key={log.id} className="console-line">
              <span className="console-timestamp">[{log.timestamp}]</span>
              <span className={`console-source ${log.source}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                {getSourceIcon(log.source)}
                {log.source.toUpperCase()}
              </span>
              <span className="console-message" style={{
                color: log.type === 'error' ? 'var(--danger)' : 
                       (log.type === 'warning' ? 'var(--warning)' : 'var(--text-secondary)')
              }}>{log.message}</span>
            </div>
          ))
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Terminal size={10} />
          <span>Multi-Modal Stream Parser active</span>
        </span>
        <span>Telemetry buffer: {filteredLogs.length} events caching</span>
      </div>
    </div>
  );
}

export default StreamConsole;
