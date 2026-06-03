import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Cpu, 
  Users, 
  ArrowRight, 
  Terminal, 
  Video, 
  Fingerprint, 
  Activity, 
  Lock,
  Sparkles,
  TrendingUp,
  Brain,
  Layers,
  Globe,
  Radio,
  FileCheck,
  CheckCircle,
  Eye,
  Sliders,
  Laptop
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  ResponsiveContainer 
} from 'recharts';

export default function LandingPage({ onGetStarted, onTryDemo }) {
  // Active Tab Selector for live mockup dashboards
  const [activePreviewTab, setActivePreviewTab] = useState('interview');
  
  // Realtime floating risk index fluctuation simulation
  const [liveRiskScore, setLiveRiskScore] = useState(6);
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveRiskScore(prev => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        const next = prev + delta;
        return next < 3 ? 3 : next > 12 ? 9 : next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Realtime Live Transcript Simulator ticker
  const transcriptScript = [
    { speaker: 'Alex (AI Interviewer)', text: 'Can you describe how you secure user sessions?' },
    { speaker: 'Candidate', text: 'I use short-lived JWT signatures with secure HTTPOnly flags...' },
    { speaker: 'Alex (AI Interviewer)', text: 'What database trade-offs did you evaluate for this?' },
    { speaker: 'Candidate', text: 'We weighed ACID capabilities in Postgres against MongoDB clustering...' }
  ];
  const [transcriptIndex, setTranscriptIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setTranscriptIndex(prev => (prev + 1) % transcriptScript.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Biometric radar mock data
  const radarData = [
    { subject: 'Technical Depth', A: 90, fullMark: 100 },
    { subject: 'System Design', A: 85, fullMark: 100 },
    { subject: 'Fundamentals', A: 80, fullMark: 100 },
    { subject: 'Speech Fluency', A: 95, fullMark: 100 },
    { subject: 'Focus Stability', A: 98, fullMark: 100 }
  ];

  // Motion Style Presets
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-indigo-500 selection:text-white overflow-x-hidden font-sans">
      
      {/* 1. REALTIME TOP TEAP PANEL SYSTEM STATUS BAR */}
      <div className="sticky top-0 z-50 bg-[#060814]/90 backdrop-blur-md border-b border-white/5 py-2.5 px-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-400 font-mono tracking-wider gap-2">
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <span className="flex items-center gap-1.5 text-cyan-400 font-black">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"/>
            SYSTEM STATUS: ONLINE
          </span>
          <span className="text-slate-800">|</span>
          <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/>
            IDENTITY GATEWAYS: ACTIVE
          </span>
          <span className="text-slate-800">|</span>
          <span className="flex items-center gap-1.5 text-purple-400">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500"/>
            GEMINI ENGINE ACTIVE
          </span>
        </div>
        <div className="flex items-center gap-4 text-slate-500 font-semibold">
          <span>PROCTOR COMPLIANCE: <strong className="text-emerald-400 font-bold">99.87%</strong></span>
          <span className="text-slate-800">|</span>
          <span>SECURED CHANNELS: <strong className="text-white font-bold">142,850+</strong></span>
        </div>
      </div>

      {/* Background radial overlays */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/10 to-purple-600/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-indigo-500/5 via-cyan-500/5 to-transparent rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Navigation Header */}
      <header className="border-b border-white/5 bg-[#030712]/30 backdrop-blur-sm z-40 relative">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Fingerprint className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold tracking-tight text-white text-base">SECUREHIRE</span>
              <span className="text-[9px] font-black text-indigo-400 ml-1.5 px-1.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">AI</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={onTryDemo}
              className="text-xs font-bold text-slate-400 hover:text-white transition cursor-pointer"
            >
              Demo Sandbox
            </button>
            <button 
              onClick={onGetStarted}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-xs font-bold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition cursor-pointer"
            >
              Candidate Login
            </button>
          </div>
        </div>
      </header>

      {/* 2. SPLIT HERO SECTION WITH LAYERED PRODUCT MOCKUPS */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-24 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          
          {/* Left Column: Premium Layered Typography */}
          <motion.div variants={itemVariants} className="lg:col-span-6 text-left flex flex-col items-start">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/5 border border-indigo-500/20 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span className="text-[9px] uppercase font-black tracking-widest text-indigo-300">Enterprise AI Proctoring</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] text-white mb-6">
              AI Adaptive <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Interview Engine
              </span>
            </h1>

            <p className="text-sm text-slate-400 leading-relaxed max-w-xl mb-8">
              Verify candidate integrity using silent ArcFace biometric telemetry, pre-interview liveness checklists, and 100% voice-driven FAANG questions custom-parsed from resume competencies.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-xs shadow-xl shadow-indigo-600/30 hover:opacity-90 transition flex items-center justify-center gap-2 cursor-pointer group"
              >
                Launch Assessment Portal <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onTryDemo}
                className="px-8 py-4 bg-slate-950 border border-white/5 text-white rounded-xl font-bold text-xs hover:bg-slate-900 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-indigo-400" /> Quick Sandbox Demo
              </motion.button>
            </div>

            {/* Quick trust badges */}
            <div className="flex items-center gap-6 mt-12 pt-8 border-t border-white/5 w-full">
              <div>
                <span className="text-[10px] uppercase font-black text-slate-500 block">Biometric Speed</span>
                <span className="text-xs font-bold text-slate-300 mt-1 block">0.08ms Vector Parsing</span>
              </div>
              <div className="h-6 w-px bg-slate-800" />
              <div>
                <span className="text-[10px] uppercase font-black text-slate-500 block">LLM Processing</span>
                <span className="text-xs font-bold text-slate-300 mt-1 block">Gemini 1.5 Realtime</span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Layered AI Interview Room Live Dashboard Mockup */}
          <motion.div 
            variants={itemVariants} 
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            
            {/* Ambient behind-glow */}
            <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-3xl scale-75 animate-pulse" />

            {/* Main Arc-style frame card */}
            <div className="w-full glass-plate rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden bg-[#070b19]/90 p-5 z-25 max-w-[500px]">
              
              {/* Card top bar */}
              <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400 font-bold">Secure Interview Sandbox (Live)</span>
                </div>
                <span className="text-[8px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
                  PROCTOR ACTIVE
                </span>
              </div>

              {/* Split elements inside mockup */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Simulated Webcam with wireframe overlay */}
                <div className="rounded-xl border border-white/5 bg-[#03060e] relative aspect-video overflow-hidden flex flex-col items-center justify-center p-3">
                  
                  {/* Glowing calibration guides */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-indigo-500" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-indigo-500" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-indigo-500" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-indigo-500" />

                  {/* Facial landmark points */}
                  <svg className="w-16 h-16 text-indigo-400/80 animate-pulse" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="50" cy="35" r="2" fill="currentColor" />
                    <circle cx="35" cy="45" r="2" fill="currentColor" />
                    <circle cx="65" cy="45" r="2" fill="currentColor" />
                    <circle cx="50" cy="55" r="2" fill="currentColor" />
                    <path d="M30 65 Q50 80 70 65" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  
                  <span className="text-[7.5px] font-mono text-slate-400 mt-2">Liveness: 98.7% Verified</span>
                </div>

                {/* Simulated AI Interviewer Orb */}
                <div className="rounded-xl border border-white/5 bg-[#03060e] relative aspect-video overflow-hidden flex flex-col items-center justify-center p-3">
                  <motion.div
                    animate={{
                      scale: [1, 1.12, 1],
                      boxShadow: '0 0 20px 4px rgba(168, 85, 247, 0.45)'
                    }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-600 to-indigo-600 flex items-center justify-center"
                  >
                    <Brain className="w-5 h-5 text-white" />
                  </motion.div>
                  
                  {/* Waveform indicator */}
                  <div className="flex gap-1 items-center mt-2.5">
                    {[3, 6, 8, 4, 2].map((h, i) => (
                      <span key={i} className="w-0.5 h-2 bg-indigo-500 rounded-full animate-pulse" style={{ height: h * 1.5 }} />
                    ))}
                  </div>
                </div>

              </div>

              {/* Fluctuating Live Telemetry Risk Score & focus monitor */}
              <div className="grid grid-cols-3 gap-2 mt-3">
                <div className="p-2.5 rounded-lg border border-white/5 bg-[#03060e] text-center">
                  <span className="text-[7px] uppercase font-black text-slate-500 tracking-wider block">Integrity Risk</span>
                  <span className="font-mono text-xs font-black text-emerald-400 mt-0.5 block">{liveRiskScore}%</span>
                </div>
                <div className="p-2.5 rounded-lg border border-white/5 bg-[#03060e] text-center">
                  <span className="text-[7px] uppercase font-black text-slate-500 tracking-wider block">Sandbox Focus</span>
                  <span className="font-mono text-xs font-black text-emerald-400 mt-0.5 block">Locked</span>
                </div>
                <div className="p-2.5 rounded-lg border border-white/5 bg-[#03060e] text-center">
                  <span className="text-[7px] uppercase font-black text-slate-500 tracking-wider block">Detections</span>
                  <span className="font-mono text-[9px] font-bold text-slate-300 mt-0.5 block">0 Anomalies</span>
                </div>
              </div>

              {/* Simulated transcript scrolling logs */}
              <div className="mt-3 p-3 rounded-lg border border-white/5 bg-[#03060e]/80 text-left font-mono">
                <span className="text-[7.5px] font-black uppercase text-indigo-400 tracking-wider block">Vocal Transcript simulation</span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={transcriptIndex}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="mt-1.5 text-[9px] leading-relaxed"
                  >
                    <strong className="text-slate-200">{transcriptScript[transcriptIndex].speaker}:</strong>{' '}
                    <span className="text-slate-400 italic">"{transcriptScript[transcriptIndex].text}"</span>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

          </motion.div>

        </motion.div>
      </section>

      {/* 3. DYNAMIC SHARP FEATURE CARDS */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[9px] font-black uppercase text-indigo-400 tracking-widest px-2.5 py-1 rounded bg-indigo-500/10 border border-indigo-500/20">Telemetry Modules</span>
          <h2 className="text-3xl font-black text-white mt-3">Full-Suite Safeguards</h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {[
            {
              title: 'Biometric Face Registry',
              badge: 'GDPR PRIVACY COMPLIANT',
              stats: 'ArcFace Dimensions',
              val: '512-Vector Code',
              desc: 'Transforms coordinates into static hashes immediately. Raw video frames are scrubbed instantly.',
              color: 'text-indigo-400',
              glow: 'hover:border-indigo-500/40 hover:shadow-indigo-500/5',
              icon: Fingerprint
            },
            {
              title: 'Real-Time Liveness Engine',
              badge: 'COGNITIVE CHALLENGES',
              stats: 'Gesture Check Rate',
              val: '99.94% Accuracy',
              desc: 'MediaPipe pipelines register eye blinks, smiles, and slow yaw head turns before exam lobbies release.',
              color: 'text-emerald-400',
              glow: 'hover:border-emerald-500/40 hover:shadow-emerald-500/5',
              icon: ShieldCheck
            },
            {
              title: 'Secure Sandbox Proctoring',
              badge: 'FOCUS EXITS DETECTION',
              stats: 'Network Check Latency',
              val: '0.08ms Processing',
              desc: 'Enforces complete focus locks. Tab blur events, visibility changes, and fullscreen closures trigger risk updates.',
              color: 'text-amber-400',
              glow: 'hover:border-amber-500/40 hover:shadow-amber-500/5',
              icon: Activity
            },
            {
              title: 'Gemini AI Interviewer',
              badge: 'ADAPTIVE DIALOGUES',
              stats: 'Cognitive Depth',
              val: '100% Adaptive',
              desc: 'Analyzes resume skillsets and dynamically generates technical follow-up questions in real-time.',
              color: 'text-purple-400',
              glow: 'hover:border-purple-500/40 hover:shadow-purple-500/5',
              icon: Cpu
            }
          ].map((f, idx) => {
            const Icon = f.icon;
            return (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                whileHover={{ 
                  y: -6, 
                  borderColor: 'rgba(99,102,241,0.25)',
                  boxShadow: '0 10px 30px -10px rgba(99,102,241,0.1)'
                }}
                className={`glass-plate p-6 rounded-2xl border border-white/5 bg-[#060814]/40 text-left flex flex-col justify-between cursor-pointer transition-all duration-300`}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[7.5px] font-mono font-black text-slate-500 tracking-wider block">{f.badge}</span>
                    <Icon className={`w-4 h-4 ${f.color} animate-pulse`} />
                  </div>

                  <h3 className="text-sm font-bold text-white">{f.title}</h3>
                  <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">{f.desc}</p>
                </div>

                {/* Hover stat indicators */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[8px] uppercase font-black text-slate-500 tracking-wider">{f.stats}</span>
                  <span className={`text-[10px] font-mono font-black ${f.color}`}>{f.val}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 4. DYNAMIC INTERACTIVE AUDITS PREVIEW TABS */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[9px] font-black uppercase text-indigo-400 tracking-widest px-2.5 py-1 rounded bg-indigo-500/10 border border-indigo-500/20">Product Previews</span>
          <h2 className="text-3xl font-black text-white mt-3">Interactive Audits Experience</h2>
          <p className="text-xs text-slate-400 mt-2 max-w-xl mx-auto">Explore high-fidelity visual representations of our core user workspaces.</p>
        </motion.div>

        {/* Tab triggers */}
        <div className="flex justify-center gap-3 mb-10">
          {[
            { id: 'interview', label: '1. AI Interview Room', icon: Video },
            { id: 'verification', label: '2. Face Liveness Verification', icon: Fingerprint },
            { id: 'analytics', label: '3. Analytics Radar Engine', icon: Sliders }
          ].map(tab => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActivePreviewTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl border text-[10px] font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer transition ${
                activePreviewTab === tab.id
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                  : 'bg-slate-950 border-white/5 text-slate-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Dynamic preview content box */}
        <div className="glass-plate rounded-2xl border border-white/5 bg-[#060814]/40 p-6 max-w-4xl mx-auto min-h-[350px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            
            {activePreviewTab === 'interview' && (
              <motion.div
                key="interview"
                initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
                className="w-full grid grid-cols-1 md:grid-cols-5 gap-6"
              >
                <div className="md:col-span-3 flex flex-col justify-between p-4 rounded-xl border border-white/5 bg-slate-950/80 min-h-[260px]">
                  <div className="flex justify-between items-center pb-3 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                      <span className="text-[9px] font-mono text-slate-300">Vocal Room Track: Backend Engineer</span>
                    </div>
                    <span className="text-[8px] font-mono text-slate-500">STAGE 4 OF 9</span>
                  </div>
                  
                  <div className="my-4 text-center px-4">
                    <span className="text-[8px] uppercase font-black text-slate-500 block">AI INTERVIEWER ALEX</span>
                    <p className="text-xs text-white leading-relaxed font-bold mt-1.5 italic">
                      "Explain asynchronous socket channels inside connection pools. What specific design bottlenecks does this resolve?"
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-black/40 border border-white/5 font-mono text-[9px]">
                    <span className="text-indigo-400 font-bold block uppercase text-[7.5px] tracking-wider mb-1">Live transcribed candidate mic feed:</span>
                    <span className="text-slate-400 italic">"I utilize non-blocking socket loops integrated with event registers to avoid thread lock blockages..."</span>
                  </div>
                </div>

                <div className="md:col-span-2 flex flex-col justify-between gap-4">
                  <div className="p-4 rounded-xl border border-white/5 bg-slate-950/80 text-center">
                    <span className="text-[8px] uppercase font-black text-slate-500 tracking-wider block">Integrity Risk</span>
                    <span className="text-2xl font-black text-emerald-400 mt-1 block">6% Optimal</span>
                  </div>
                  <div className="p-4 rounded-xl border border-white/5 bg-slate-950/80">
                    <span className="text-[8px] uppercase font-black text-slate-500 tracking-wider mb-2.5 block">Sandboxed proctor exceptions:</span>
                    <div className="flex flex-col gap-1.5 font-mono text-[8px]">
                      <span className="text-emerald-400">✓ Fullscreen Sandbox Checked</span>
                      <span className="text-emerald-400">✓ Eye Focus Vectors Calibrated</span>
                      <span className="text-emerald-400">✓ Workspace Objects Cleared</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activePreviewTab === 'verification' && (
              <motion.div
                key="verification"
                initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
                className="w-full grid grid-cols-1 md:grid-cols-5 gap-6"
              >
                <div className="md:col-span-3 aspect-video rounded-xl border border-white/5 bg-[#03060e] relative overflow-hidden flex items-center justify-center">
                  
                  {/* Mesh matrix animator */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
                  <div className="absolute w-36 h-36 rounded-full border border-indigo-500/20 animate-spin" style={{ animationDuration: '10s' }} />

                  {/* Wireframe coordinates */}
                  <svg className="w-24 h-24 text-emerald-400" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="50" y1="15" x2="50" y2="85" stroke="rgba(99,102,241,0.2)" />
                    <line x1="15" y1="50" x2="85" y2="50" stroke="rgba(99,102,241,0.2)" />
                    <circle cx="50" cy="40" r="3.5" fill="currentColor" />
                    <circle cx="32" cy="48" r="3.5" fill="currentColor" />
                    <circle cx="68" cy="48" r="3.5" fill="currentColor" />
                    <circle cx="50" cy="62" r="3" fill="currentColor" />
                  </svg>
                  
                  <span className="absolute bottom-3 left-3 text-[8.5px] font-mono text-slate-400">ArcFace Liveness Audit Scanner</span>
                </div>

                <div className="md:col-span-2 flex flex-col justify-center gap-4 text-left">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider text-slate-300">Biometric Profile Enrollment</h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed">Runs simple liveness checks (smiling, blinking) to ensure biometric coordinate meshes verify matches in real-time.</p>
                  
                  <div className="p-3.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5">
                    <span className="text-[8px] uppercase font-black text-emerald-400 block tracking-wider">Verification Match</span>
                    <span className="text-base font-mono font-black text-white mt-0.5 block">98.7% Certified Match</span>
                  </div>
                </div>
              </motion.div>
            )}

            {activePreviewTab === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
                className="w-full grid grid-cols-1 md:grid-cols-5 gap-6 items-center"
              >
                <div className="md:col-span-3 h-56 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" radius="70%" data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.05)" />
                      <PolarAngleAxis dataKey="subject" stroke="#6b7280" fontSize={8} />
                      <Radar name="Candidate Stats" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                <div className="md:col-span-2 flex flex-col justify-center gap-4 text-left">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider text-slate-300">Telemetry Analytics Report</h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed">Recruiters inspect structured radar graphs detailing technical competency depth, focus metrics, and speech speed counters.</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="p-2 border border-white/5 rounded-lg bg-slate-950">
                      <span className="text-[7.5px] uppercase font-black text-slate-500 block">Fluency WPM</span>
                      <span className="text-xs font-bold text-white mt-0.5 block">135 WPM</span>
                    </div>
                    <div className="p-2 border border-white/5 rounded-lg bg-slate-950">
                      <span className="text-[7.5px] uppercase font-black text-slate-500 block">ATS Score</span>
                      <span className="text-xs font-bold text-white mt-0.5 block">84%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </section>

      {/* 5. INTERACTIVE TIMELINE WORKFLOW PIPELINE DIAGRAM */}
      <section className="max-w-6xl mx-auto px-6 py-24 border-t border-white/5 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[9px] font-black uppercase text-indigo-400 tracking-widest px-2.5 py-1 rounded bg-indigo-500/10 border border-indigo-500/20">Verification loop</span>
          <h2 className="text-3xl font-black text-white mt-3">Interactive Candidate Assessment Flow</h2>
          <p className="text-xs text-slate-400 mt-2 max-w-md mx-auto">Track the sequential candidate evaluation pipelines step-by-step.</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-6 gap-6 relative"
        >
          
          {/* Glowing connecting line background for wide screens */}
          <div className="hidden md:block absolute top-12 left-12 right-12 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500/30 z-0 pointer-events-none" />

          {[
            { step: 1, label: 'Resume Upload', desc: 'Candidate inputs PDF profile.', icon: FileCheck, color: 'border-indigo-500 text-indigo-400 bg-indigo-500/5' },
            { step: 2, label: 'ATS Analysis', desc: 'TF-IDF extracts competency.', icon: Sliders, color: 'border-indigo-500 text-indigo-400 bg-indigo-500/5' },
            { step: 3, label: 'Face Registry', desc: 'Enrolls identity embedding.', icon: Fingerprint, color: 'border-purple-500 text-purple-400 bg-purple-500/5' },
            { step: 4, label: 'Liveness Check', desc: 'Deformation sequence audit.', icon: ShieldCheck, color: 'border-purple-500 text-purple-400 bg-purple-500/5' },
            { step: 5, label: 'AI Interview', desc: 'Fully adaptive voice rooms.', icon: Video, color: 'border-cyan-500 text-cyan-400 bg-cyan-500/5' },
            { step: 6, label: 'Analytics Report', desc: 'Telemetry dashboard audits.', icon: Activity, color: 'border-cyan-500 text-cyan-400 bg-cyan-500/5' }
          ].map((node, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              whileHover={{ 
                y: -6, 
                scale: 1.02,
                borderColor: 'rgba(99,102,241,0.2)'
              }}
              className="glass-plate p-5 rounded-2xl border border-white/5 bg-[#060814]/60 text-center flex flex-col items-center justify-between min-h-[160px] relative z-10 transition-all duration-300 cursor-pointer"
            >
              <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 mb-3 ${node.color} shadow-lg shadow-black`}>
                <node.icon className="w-4 h-4" />
              </div>

              <div>
                <h4 className="text-[11px] font-extrabold text-white">{node.step}. {node.label}</h4>
                <p className="text-[9px] text-slate-500 mt-1 leading-normal">{node.desc}</p>
              </div>

              {/* Glowing indicator dot */}
              <div className="w-1.5 h-1.5 rounded-full bg-current absolute top-3 right-3 animate-pulse" style={{ color: node.color.split(' ')[1] }} />
            </motion.div>
          ))}

        </motion.div>
      </section>

      {/* 6. CINEMATIC FINAL CTA SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-24 border-t border-white/5 relative z-10 text-center">
        
        {/* Glowing floating orb in background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-indigo-500/10 to-purple-600/10 rounded-full blur-3xl pointer-events-none z-0" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-plate rounded-3xl border border-white/10 bg-[#060814]/50 py-16 px-8 relative overflow-hidden max-w-4xl mx-auto z-10"
        >
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/5 border border-indigo-500/20 mb-6">
            <Radio className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span className="text-[9px] uppercase font-black tracking-widest text-indigo-300">Vercel Build Environment Ready</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            Build the Future of <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Secure AI Interviews
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
            Implement enterprise-grade biometric verification pipelines and adaptive conversational technical assessment rooms. Register today and deploy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-xs shadow-xl shadow-indigo-600/30 hover:opacity-90 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              Launch Platform Portal
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onTryDemo}
              className="w-full sm:w-auto px-8 py-4 bg-slate-950 border border-white/5 text-slate-300 rounded-xl font-bold text-xs hover:bg-slate-900 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              Explore Sandbox Arena
            </motion.button>
          </div>

        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-[#02050f]/80 relative z-10 text-center">
        <p className="text-[10px] text-slate-500 font-mono tracking-wider">
          © {new Date().getFullYear()} SECUREHIRE AI ASSESSMENT PLATFORMS. SECURED INTEGRITY SYSTEM.
        </p>
      </footer>
      
    </div>
  );
}
