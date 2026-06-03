// PREMIUM REAL-TIME INTEGRITY ALERTS PANEL - VERIHIRE AI
import React from 'react';
import { 
  Smartphone, 
  Tv, 
  BookOpen, 
  Users, 
  EyeOff, 
  Maximize2, 
  AlertTriangle 
} from 'lucide-react';

export default function AlertsPanel({ events = [], maxDisplay = 4 }) {
  // Map icons to rule keys
  const getIcon = (ruleKey) => {
    switch (ruleKey) {
      case 'PHONE_DETECTED':
        return <Smartphone className="w-4 h-4" />;
      case 'SCREEN_DETECTED':
        return <Tv className="w-4 h-4" />;
      case 'BOOK_DETECTED':
        return <BookOpen className="w-4 h-4" />;
      case 'ADDITIONAL_PERSON':
        return <Users className="w-4 h-4" />;
      case 'FOCUS_LOSS':
        return <EyeOff className="w-4 h-4" />;
      case 'FULLSCREEN_EXIT':
        return <Maximize2 className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getStyleClass = (ruleKey) => {
    switch (ruleKey) {
      case 'ADDITIONAL_PERSON':
      case 'PHONE_DETECTED':
        return {
          leftBorderClass: 'crimson-left',
          badgeClass: 'badge-crimson'
        };
      case 'SCREEN_DETECTED':
      case 'FULLSCREEN_EXIT':
        return {
          leftBorderClass: 'amber-left',
          badgeClass: 'badge-amber'
        };
      default:
        return {
          leftBorderClass: 'primary-left',
          badgeClass: 'badge-primary'
        };
    }
  };

  const displayedEvents = events.slice(0, maxDisplay);

  return (
    <div className="alerts-list-wrapper">
      {events.length === 0 ? (
        <div className="panel-glass text-center" style={{ borderStyle: 'dashed', padding: '32px 16px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: 'hsla(150, 84%, 53%, 0.08)',
            border: '1px solid hsla(150, 84%, 53%, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'hsl(150, 84%, 53%)',
            margin: '0 auto 12px auto'
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
            </svg>
          </div>
          <p className="text-xs font-bold" style={{ color: 'hsl(var(--text-primary))' }}>Environment Integrity Intact</p>
          <p className="text-muted" style={{ fontSize: '0.68rem', marginTop: '4px' }}>Scanning active workspace for anomalies...</p>
        </div>
      ) : (
        displayedEvents.map((ev, index) => {
          const style = getStyleClass(ev.ruleKey);
          return (
            <div 
              key={ev.id} 
              className={`alert-card-live ${style.leftBorderClass}`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Dynamic Warning Icon Wrapper */}
              <div 
                className="alert-card-icon"
                style={{
                  color: ev.ruleKey.includes('DETECTED') || ev.ruleKey === 'ADDITIONAL_PERSON'
                    ? 'hsl(346, 84%, 61%)' 
                    : 'hsl(40, 96%, 53%)'
                }}
              >
                {getIcon(ev.ruleKey)}
              </div>

              {/* Alert Content */}
              <div className="alert-card-body">
                <div className="alert-card-header">
                  <span className={`badge ${style.badgeClass}`} style={{ fontSize: '0.58rem', padding: '1px 6px' }}>
                    {ev.category}
                  </span>
                  <span className="font-mono text-muted" style={{ fontSize: '0.62rem' }}>
                    {ev.formattedTime}
                  </span>
                </div>
                <p className="alert-card-title">
                  {ev.type}
                </p>
                <p className="alert-card-desc mt-2">
                  {ev.description}
                </p>
                {ev.occurrenceIndex > 1 && (
                  <div style={{ marginTop: '8px', fontSize: '0.58rem', fontWeight: '800', color: 'hsl(var(--crimson))', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    • Escalated Repeat Violation (x{ev.occurrenceIndex})
                  </div>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
