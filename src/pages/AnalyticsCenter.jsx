import React from 'react';
import { motion } from 'framer-motion';
import { 
  LineChart, 
  Line, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { Sparkles, Calendar, TrendingUp, Volume2, ShieldCheck, Heart } from 'lucide-react';

export default function AnalyticsCenter({ report = {} }) {
  const { userName = 'Harishlal M E', summary = {}, events = [] } = report;
  const riskScore = summary.riskScore || 0;
  const fillerCount = summary.fillerCount || 0;
  const pauseTime = summary.pauseTime || 0;
  const speechSpeed = summary.speechSpeed || 140;

  // Radar Data
  const radarData = [
    { subject: 'Frameworks', A: 90, B: 100, fullMark: 100 },
    { subject: 'Languages', A: 85, B: 100, fullMark: 100 },
    { subject: 'Databases', A: 80, B: 90, fullMark: 100 },
    { subject: 'Security', A: 95, B: 95, fullMark: 100 },
    { subject: 'ML & Analytics', A: 40, B: 80, fullMark: 100 }
  ];

  // Donut Pie Data for speech metrics
  const speechFluencyData = [
    { name: 'Spoken Content', value: 75, color: '#6366f1' },
    { name: 'Pause Intervals', value: 15, color: '#f59e0b' },
    { name: 'Filler Disruptions', value: 10, color: '#ef4444' }
  ];

  // Bar Data
  const timelineScores = [
    { name: 'Q1', stability: 98, fluency: 85 },
    { name: 'Q2', stability: 95, fluency: 88 },
    { name: 'Q3', stability: 88, fluency: 78 }
  ];

  return (
    <div className="flex-1 py-8 px-8 overflow-y-auto vercel-grid ambient-indigo-glow">
      
      {/* Title Header */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/5">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Performance Audit Center</h2>
          <p className="text-xs text-slate-400 mt-1">Aggregated analytics reviewing candidate technical, speech, and integrity scores.</p>
        </div>
      </div>

      {/* Recharts Grid (col-span-2) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* Radar skill alignment chart */}
        <div className="glass-plate glow-card p-6 rounded-2xl">
          <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider text-slate-300">Technical Competency Index</h3>
          
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.05)" />
                <PolarAngleAxis dataKey="subject" stroke="#6b7280" fontSize={10} />
                <Radar name="Candidate Profile" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} />
                <Radar name="Target Requirement" dataKey="B" stroke="rgba(255,255,255,0.2)" fill="transparent" />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut pie fluency chart */}
        <div className="glass-plate glow-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider text-slate-300">Speech Composition Analysis</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={speechFluencyData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={65}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {speechFluencyData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legends list */}
              <div className="flex flex-col gap-3">
                {speechFluencyData.map((d, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                    <div>
                      <span className="text-[10px] font-bold text-slate-300 block">{d.name}</span>
                      <span className="text-[9px] text-slate-500 mt-0.5 block">{d.value}% composition weight</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Fluency footer metadata */}
          <div className="border-t border-white/5 pt-4 mt-4 grid grid-cols-3 gap-2 text-center">
            <div>
              <span className="text-[8px] uppercase font-black text-slate-500 block">Filler Count</span>
              <span className="font-mono text-xs font-bold text-indigo-400 mt-1 block">{fillerCount} instances</span>
            </div>
            <div>
              <span className="text-[8px] uppercase font-black text-slate-500 block">Pauses Total</span>
              <span className="font-mono text-xs font-bold text-amber-400 mt-1 block">{pauseTime.toFixed(1)}s</span>
            </div>
            <div>
              <span className="text-[8px] uppercase font-black text-slate-500 block">Speech Speed</span>
              <span className="font-mono text-xs font-bold text-emerald-400 mt-1 block">{speechSpeed} WPM</span>
            </div>
          </div>
        </div>

      </div>

      {/* Stability Bar chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Bar charts (col-span-2) */}
        <div className="glass-plate glow-card p-6 rounded-2xl lg:col-span-2">
          <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider text-slate-300">Workspace Stability vs Speech Fluency</h3>
          
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timelineScores} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090e1a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }} 
                  labelStyle={{ color: '#fff', fontSize: '10px', fontWeight: 'bold' }}
                />
                <Bar dataKey="stability" name="Workspace Stability" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="fluency" name="Speech Fluency Index" fill="rgba(99,102,241,0.25)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Summary cards */}
        <div className="glass-plate glow-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider text-slate-300">Auditor Evaluation</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-6">
              The candidate demonstrates highly cohesive structure inside backend architectural answers.
            </p>
            
            <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/20 mb-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[10px] uppercase font-black text-indigo-300">Compliant Sandbox</h4>
                <p className="text-[9.5px] text-slate-400 mt-1 leading-normal">
                  Proctor events remained optimal with focus levels exceeding 94%. No repeat exception events detected.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
