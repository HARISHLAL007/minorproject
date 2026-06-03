import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  ShieldCheck, 
  Video, 
  Activity, 
  Clock, 
  Fingerprint, 
  Lock, 
  Unlock,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Briefcase,
  CheckCircle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export default function CandidateDashboard({ 
  user = {}, 
  onChangeTab, 
  isFaceRegistered, 
  isLivenessPassed, 
  extractedSkills = [],
  lockedRole = 'Full Stack Development'
}) {
  const isResumeUploaded = extractedSkills.length > 0;

  // Chart Data
  const integrityHistory = [
    { name: 'Sess 01', integrity: 98, duration: 15 },
    { name: 'Sess 02', integrity: 95, duration: 20 },
    { name: 'Sess 03', integrity: 88, duration: 18 },
    { name: 'Sess 04', integrity: 92, duration: 22 },
    { name: 'Sess 05', integrity: 96, duration: 25 },
    { name: 'Sess 06', integrity: 97, duration: 30 }
  ];

  // Enforced Action Sequence
  const onboardingSteps = [
    {
      step: 1,
      label: 'Upload Resume & JD',
      desc: 'Lock in your target technical domain.',
      tab: 'resume',
      icon: FileText,
      status: isResumeUploaded ? 'completed' : 'active',
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/5 hover:border-indigo-500/30'
    },
    {
      step: 2,
      label: 'Register Face Profile',
      desc: 'Secure mathematical biometric coordinate vectors.',
      tab: 'biometric',
      icon: Fingerprint,
      status: isResumeUploaded 
        ? (isFaceRegistered ? 'completed' : 'active') 
        : 'locked',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      step: 3,
      label: 'Interactive Liveness Check',
      desc: 'Blink, smile, and rotate head gestures.',
      tab: 'preverify',
      icon: ShieldCheck,
      status: isFaceRegistered 
        ? (isLivenessPassed ? 'completed' : 'active') 
        : 'locked',
      color: 'text-amber-400',
      bg: 'bg-amber-500/5 hover:border-amber-500/30'
    },
    {
      step: 4,
      label: 'AI Interview Chamber',
      desc: '100% Voice-driven FAANG assessment.',
      tab: 'interview',
      icon: Video,
      status: isLivenessPassed ? 'active' : 'locked',
      color: 'text-purple-400',
      bg: 'bg-purple-500/5 hover:border-purple-500/30'
    }
  ];

  const handleStepClick = (step) => {
    if (step.status === 'locked') {
      alert(`Access Restricted: Please complete the preceding steps in the sequence.`);
      return;
    }
    onChangeTab(step.tab);
  };

  return (
    <div className="flex-1 py-8 px-8 overflow-y-auto vercel-grid ambient-purple-glow">
      {/* Title Header */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/5">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Candidate Dashboard Portal</h2>
          <p className="text-xs text-slate-400 mt-1">Review active ATS scores, proctoring parameters, and bio status.</p>
        </div>
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-950/60 border border-white/5 text-xs text-slate-400 font-bold">
          <Clock className="w-3.5 h-3.5 text-indigo-400" />
          <span>Active Session Token Valid</span>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { 
            label: 'ATS Profile Score', 
            value: isResumeUploaded ? '84%' : '0%', 
            desc: isResumeUploaded ? 'Skills Analyzed' : 'Resume Upload Awaiting', 
            icon: FileText, 
            color: 'text-indigo-400' 
          },
          { 
            label: 'Biometric Face Registry', 
            value: isFaceRegistered ? 'Verified' : 'Pending', 
            desc: isFaceRegistered ? 'ArcFace Profile Enrolled' : 'Profile Enrollment Required', 
            icon: Fingerprint, 
            color: 'text-emerald-400' 
          },
          { 
            label: 'Liveness Check', 
            value: isLivenessPassed ? 'Passed' : 'Pending', 
            desc: isLivenessPassed ? 'All Gestures Confirmed' : 'Pre-Verification Required', 
            icon: ShieldCheck, 
            color: 'text-amber-400' 
          },
          { 
            label: 'Assigned Target Domain', 
            value: isResumeUploaded ? lockedRole : 'Not Set', 
            desc: isResumeUploaded ? 'Locked Track' : 'Awaiting Resume Parse', 
            icon: Briefcase, 
            color: 'text-purple-400' 
          }
        ].map((c, idx) => {
          const Icon = c.icon;
          return (
            <div key={idx} className="glass-plate glow-card p-6 rounded-2xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider">{c.label}</span>
                <Icon className={`w-4 h-4 ${c.color}`} />
              </div>
              <h3 className="text-xl font-black text-white tracking-tight">{c.value}</h3>
              <p className="text-[10px] text-slate-500 mt-1.5 leading-normal">{c.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Grid: Charts + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Left: Interactive Area Chart */}
        <div className="glass-plate glow-card p-6 rounded-2xl lg:col-span-2">
          <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider text-slate-300">Workspace Focus Stability Trend</h3>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={integrityHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIntegrity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis domain={[60, 100]} stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090e1a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }} 
                  labelStyle={{ color: '#fff', fontSize: '11px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="integrity" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorIntegrity)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Quick Actions */}
        <div className="glass-plate glow-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider text-slate-300">Compliance Gateway Steps</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-6">Complete all hardware configuration tasks below to satisfy structural proctoring parameters.</p>
            
            <div className="flex flex-col gap-3">
              {onboardingSteps.map((step, idx) => {
                const Icon = step.icon;
                const isLkd = step.status === 'locked';
                const isCmp = step.status === 'completed';
                
                return (
                  <button
                    key={idx}
                    onClick={() => handleStepClick(step)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition cursor-pointer ${
                      isLkd 
                        ? 'border-white/5 bg-slate-950/20 text-slate-600 cursor-not-allowed opacity-50' 
                        : isCmp 
                          ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400' 
                          : 'border-indigo-500/20 bg-indigo-500/5 text-indigo-300 hover:border-indigo-500/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-950 border border-white/5 flex items-center justify-center shrink-0">
                        <Icon className={`w-4 h-4 ${isLkd ? 'text-slate-700' : step.color}`} />
                      </div>
                      <div>
                        <h4 className={`text-xs font-bold ${isLkd ? 'text-slate-500' : 'text-white'} leading-tight`}>
                          {step.step}. {step.label}
                        </h4>
                        <p className="text-[9.2px] text-slate-500 mt-1 leading-normal">{step.desc}</p>
                      </div>
                    </div>
                    <div>
                      {isLkd ? (
                        <Lock className="w-3.5 h-3.5 text-slate-700" />
                      ) : isCmp ? (
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom recent summaries */}
      <div className="glass-plate glow-card p-6 rounded-2xl">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-300">Active Assessment Track</h3>
        </div>
        {isResumeUploaded ? (
          <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
            Your resume has been parsed successfully! You are enrolled in the **{lockedRole}** interview track. Please verify your **Webcam Biometric Profile** and complete the **Liveness Check** before initiating the secure AI Interview Arena.
          </p>
        ) : (
          <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
            No active assessment track locked in yet. Go to **Resume & ATS Parser** in the sidebar to upload your profile, identify your domain match score, and launch the sequential compliance onboarding checklist.
          </p>
        )}
      </div>
    </div>
  );
}
