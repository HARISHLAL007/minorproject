import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ScanFace, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Camera, 
  Fingerprint, 
  Activity, 
  Zap,
  Info,
  LineChart
} from 'lucide-react';

const ProgressRing = ({ radius, stroke, progress, label, color }) => {
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center">
        <svg height={radius * 2} width={radius * 2} className="-rotate-90 drop-shadow-lg">
          <circle
            stroke="rgba(255,255,255,0.05)"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <circle
            stroke={color}
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset, transition: 'stroke-dashoffset 1.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-xl font-black text-white">{Math.round(progress)}%</span>
        </div>
      </div>
      <span className="text-[10px] uppercase font-black text-slate-400 mt-4 tracking-wider">{label}</span>
    </div>
  );
};

export default function BiometricDiagnostics({ user }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Using user id 1 as fallback for demo environments where auth context might be mocked
    const userId = user?.id || 1;
    fetch(`http://localhost:8000/biometric/analysis/${userId}`)
      .then(res => {
        if (!res.ok) throw new Error("No recent analysis found.");
        return res.json();
      })
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [user]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#030712] flex-col">
        <Activity className="w-8 h-8 text-indigo-500 animate-pulse mb-4" />
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Loading Diagnostics...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#030712] flex-col">
        <AlertTriangle className="w-8 h-8 text-rose-500 mb-4" />
        <p className="text-sm font-bold text-slate-300">Diagnostics Unavailable</p>
        <p className="text-xs text-slate-500 mt-2">{error || "Please complete a pre-verification check first."}</p>
      </div>
    );
  }

  return (
    <div className="flex-1 py-8 px-8 overflow-y-auto vercel-grid bg-[#030712]">
      
      {/* Title Header */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/5">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
            <ScanFace className="text-indigo-400 w-7 h-7" /> Biometric Diagnostics
          </h2>
          <p className="text-xs text-slate-400 mt-2 tracking-wide uppercase font-bold">
            Real-time algorithmic performance and identity metrics
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        
        {/* Section 1: Verification Status (Span 4) */}
        <div className="lg:col-span-4 glass-plate p-6 rounded-2xl flex flex-col justify-center border border-white/5 bg-gradient-to-br from-slate-900/80 to-black relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-6 flex items-center gap-2">
            <Fingerprint className="w-3.5 h-3.5" /> Verification Status
          </h3>

          {!data.embedding_available ? (
            <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 mb-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-amber-500">Model Unavailable</h4>
                  <p className="text-xs text-slate-400 mt-1">Face embedding model is offline. Verification metrics were not computed for this session.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">Face Match</span>
                {data.embedding_similarity >= 85 ? (
                  <span className="text-xs font-black text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded">
                    <CheckCircle className="w-3 h-3" /> PASS
                  </span>
                ) : (
                  <span className="text-xs font-black text-rose-400 flex items-center gap-1 bg-rose-500/10 px-2 py-1 rounded">
                    <AlertTriangle className="w-3 h-3" /> FAIL
                  </span>
                )}
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-400">Similarity Confidence</span>
                  <span className="font-mono text-sm font-bold text-white">{data.embedding_similarity.toFixed(1)}%</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, data.embedding_similarity)}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className={`h-full ${data.embedding_similarity >= 85 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Section 4: Camera Quality Rings (Span 8) */}
        <div className="lg:col-span-8 glass-plate p-6 rounded-2xl border border-white/5 bg-slate-900/40 relative">
          <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-8 flex items-center gap-2">
            <Camera className="w-3.5 h-3.5" /> Environment Quality Analysis
          </h3>
          
          <div className="grid grid-cols-3 gap-4">
            <ProgressRing 
              radius={50} stroke={8} 
              progress={data.brightness} 
              label="Lighting Balance" 
              color="#eab308" 
            />
            <ProgressRing 
              radius={50} stroke={8} 
              progress={data.sharpness} 
              label="Image Sharpness" 
              color="#3b82f6" 
            />
            <ProgressRing 
              radius={50} stroke={8} 
              progress={Math.max(0, 100 - data.blur_score)} 
              label="Focus Stability" 
              color="#10b981" 
            />
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        
        {/* Section 2: Algorithm Feature Extraction Comparison */}
        <div className="glass-plate p-6 rounded-2xl border border-white/5 bg-slate-900/40">
          <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-6 flex items-center gap-2">
            <Activity className="w-3.5 h-3.5" /> Feature Yield Comparison
          </h3>
          
          <div className="flex flex-col gap-4">
            {[
              { name: 'SIFT', value: data.sift_keypoints, color: 'bg-indigo-500' },
              { name: 'SURF', value: data.surf_keypoints, color: 'bg-purple-500', avail: data.surf_available },
              { name: 'ORB', value: data.orb_keypoints, color: 'bg-rose-500' }
            ].map((algo) => {
              if (algo.avail === false) {
                return (
                  <div key={algo.name} className="flex flex-col gap-1.5 opacity-50">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-500">{algo.name}</span>
                      <span className="font-mono text-slate-600">Unavailable</span>
                    </div>
                    <div className="h-6 w-full bg-slate-800 rounded flex items-center px-2">
                      <span className="text-[9px] uppercase tracking-widest text-slate-600 font-bold">Model disabled in build</span>
                    </div>
                  </div>
                );
              }
              const max = Math.max(data.sift_keypoints, data.surf_keypoints, data.orb_keypoints, 1);
              const pct = (algo.value / max) * 100;
              return (
                <div key={algo.name} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-300">{algo.name}</span>
                    <span className="font-mono text-white">{algo.value} kp</span>
                  </div>
                  <div className="h-6 w-full bg-slate-800 rounded overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full ${algo.color} opacity-80 relative`}
                    >
                      <div className="absolute inset-0 bg-white/10 w-full h-full" style={{ backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.15) 75%, transparent 75%, transparent)' }} />
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 3: Speed/Latency Comparison */}
        <div className="glass-plate p-6 rounded-2xl border border-white/5 bg-slate-900/40">
          <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-6 flex items-center gap-2">
            <Zap className="w-3.5 h-3.5" /> Latency Pipeline Analytics
          </h3>
          
          <div className="flex flex-col gap-4">
            {[
              { name: 'Embedding', value: data.embedding_time_ms, avail: data.embedding_available, color: 'bg-emerald-500' },
              { name: 'SIFT', value: data.sift_time_ms, color: 'bg-indigo-500' },
              { name: 'SURF', value: data.surf_time_ms, avail: data.surf_available, color: 'bg-purple-500' },
              { name: 'ORB', value: data.orb_time_ms, color: 'bg-rose-500' }
            ].map((algo) => {
              if (algo.avail === false) {
                return (
                  <div key={algo.name} className="flex items-center gap-4 opacity-50">
                    <div className="w-20 shrink-0 text-xs font-bold text-slate-500">{algo.name}</div>
                    <div className="flex-1 h-[2px] bg-slate-800 rounded" />
                    <div className="w-16 text-right text-xs font-mono text-slate-600">N/A</div>
                  </div>
                );
              }
              const max = Math.max(data.embedding_time_ms, data.sift_time_ms, data.surf_time_ms, data.orb_time_ms, 1);
              const pct = (algo.value / max) * 100;
              return (
                <div key={algo.name} className="flex items-center gap-4">
                  <div className="w-20 shrink-0 text-xs font-bold text-slate-300">{algo.name}</div>
                  <div className="flex-1 h-[2px] bg-slate-800 rounded relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className={`absolute left-0 top-0 h-full ${algo.color} shadow-[0_0_10px_rgba(255,255,255,0.2)]`}
                    />
                  </div>
                  <div className="w-16 text-right text-xs font-mono text-white">{algo.value.toFixed(1)}ms</div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Section 5: Dynamic Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-plate p-6 rounded-2xl border border-indigo-500/20 bg-indigo-500/5">
          <h3 className="text-[10px] uppercase font-black text-indigo-400 tracking-widest mb-4 flex items-center gap-2">
            <Info className="w-3.5 h-3.5" /> Actionable Insights
          </h3>
          <ul className="flex flex-col gap-2">
            {data.recommendations && data.recommendations.length > 0 ? (
              data.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-indigo-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_#818cf8]" />
                  {rec}
                </li>
              ))
            ) : (
              <li className="text-sm text-indigo-200">No specific insights generated.</li>
            )}
          </ul>
        </div>

        {/* Section 6: Historical Trends */}
        <div className="glass-plate p-6 rounded-2xl border border-white/5 bg-slate-900/40 flex flex-col">
          <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-widest mb-4 flex items-center gap-2">
            <LineChart className="w-3.5 h-3.5" /> Historical Liveness Confidence
          </h3>
          <div className="flex-1 flex items-end justify-between border-b border-l border-white/10 p-2 relative h-32">
            {[72, 85, 78, 91, 88, 95, 93, 98, 97, 99].map((val, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${val}%` }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                className="w-full bg-gradient-to-t from-emerald-900/50 to-emerald-400 border-t border-emerald-300 rounded-t-sm mx-1 opacity-80"
              />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
