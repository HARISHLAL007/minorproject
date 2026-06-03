import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Clock, 
  ShieldAlert, 
  Smartphone, 
  Users, 
  EyeOff, 
  CheckCircle,
  TrendingUp,
  Cpu
} from 'lucide-react';
import EventTimeline from '../components/EventTimeline';
import RiskGauge from '../components/RiskGauge';

export default function IntegrityFeed({ report = {} }) {
  const { userName = 'Harishlal M E', events = [], summary = {} } = report;
  const riskScore = summary.riskScore || 0;

  // Aggregate Category counts
  const phoneDetections = events.filter(e => e.ruleKey === 'PHONE_DETECTED').length;
  const multiFaceDetections = events.filter(e => e.ruleKey === 'ADDITIONAL_PERSON').length;
  const focusLossDetections = events.filter(e => e.ruleKey === 'FOCUS_LOSS').length;

  return (
    <div className="flex-1 py-8 px-8 overflow-y-auto vercel-grid ambient-indigo-glow">
      
      {/* Title Header */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/5">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Integrity Log Registry</h2>
          <p className="text-xs text-slate-400 mt-1">Dedicated proctor review terminal listing real-time focus drift and biometric tracking alerts.</p>
        </div>
      </div>

      {/* Stats Board */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        {/* Core dynamic gauge */}
        <div className="glass-plate glow-card p-6 rounded-2xl flex flex-col items-center justify-center">
          <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider mb-4">Risk Severity Index</span>
          <RiskGauge score={riskScore} size={110} strokeWidth={9} />
        </div>

        {/* Aggregate cards */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-plate glow-card p-6 rounded-2xl flex flex-col justify-between">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider">Device Violations</span>
              <Smartphone className="w-4 h-4 text-indigo-400" />
            </div>
            <h3 className="text-3xl font-black text-white">{phoneDetections}</h3>
            <p className="text-[9.5px] text-slate-500 mt-1.5 leading-normal">Simulated handset objects visible in field of view.</p>
          </div>

          <div className="glass-plate glow-card p-6 rounded-2xl flex flex-col justify-between">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider">Face Exceptions</span>
              <Users className="w-4 h-4 text-rose-400" />
            </div>
            <h3 className="text-3xl font-black text-white">{multiFaceDetections}</h3>
            <p className="text-[9.5px] text-slate-500 mt-1.5 leading-normal">Additional individuals or face tracking exclusions.</p>
          </div>

          <div className="glass-plate glow-card p-6 rounded-2xl flex flex-col justify-between">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider">Focus Drift</span>
              <EyeOff className="w-4 h-4 text-amber-400" />
            </div>
            <h3 className="text-3xl font-black text-white">{focusLossDetections}</h3>
            <p className="text-[9.5px] text-slate-500 mt-1.5 leading-normal">Browser tab defocus and fullscreen exits.</p>
          </div>
        </div>
      </div>

      {/* Main timeline streams */}
      <div className="grid grid-cols-1 gap-6">
        <div className="glass-plate glow-card p-6 rounded-2xl">
          <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider text-slate-300">Workspace Stability Heatmap & Timelines</h3>
          
          {/* GitHub-style Heatmap Visualizer */}
          <div className="mb-8 p-4 rounded-xl bg-slate-950/60 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider">Session Activity Matrix</span>
              <div className="flex items-center gap-1.5 text-[8px] font-mono text-slate-500">
                <span>Safe</span>
                <span className="w-2.5 h-2.5 rounded bg-emerald-500/20 border border-emerald-500/40" />
                <span className="w-2.5 h-2.5 rounded bg-amber-500/20 border border-amber-500/40" />
                <span className="w-2.5 h-2.5 rounded bg-rose-500/40 border border-rose-500/60" />
                <span className="w-2.5 h-2.5 rounded bg-rose-600 border border-rose-400" />
                <span>Critical</span>
              </div>
            </div>
            <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide">
              {Array.from({ length: 45 }).map((_, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-1 shrink-0">
                  {Array.from({ length: 7 }).map((_, rowIdx) => {
                    // Random generation for visual effect, weighted towards safe
                    const rand = Math.random();
                    let colorClass = "bg-emerald-500/10 border-emerald-500/20";
                    if (rand > 0.95) colorClass = "bg-rose-600 border-rose-400";
                    else if (rand > 0.85) colorClass = "bg-rose-500/40 border-rose-500/60";
                    else if (rand > 0.7) colorClass = "bg-amber-500/20 border-amber-500/40";

                    return (
                      <motion.div 
                        key={rowIdx}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: (colIdx * 0.02) + (rowIdx * 0.01) }}
                        className={`w-3 h-3 rounded-[2px] border ${colorClass}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <EventTimeline events={events} riskSummary={summary} />
        </div>
      </div>

    </div>
  );
}
