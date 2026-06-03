// COMPREHENSIVE POST-INTERVIEW AUDIT REPORT - VERIHIRE AI
import React from 'react';
import { 
  ShieldCheck, 
  Calendar, 
  AlertOctagon, 
  RefreshCw,
  Download,
  Users,
  EyeOff,
  Maximize2,
  Smartphone,
  BookOpen,
  FileText
} from 'lucide-react';
import RiskGauge from '../components/RiskGauge';
import EventTimeline from '../components/EventTimeline';

export default function AnalyticsView({ report = {}, onRestart }) {
  const { userName = 'Harishlal M E', events = [], summary = {}, completedAt = new Date() } = report;
  const riskScore = summary.riskScore || 0;

  // Determine standard integrity ratings
  let rating = 'Excellent';
  let ratingColor = 'text-emerald';
  let ratingBg = 'bg-emerald/5 border-emerald/20';
  let ratingBorder = 'border-l-4 border-l-[hsl(150,84%,53%)]';
  let ratingDesc = 'Candidate workspace remained fully compliant. Excellent sandbox integrity.';

  if (riskScore > 12 && riskScore <= 30) {
    rating = 'Medium Deviation';
    ratingColor = 'text-amber';
    ratingBorder = 'border-l-4 border-l-[hsl(40,96%,53%)]';
    ratingBg = 'bg-amber/5 border-amber/20';
    ratingDesc = 'Minor environment anomalies detected. Focused review recommended.';
  } else if (riskScore > 30) {
    rating = 'Elevated Deviation';
    ratingColor = 'text-crimson';
    ratingBorder = 'border-l-4 border-l-[hsl(346,84%,61%)]';
    ratingBg = 'bg-crimson/5 border-crimson/20';
    ratingDesc = 'Multiple persistent environment anomalies observed. Comprehensive audit recommended.';
  }

  // Count events by specific proctoring rules
  const phoneCount = events.filter(e => e.ruleKey === 'PHONE_DETECTED').length;
  const personCount = events.filter(e => e.ruleKey === 'ADDITIONAL_PERSON').length;
  const bookCount = events.filter(e => e.ruleKey === 'BOOK_DETECTED').length;
  const focusCount = events.filter(e => e.ruleKey === 'FOCUS_LOSS' || e.ruleKey === 'FULLSCREEN_EXIT').length;

  return (
    <div className="slide-up" style={{ padding: '16px 0' }}>
      {/* Title Header */}
      <div className="pb-6 mb-8 border-b" style={{ display: 'flex', flexDirection: 'column', mdDirection: 'row', justifyContent: 'space-between', alignItems: 'start', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="brand-icon" style={{ width: '28px', height: '28px' }}>
              <ShieldCheck className="w-4 h-4 text-white" />
            </span>
            <h1 className="text-gradient-primary" style={{ fontSize: '1.8rem' }}>
              Environment Integrity Audit Report
            </h1>
          </div>
          <p className="text-xs text-muted mt-2" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar className="w-3.5 h-3.5" /> Compiled on {completedAt.toLocaleString()}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={() => window.print()}
            className="btn-secondary"
            style={{ padding: '8px 16px', fontSize: '0.75rem' }}
          >
            <Download className="w-3.5 h-3.5" /> Export Audit PDF
          </button>
          
          <button
            onClick={onRestart}
            className="btn-primary"
            style={{ padding: '8px 16px', fontSize: '0.75rem' }}
          >
            <RefreshCw className="w-3.5 h-3.5" /> Run Fresh Interview Scan
          </button>
        </div>
      </div>

      {/* Grid: Risk Score Gauge and Integrity Summary Cards */}
      <div className="grid-lobby" style={{ marginBottom: '32px' }}>
        
        {/* HSL Speedometer Risk Gauge */}
        <div className="panel-glass" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h3 className="uppercase font-bold tracking-wider text-muted mb-4" style={{ fontSize: '0.7rem' }}>
            Integrity Risk Index
          </h3>
          <RiskGauge score={riskScore} size={150} strokeWidth={11} />
        </div>

        {/* Audit Rating Banner & Statistics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className={`panel-glass ${ratingBorder}`} style={{ display: 'flex', flexDirection: 'column', smDirection: 'row', justifyContent: 'space-between', gap: '16px', padding: '20px', background: 'rgba(15, 23, 42, 0.2)' }}>
            <div>
              <h3 className="uppercase font-bold tracking-wider text-muted" style={{ fontSize: '0.7rem' }}>
                Compliance Classification
              </h3>
              <p className={`font-bold mt-1 ${ratingColor}`} style={{ fontSize: '1.3rem' }}>
                {rating}
              </p>
              <p className="text-xs text-secondary mt-1" style={{ maxWidth: '420px', lineHeight: '1.4' }}>
                {ratingDesc}
              </p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minWidth: '150px' }}>
              <span className="uppercase font-bold tracking-wider text-muted" style={{ fontSize: '0.62rem' }}>Candidate Identity</span>
              <span className="font-bold text-sm" style={{ color: '#fff' }}>{userName}</span>
              <span className="text-muted font-mono" style={{ fontSize: '0.65rem', marginTop: '2px' }}>Audit Ref #{(completedAt.getTime() % 1000000)}</span>
            </div>
          </div>

          {/* Quick Metrics grid */}
          <div className="grid-metrics">
            <div className="panel-glass" style={{ padding: '16px', background: 'rgba(15, 23, 42, 0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'hsl(var(--text-muted))', marginBottom: '8px' }}>
                <Smartphone className="w-4 h-4" />
                <span className="uppercase font-bold tracking-wider" style={{ fontSize: '0.58rem' }}>Device Visible</span>
              </div>
              <p className="font-bold" style={{ fontSize: '1.6rem', color: '#fff' }}>{phoneCount}</p>
              <p className="text-muted" style={{ fontSize: '0.65rem', marginTop: '2px' }}>Handsets detected</p>
            </div>

            <div className="panel-glass" style={{ padding: '16px', background: 'rgba(15, 23, 42, 0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'hsl(var(--text-muted))', marginBottom: '8px' }}>
                <Users className="w-4 h-4" />
                <span className="uppercase font-bold tracking-wider" style={{ fontSize: '0.58rem' }}>Extra Persons</span>
              </div>
              <p className="font-bold" style={{ fontSize: '1.6rem', color: '#fff' }}>{personCount}</p>
              <p className="text-muted" style={{ fontSize: '0.65rem', marginTop: '2px' }}>Face detections</p>
            </div>

            <div className="panel-glass" style={{ padding: '16px', background: 'rgba(15, 23, 42, 0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'hsl(var(--text-muted))', marginBottom: '8px' }}>
                <BookOpen className="w-4 h-4" />
                <span className="uppercase font-bold tracking-wider" style={{ fontSize: '0.58rem' }}>Reference Items</span>
              </div>
              <p className="font-bold" style={{ fontSize: '1.6rem', color: '#fff' }}>{bookCount}</p>
              <p className="text-muted" style={{ fontSize: '0.65rem', marginTop: '2px' }}>Books visible</p>
            </div>

            <div className="panel-glass" style={{ padding: '16px', background: 'rgba(15, 23, 42, 0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'hsl(var(--text-muted))', marginBottom: '8px' }}>
                <EyeOff className="w-4 h-4" />
                <span className="uppercase font-bold tracking-wider" style={{ fontSize: '0.58rem' }}>Focus Drift</span>
              </div>
              <p className="font-bold" style={{ fontSize: '1.6rem', color: '#fff' }}>{focusCount}</p>
              <p className="text-muted" style={{ fontSize: '0.65rem', marginTop: '2px' }}>Sandbox exits</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main timeline & log reports */}
      <div className="grid-lobby">
        {/* Left: Beautiful vertical event timeline & Heatmap */}
        <div>
          <h3 className="uppercase font-bold tracking-wider mb-4" style={{ color: '#fff', fontSize: '0.78rem' }}>
            Workspace Integrity Timeline Stream
          </h3>
          <EventTimeline events={events} riskSummary={summary} />
        </div>

        {/* Right: Academic/Enterprise Legal Advice and Vocabulary Reference Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="panel-glass" style={{ background: 'rgba(15, 23, 42, 0.3)' }}>
            <h3 className="uppercase font-bold tracking-wider border-b pb-3 mb-3" style={{ color: '#fff', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertOctagon className="w-4 h-4 text-primary" /> Integrity Review Policy
            </h3>
            <p className="text-xs text-secondary mb-4" style={{ lineHeight: '1.4' }}>
              This environment log tracks visual anomalies and browser focus drift strictly to measure workspace stability during high-stakes assessments.
            </p>
            
            <div style={{ padding: '16px', borderRadius: '8px', background: 'rgba(4, 8, 16, 0.5)', border: '1px solid hsla(210, 40%, 100%, 0.04)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h4 className="uppercase font-bold tracking-wider text-xs" style={{ color: '#fff' }}>
                Academic Best Practices
              </h4>
              <p className="text-muted" style={{ fontSize: '0.72rem', lineHeight: '1.4' }}>
                <strong>1. Do Not Assume Malpractice:</strong> A high Integrity Risk Score represents workspace anomalies (like lighting anomalies causing face blocks, or reference books) rather than direct cheating.
              </p>
              <p className="text-muted" style={{ fontSize: '0.72rem', lineHeight: '1.4' }}>
                <strong>2. Perform Human Verification:</strong> Always cross-reference high scores against recorded timestamps in this dashboard using video audits.
              </p>
              <p className="text-muted" style={{ fontSize: '0.72rem', lineHeight: '1.4' }}>
                <strong>3. Sandbox Tolerances:</strong> Adjust risk score thresholds based on context (e.g. open-book vs closed-book checks).
              </p>
            </div>

            <div className="text-muted mt-4" style={{ display: 'flex', gap: '8px', alignItems: 'start', fontSize: '0.72rem' }}>
              <FileText className="w-4 h-4 text-muted" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span style={{ lineHeight: '1.3' }}>
                <strong>System Vocabulary compliance check:</strong> This platform strictly utilizes legally defendable terminology (e.g. <em>Environment Focus Degradation</em>) avoiding biased labels.
              </span>
            </div>
          </div>

          {/* Quick Summary list of total anomalies */}
          <div className="panel-glass">
            <h3 className="uppercase font-bold tracking-wider mb-4" style={{ color: '#fff', fontSize: '0.78rem' }}>
              Anomaly Category Audits
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'Environment Focus Degradation', count: events.filter(e => e.ruleKey === 'FOCUS_LOSS').length },
                { name: 'Sandbox Boundary Departure', count: events.filter(e => e.ruleKey === 'FULLSCREEN_EXIT').length },
                { name: 'Unauthorized Device Visibility', count: events.filter(e => e.ruleKey === 'PHONE_DETECTED').length },
                { name: 'Reference Material Visibility', count: events.filter(e => e.ruleKey === 'BOOK_DETECTED').length },
                { name: 'Unauthorized Secondary Screens', count: events.filter(e => e.ruleKey === 'SCREEN_DETECTED').length },
                { name: 'Additional Person Presence', count: events.filter(e => e.ruleKey === 'ADDITIONAL_PERSON').length }
              ].map((category, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', borderBottom: '1px solid hsla(210, 40%, 100%, 0.05)', paddingBottom: '10px' }}>
                  <span className="text-secondary font-bold">{category.name}</span>
                  <span className="font-mono font-bold" style={{ 
                    padding: '2px 8px', 
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    background: category.count > 0 ? 'hsla(346, 84%, 61%, 0.08)' : 'rgba(15, 23, 42, 0.4)',
                    color: category.count > 0 ? 'hsl(346, 84%, 61%)' : 'hsl(var(--text-muted))',
                    border: category.count > 0 ? '1px solid hsla(346, 84%, 61%, 0.18)' : '1px solid hsla(210, 40%, 100%, 0.04)'
                  }}>
                    {category.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
