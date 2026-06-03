import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, 
  Users, 
  UserCheck, 
  Sparkles, 
  AlertOctagon, 
  ArrowRight,
  TrendingUp,
  Cpu,
  Trophy,
  Filter,
  Award,
  Search,
  Bell
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export default function AdminControl() {
  // Available domains in current session pools
  const domainsList = [
    'All Domains',
    'Full Stack Development',
    'Frontend Development',
    'Backend Development',
    'Growth Marketing & Analytics',
    'Product & UI/UX Design',
    'Technical Product Management',
    'Talent Operations & Recruitment'
  ];

  const [selectedDomain, setSelectedDomain] = useState('All Domains');
  const [searchTerm, setSearchTerm] = useState('');

  // Daily Trend Charts Data
  const trendData = [
    { name: '08:00', sessions: 15, violations: 1 },
    { name: '10:00', sessions: 32, violations: 2 },
    { name: '12:00', sessions: 48, violations: 4 },
    { name: '14:00', sessions: 41, violations: 1 },
    { name: '16:00', sessions: 58, violations: 5 },
    { name: '18:00', sessions: 36, violations: 3 }
  ];

  // Robust Master Candidate database for dynamic leaderboard sorting
  const allCandidates = [
    // Growth Marketing & Analytics
    { rank: 1, name: 'Harishlal M E', domain: 'Growth Marketing & Analytics', score: 94, integrity: 98, status: 'Verified', time: '10 mins ago', metrics: 'Google Analytics, SEO, Meta Ads' },
    { rank: 2, name: 'Vikram Sen', domain: 'Growth Marketing & Analytics', score: 88, integrity: 92, status: 'Verified', time: '1 hour ago', metrics: 'A/B Testing, SEM, SQL Queries' },
    { rank: 3, name: 'Meera Nair', domain: 'Growth Marketing & Analytics', score: 82, integrity: 85, status: 'Verified', time: 'Yesterday', metrics: 'Brand Strategist, Copywriting' },
    { rank: 4, name: 'Amit Roy', domain: 'Growth Marketing & Analytics', score: 71, integrity: 45, status: 'Flagged', time: '2 days ago', metrics: 'Ads Optimization (Tab switches x3)' },

    // Full Stack Development
    { rank: 1, name: 'Siddharth Rao', domain: 'Full Stack Development', score: 96, integrity: 99, status: 'Verified', time: '30 mins ago', metrics: 'React, FastAPI, Docker, PostgreSQL' },
    { rank: 2, name: 'Priya Sharma', domain: 'Full Stack Development', score: 91, integrity: 95, status: 'Verified', time: '2 hours ago', metrics: 'Tailwind CSS, Python, JWT Auth' },
    { rank: 3, name: 'Rohan Gupta', domain: 'Full Stack Development', score: 85, integrity: 65, status: 'Flagged', time: 'Yesterday', metrics: 'React context (Phone detected x1)' },
    { rank: 4, name: 'Karan Malhotra', domain: 'Full Stack Development', score: 78, integrity: 90, status: 'Verified', time: '3 days ago', metrics: 'Node.js, Express, MongoDB' },

    // Frontend Development
    { rank: 1, name: 'Aditi Verma', domain: 'Frontend Development', score: 93, integrity: 97, status: 'Verified', time: '10 mins ago', metrics: 'React Reconciliation, Fiber tree, CSS' },
    { rank: 2, name: 'Rahul Joshi', domain: 'Frontend Development', score: 87, integrity: 94, status: 'Verified', time: '4 hours ago', metrics: 'Web Vitals, LCP optimization' },
    { rank: 3, name: 'Neha Deshmukh', domain: 'Frontend Development', score: 80, integrity: 40, status: 'Terminated', time: 'Yesterday', metrics: 'Design systems (Sandbox breach)' },

    // Backend Development
    { rank: 1, name: 'Arjun Mehta', domain: 'Backend Development', score: 95, integrity: 98, status: 'Verified', time: '1 hour ago', metrics: 'FastAPI async IO, Redis cache, WAL' },
    { rank: 2, name: 'Sneha Patil', domain: 'Backend Development', score: 89, integrity: 92, status: 'Verified', time: 'Yesterday', metrics: 'SQL connection pooling, REST idempotency' },

    // Product & UI/UX Design
    { rank: 1, name: 'Ananya Hegde', domain: 'Product & UI/UX Design', score: 97, integrity: 100, status: 'Verified', time: '20 mins ago', metrics: 'Figma Auto-layout, Typography, tokens' },
    { rank: 2, name: 'Kabir Kapoor', domain: 'Product & UI/UX Design', score: 90, integrity: 93, status: 'Verified', time: '3 hours ago', metrics: 'User maps, Heuristics, Interaction' },
    
    // Technical Product Management
    { rank: 1, name: 'Devendra Singh', domain: 'Technical Product Management', score: 92, integrity: 96, status: 'Verified', time: '5 hours ago', metrics: 'Sprint roadmap, API metrics, PLG loops' },

    // Talent Operations & Recruitment
    { rank: 1, name: 'Jasmine Kaur', domain: 'Talent Operations & Recruitment', score: 94, integrity: 99, status: 'Verified', time: '15 mins ago', metrics: 'ATS auditing, compliance maps, SLAs' }
  ];

  // Dynamic filter rules
  const filteredCandidates = allCandidates
    .filter(c => selectedDomain === 'All Domains' || c.domain === selectedDomain)
    .filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="flex-1 py-8 px-8 overflow-y-auto vercel-grid ambient-indigo-glow">
      
      {/* Title Header */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/5">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Trophy className="w-6.5 h-6.5 text-indigo-400" /> Admin Command Dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-1">Review locked domain performance matrices, dynamic talent rank scores, and biometric sandbox violations.</p>
        </div>
      </div>

      {/* Recruiter Stats Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Active Candidates', value: filteredCandidates.length, desc: `Taking selected domain tests`, icon: Users, color: 'text-indigo-400' },
          { label: 'Biometric Verified', value: '99.6%', desc: 'ArcFace embedding compliance', icon: UserCheck, color: 'text-emerald-400' },
          { label: 'Flagged Sandboxes', value: '3', desc: 'Active monitoring alerts', icon: ShieldAlert, color: 'text-rose-400' },
          { label: 'System Accuracy', value: '99.98%', desc: 'EAR liveness validation', icon: Cpu, color: 'text-purple-400' }
        ].map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="glass-plate glow-card p-6 rounded-2xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider">{s.label}</span>
                <Icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <h3 className="text-2xl font-black text-white tracking-tight">{s.value}</h3>
              <p className="text-[10.5px] text-slate-500 mt-1 block">{s.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Interactive Chart + Warnings layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Left: Trend line chart */}
        <div className="glass-plate glow-card p-6 rounded-2xl lg:col-span-2">
          <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider text-slate-300">Daily Assessment Activity Trend</h3>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090e1a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }} 
                  labelStyle={{ color: '#fff', fontSize: '11px', fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey="sessions" name="Active Sessions" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="violations" name="Flagged Incidents" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Live Warnings Alert */}
        <div className="glass-plate glow-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider text-slate-300">Live Warnings Alert</h3>
            
            <div className="flex flex-col gap-3">
              {[
                { title: 'Focus Loss Exception', desc: 'Rohan Gupta switched browser tabs.', time: '2m ago', color: 'border-l-amber-500' },
                { title: 'Unauthorized Device', desc: 'Amit Roy phone visibility detected.', time: '5m ago', color: 'border-l-rose-500' },
                { title: 'Boundary Exit', desc: 'Neha Deshmukh closed fullscreen sandbox.', time: '12m ago', color: 'border-l-rose-500' }
              ].map((alert, idx) => (
                <div key={idx} className={`p-3.5 rounded-xl bg-slate-950/40 border border-white/5 border-l-4 ${alert.color} flex justify-between gap-4`}>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">{alert.title}</h4>
                    <p className="text-[9.5px] text-slate-400 mt-1 leading-normal">{alert.desc}</p>
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 shrink-0">{alert.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Dynamic Leaderboard & Domain Ranking Dashboard Section */}
      <div className="glass-plate glow-card p-6 rounded-2xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-white/5">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-400" /> Domain Competency Leaderboard
            </h3>
            <p className="text-[10.5px] text-slate-400 mt-1">Filtered real rankings across selected technical and business assessment domains.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Search Box */}
            <div className="relative flex-1 md:flex-initial">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search candidates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-lg bg-slate-900 border border-white/5 text-xs text-white focus:outline-none focus:border-indigo-500/50 w-full md:w-48 placeholder:text-slate-500"
              />
            </div>

            {/* Filter Domain */}
            <div className="relative">
              <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="pl-9 pr-8 py-2 rounded-lg bg-slate-900 border border-white/5 text-xs text-white focus:outline-none focus:border-indigo-500/50 appearance-none cursor-pointer"
              >
                {domainsList.map((dom, idx) => (
                  <option key={idx} value={dom}>{dom}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Leaderboard Ranking Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 text-slate-400 font-bold uppercase text-[9.5px] tracking-wider pb-3 block sm:table-row">
                <th className="pb-3 text-center w-12">Rank</th>
                <th className="pb-3">Candidate</th>
                <th className="pb-3">Locked Domain</th>
                <th className="pb-3">Domain Match Score</th>
                <th className="pb-3">Integrity Index</th>
                <th className="pb-3">Biometrics Verification</th>
                <th className="pb-3">Core Credentials</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {filteredCandidates.length > 0 ? (
                  filteredCandidates.map((candidate, idx) => {
                    const isTopRank = idx === 0;
                    const isSecondRank = idx === 1;
                    const isThirdRank = idx === 2;
                    
                    return (
                      <motion.tr 
                        key={candidate.name}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="border-b border-white/5 last:border-0 hover:bg-white/2.5 block sm:table-row pb-3 sm:pb-0"
                      >
                        <td className="py-4 text-center block sm:table-cell">
                          {isTopRank ? (
                            <span className="inline-flex w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 items-center justify-center font-bold text-xs">1</span>
                          ) : isSecondRank ? (
                            <span className="inline-flex w-6 h-6 rounded-full bg-slate-300/20 text-slate-200 items-center justify-center font-bold text-xs">2</span>
                          ) : isThirdRank ? (
                            <span className="inline-flex w-6 h-6 rounded-full bg-amber-700/20 text-amber-500 items-center justify-center font-bold text-xs">3</span>
                          ) : (
                            <span className="text-slate-500 font-mono">{idx + 1}</span>
                          )}
                        </td>
                        <td className="py-4 font-bold text-white flex items-center gap-2 block sm:table-cell">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded bg-indigo-500/10 text-indigo-400 flex items-center justify-center text-[10px] uppercase font-bold shrink-0">{candidate.name[0]}</span>
                            <div>
                              <span className="block font-bold text-white">{candidate.name}</span>
                              <span className="block text-[9px] text-slate-500 font-mono mt-0.5">{candidate.time}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 text-slate-300 font-semibold block sm:table-cell">{candidate.domain}</td>
                        
                        {/* Domain Match Score */}
                        <td className="py-4 block sm:table-cell">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-slate-950 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${candidate.score}%` }}></div>
                            </div>
                            <span className="font-mono font-bold text-white text-[10.5px]">{candidate.score}%</span>
                          </div>
                        </td>

                        {/* Integrity index */}
                        <td className="py-4 block sm:table-cell">
                          <span className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] ${
                            candidate.integrity >= 85 
                              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                              : candidate.integrity >= 60 
                                ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400' 
                                : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
                          }`}>
                            {candidate.integrity}% Compliance
                          </span>
                        </td>

                        {/* Status */}
                        <td className="py-4 block sm:table-cell">
                          <span className={`inline-flex items-center gap-1 text-[9.5px] font-bold ${
                            candidate.status === 'Verified' 
                              ? 'text-emerald-400' 
                              : candidate.status === 'Flagged' 
                                ? 'text-amber-400' 
                                : 'text-rose-400'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              candidate.status === 'Verified' 
                                ? 'bg-emerald-500 animate-pulse' 
                                : candidate.status === 'Flagged' 
                                  ? 'bg-amber-500' 
                                  : 'bg-rose-500'
                            }`}></span>
                            {candidate.status}
                          </span>
                        </td>

                        {/* Core credentials parsed skills */}
                        <td className="py-4 text-slate-400 text-[10.5px] block sm:table-cell italic">{candidate.metrics}</td>
                      </motion.tr>
                    );
                  })
                ) : (
                  <tr className="block sm:table-row">
                    <td colSpan="7" className="py-12 text-center text-slate-500 text-xs">
                      No candidates found attending {selectedDomain} assessment pool.
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating Live Activity Feed */}
      <div className="fixed bottom-6 right-6 z-50 w-80">
        <div className="glass-plate rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col">
          <div className="bg-slate-900/80 p-3 border-b border-white/5 flex items-center justify-between">
            <h4 className="text-[10px] uppercase font-black text-slate-300 tracking-wider flex items-center gap-2">
              <Bell className="w-3.5 h-3.5 text-indigo-400" /> Live Feed
            </h4>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="p-3 flex flex-col gap-2 max-h-48 overflow-y-auto bg-slate-950/60 scrollbar-hide">
            {[
              { text: "Harishlal M E started Interview", time: "Just now", type: "info" },
              { text: "Vikram Sen passed biometric scan", time: "2m ago", type: "success" },
              { text: "Amit Roy flagged for phone usage", time: "5m ago", type: "danger" }
            ].map((ev, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                className="flex items-start gap-2 text-xs"
              >
                <div className={`w-1.5 h-1.5 rounded-full mt-1 shrink-0 ${
                  ev.type === 'success' ? 'bg-emerald-500' : ev.type === 'danger' ? 'bg-rose-500' : 'bg-indigo-500'
                }`} />
                <div>
                  <p className="text-slate-300 leading-tight">{ev.text}</p>
                  <span className="text-[9px] text-slate-500 font-mono block mt-0.5">{ev.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
