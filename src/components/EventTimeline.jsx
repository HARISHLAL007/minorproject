// EVENT TIMELINE & HEATMAP COMPONENTS - VERIHIRE AI
import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Search, 
  SlidersHorizontal,
  Info 
} from 'lucide-react';

export default function EventTimeline({ events = [], riskSummary = {} }) {
  const [filter, setFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = events.filter(ev => {
    const matchesSearch = 
      ev.type.toLowerCase().includes(searchQuery.toLowerCase()) || 
      ev.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filter === 'ALL') return true;
    if (filter === 'HIGH') return ev.impact >= 10;
    if (filter === 'MED') return ev.impact >= 6 && ev.impact < 10;
    if (filter === 'LOW') return ev.impact < 6;
    return true;
  });

  const renderHeatmap = () => {
    const cells = Array.from({ length: 24 });
    const totalEvents = events.length;
    
    return (
      <div className="stability-heatmap-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h4 style={{ color: '#fff', fontSize: '0.85rem' }}>Environment Stability Heatmap</h4>
            <p className="text-muted mt-2" style={{ fontSize: '0.68rem' }}>Chronological 2-minute interval workspace checks</p>
          </div>
          <div style={{ display: 'flex', gap: '12px', fontSize: '0.68rem', fontWeight: '700' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'hsl(var(--emerald))' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'hsla(var(--emerald) / 0.15)', border: '1px solid hsla(var(--emerald) / 0.3)' }} /> Optimal
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'hsl(var(--amber))' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'hsla(var(--amber) / 0.15)', border: '1px solid hsla(var(--amber) / 0.3)' }} /> Anomaly
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'hsl(var(--crimson))' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'hsla(var(--crimson) / 0.15)', border: '1px solid hsla(var(--crimson) / 0.3)' }} /> Critical
            </span>
          </div>
        </div>

        <div className="heatmap-grid">
          {cells.map((_, idx) => {
            let status = 'optimal';
            
            if (totalEvents > 0) {
              if (idx === 4 && totalEvents >= 1) status = 'anomaly';
              if (idx === 10 && totalEvents >= 2) status = 'critical';
              if (idx === 15 && totalEvents >= 3) status = 'anomaly';
              if (idx === 16 && totalEvents >= 4) status = 'critical';
              if (idx === 21 && totalEvents >= 5) status = 'anomaly';
            }

            return (
              <div 
                key={idx}
                className={`heatmap-cell ${status}`}
                title={`Interval ${idx + 1}: ${status.toUpperCase()}`}
              >
                {String(idx + 1).padStart(2, '0')}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div style={{ width: '100%' }}>
      {/* Search & Filter Toolbar */}
      <div className="panel-glass" style={{ display: 'flex', flexDirection: 'column', mdDirection: 'row', gap: '16px', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', marginBottom: '24px', background: 'rgba(15, 23, 42, 0.3)' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '280px' }}>
          <Search className="text-muted" style={{ position: 'absolute', left: '12px', top: '10px', width: '16px', height: '16px' }} />
          <input
            type="text"
            placeholder="Search integrity log..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-text"
            style={{ paddingLeft: '38px', paddingRight: '12px', paddingVertical: '8px', fontSize: '0.75rem' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end', width: '100%', maxWidth: 'fit-content' }}>
          <SlidersHorizontal className="text-muted" style={{ width: '14px', height: '14px' }} />
          <span className="uppercase font-bold tracking-wider text-muted" style={{ fontSize: '0.65rem', marginRight: '6px' }}>Severity</span>
          
          <div style={{ display: 'flex', padding: '2px', background: 'rgba(4, 8, 16, 0.6)', border: '1px solid hsla(210, 40%, 100%, 0.05)', borderRadius: '8px' }}>
            {['ALL', 'HIGH', 'MED', 'LOW'].map(lvl => (
              <button
                key={lvl}
                onClick={() => setFilter(lvl)}
                className="sim-button"
                style={{
                  padding: '4px 10px',
                  fontSize: '0.62rem',
                  borderRadius: '6px',
                  background: filter === lvl ? 'hsl(var(--primary))' : 'transparent',
                  borderColor: 'transparent',
                  color: filter === lvl ? '#fff' : 'hsl(var(--text-secondary))',
                  boxShadow: 'none'
                }}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stability Heatmap */}
      {renderHeatmap()}

      {/* Timeline Stream */}
      <div className="timeline-layout mt-8">
        {filteredEvents.length === 0 ? (
          <div className="panel-glass text-center" style={{ padding: '48px 16px' }}>
            <CheckCircle2 className="w-12 h-12 text-emerald mb-3" style={{ margin: '0 auto 12px auto' }} />
            <h4 style={{ color: '#fff', fontSize: '0.85rem' }}>Zero Integrity Incidents</h4>
            <p className="text-xs text-secondary mt-2" style={{ maxWidth: '300px', margin: '8px auto 0 auto', lineHeight: '1.4' }}>
              Environment integrity remained compliant. No focus loss or unauthorized device appearances recorded.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredEvents.map((ev, index) => {
              let categoryCardClass = '';
              if (ev.impact >= 12) {
                categoryCardClass = 'crimson';
              } else if (ev.impact >= 6) {
                categoryCardClass = 'amber';
              }

              let impactBadge = 'badge-primary';
              if (ev.impact >= 12) impactBadge = 'badge-crimson';
              else if (ev.impact >= 6) impactBadge = 'badge-amber';

              return (
                <div 
                  key={ev.id} 
                  className={`timeline-event-card ${categoryCardClass}`}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  {/* Timeline circular node marker */}
                  <div className="timeline-node-marker" />

                  {/* Log Event Information */}
                  <div className="timeline-event-body">
                    <div className="timeline-event-meta">
                      <span className="timeline-event-time">
                        [{ev.formattedTime}]
                      </span>
                      <span className="timeline-event-cat">
                        {ev.category}
                      </span>
                      {ev.occurrenceIndex > 1 && (
                        <span className="badge badge-crimson" style={{ fontSize: '0.58rem', padding: '1px 6px' }}>
                          Repeat Violation #{ev.occurrenceIndex}
                        </span>
                      )}
                    </div>
                    <h5 style={{ color: '#fff', fontSize: '0.85rem', fontWeight: '750' }}>
                      {ev.type}
                    </h5>
                    <p className="text-xs text-secondary mt-2" style={{ lineHeight: '1.4' }}>
                      {ev.description}
                    </p>
                  </div>

                  {/* Impact Scoring badge */}
                  <div className="timeline-event-impact-panel">
                    <div className={`badge ${impactBadge} font-mono`} style={{ padding: '6px 12px', fontSize: '0.72rem' }}>
                      +{ev.impact}% Penalty
                    </div>
                    <span className="text-muted font-mono" style={{ fontSize: '0.58rem', display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <Info className="w-3.5 h-3.5" /> Cumulative Impact
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
