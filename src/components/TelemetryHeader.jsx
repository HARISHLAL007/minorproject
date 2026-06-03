import React, { useState, useEffect } from 'react';
import { Camera, Mic, Activity, ShieldCheck, Zap, Server, Cpu } from 'lucide-react';
import { useCamera } from '../contexts/CameraContext';

export default function TelemetryHeader({ user }) {
  const { permissionGranted } = useCamera();
  const [latency, setLatency] = useState(42);
  const [cpuUsage, setCpuUsage] = useState(12);
  const [sessionTime, setSessionTime] = useState(0);

  // Simulate slight fluctuation in latency and CPU for realism
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => prev + (Math.random() > 0.5 ? 2 : -2));
      setCpuUsage(prev => {
        const next = prev + (Math.random() > 0.5 ? 1.5 : -1.5);
        return Math.max(5, Math.min(30, next));
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Session timer
  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const StatusChip = ({ icon: Icon, label, status, value }) => (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/5 bg-slate-900/50">
      <div className="flex items-center gap-1.5">
        {status === 'online' ? (
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
        ) : status === 'offline' ? (
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
        ) : (
          <Icon className="w-3 h-3 text-indigo-400" />
        )}
        <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">{label}</span>
      </div>
      {value && <span className="text-[10px] font-mono font-black text-white">{value}</span>}
    </div>
  );

  return (
    <div className="h-12 shrink-0 border-b border-white/5 bg-[#030610] flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-4">
        <StatusChip label="Camera" status={permissionGranted ? 'online' : 'offline'} />
        <StatusChip label="Microphone" status={permissionGranted ? 'online' : 'offline'} />
        <StatusChip label="Face Tracking" status="online" />
        <StatusChip label="Gemini Engine" status="online" />
      </div>
      <div className="flex items-center gap-4">
        <StatusChip icon={Zap} label="Latency" value={`${latency}ms`} />
        <StatusChip icon={Cpu} label="CPU" value={`${cpuUsage.toFixed(1)}%`} />
        <StatusChip icon={Activity} label="Session" value={formatTime(sessionTime)} />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-indigo-500/20 bg-indigo-500/10">
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-[9px] uppercase font-bold text-indigo-300 tracking-wider">Secured</span>
        </div>
      </div>
    </div>
  );
}
