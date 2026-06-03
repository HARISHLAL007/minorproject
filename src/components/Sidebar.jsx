import React from 'react';
import { 
  Fingerprint, 
  LayoutDashboard, 
  FileText, 
  UserCheck, 
  Camera, 
  Video, 
  Activity, 
  LineChart, 
  ShieldAlert, 
  LogOut,
  ChevronRight,
  ScanFace,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

export default function Sidebar({ user = {}, activeTab, onChangeTab, onLogout, onToggleRole }) {
  // Candidate menu grouped by categories
  const candidateMenu = [
    {
      category: 'ASSESSMENT',
      items: [
        { id: 'dashboard', label: 'Dashboard Portal', icon: LayoutDashboard },
        { id: 'resume', label: 'Resume & ATS Parser', icon: FileText }
      ]
    },
    {
      category: 'VERIFICATION',
      items: [
        { id: 'biometric', label: 'Face Registration', icon: Camera },
        { id: 'preverify', label: 'Pre-Verification Check', icon: UserCheck }
      ]
    },
    {
      category: 'INTERVIEW',
      items: [
        { id: 'interview', label: 'AI Interview Arena', icon: Video }
      ]
    },
    {
      category: 'ANALYTICS',
      items: [
        { id: 'diagnostics', label: 'Biometric Diagnostics', icon: ScanFace },
        { id: 'integrity', label: 'Integrity Logs', icon: Activity },
        { id: 'analytics', label: 'Performance Audit', icon: LineChart }
      ]
    }
  ];

  // Admin menu grouped by categories
  const adminMenu = [
    {
      category: 'RECRUITER CONTROL',
      items: [
        { id: 'admin', label: 'Admin Panel Overview', icon: ShieldAlert },
        { id: 'dashboard', label: 'General Metrics', icon: LayoutDashboard }
      ]
    },
    {
      category: 'SYSTEM LOGS',
      items: [
        { id: 'integrity', label: 'Candidate Alerts Feed', icon: Activity },
        { id: 'analytics', label: 'Aggregated Analytics', icon: LineChart }
      ]
    }
  ];

  const menuGroups = user.role === 'candidate' ? candidateMenu : adminMenu;

  return (
    <aside className="w-64 bg-slate-950 border-r border-white/5 flex flex-col justify-between shrink-0 relative z-20">
      
      {/* Brand logo header */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 shrink-0">
            <Fingerprint className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="font-extrabold text-sm tracking-tight text-white">SECUREHIRE</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[7.5px] font-black uppercase text-indigo-400 px-1 py-0.2 bg-indigo-500/15 rounded border border-indigo-500/20">
                PROCTOR
              </span>
              <span className="text-[7.5px] font-black uppercase text-slate-400">
                v1.2.0
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <div className="flex-1 py-6 px-4 overflow-y-auto">
        <nav className="flex flex-col gap-6">
          {menuGroups.map((group, groupIdx) => (
            <div key={groupIdx}>
              <h3 className="px-3 text-[9px] font-black uppercase text-slate-500 tracking-widest mb-2">
                {group.category}
              </h3>
              <div className="flex flex-col gap-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => onChangeTab(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition cursor-pointer group ${
                        isActive 
                          ? 'bg-indigo-600/10 border border-indigo-500/35 text-indigo-200' 
                          : 'border border-transparent text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 transition ${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                        <span className="text-xs font-bold">{item.label}</span>
                      </div>
                      {isActive && <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* User Session profile panel */}
      <div className="p-4 border-t border-white/5 bg-slate-950/60">
        <div className="glass-plate rounded-xl p-3 border border-white/5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-400 uppercase">
              {user.name ? user.name[0] : 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{user.name || 'Anonymous User'}</p>
              <p className="text-[9px] uppercase font-bold text-slate-500 mt-0.5 tracking-wider">{user.role || 'candidate'}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onToggleRole}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-white/5 text-[10px] font-black uppercase text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/30 transition cursor-pointer"
            >
              {user.role === 'candidate' ? <ToggleLeft className="w-3.5 h-3.5" /> : <ToggleRight className="w-3.5 h-3.5" />}
              Mode
            </button>
            <button
              onClick={onLogout}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-white/5 text-[10px] font-black uppercase text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 hover:border-rose-500/20 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
