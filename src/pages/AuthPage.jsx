import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Fingerprint, Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AuthPage({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('candidate'); // candidate, admin
  const [email, setEmail] = useState('candidate@securehire.ai');
  const [password, setPassword] = useState('••••••••');
  const [fullName, setFullName] = useState('Harishlal M E');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Pre-set standard credentials based on roles for ease of showcase
    setTimeout(() => {
      setIsLoading(false);
      const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockToken';
      onLoginSuccess({
        email,
        name: isLogin ? (role === 'admin' ? 'System Administrator' : 'Harishlal M E') : fullName,
        role,
        token: mockToken
      });
    }, 1200);
  };

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'candidate') {
      setEmail('candidate@securehire.ai');
      setFullName('Harishlal M E');
    } else {
      setEmail('admin@securehire.ai');
      setFullName('System Administrator');
    }
  };

  return (
    <div className="relative min-h-screen vercel-grid ambient-purple-glow flex flex-col justify-center items-center px-6">
      
      {/* Background radial overlay */}
      <div className="absolute top-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 items-center justify-center shadow-lg shadow-indigo-500/25 mb-4">
            <Fingerprint className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Access SecureHire Portal</h2>
          <p className="text-xs text-slate-400 mt-1">High-integrity biometric remote evaluation framework.</p>
        </div>

        {/* Auth form box */}
        <div className="glass-plate glow-card p-8 rounded-3xl relative overflow-hidden border border-white/5">
          {/* Top role tabs selector */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-950/60 border border-white/5 rounded-xl mb-6">
            {['candidate', 'admin'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleChange(r)}
                className={`py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition cursor-pointer ${
                  role === r 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  key="name-field"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-1.5"
                >
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-slate-950/50 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50"
                      placeholder="e.g. Harishlal M E"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950/50 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50"
                  placeholder="name@securehire.ai"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950/50 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 hover:opacity-90 transition flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50 disabled:pointer-events-none"
            >
              {isLoading ? (
                <>Authenticating Session...</>
              ) : (
                <>
                  {isLogin ? 'Sign In Credentials' : 'Create Secure Profile'}{' '}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Toggle form footer */}
          <div className="border-t border-white/5 mt-6 pt-5 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-[11px] text-slate-400 hover:text-white transition cursor-pointer"
            >
              {isLogin ? "Don't have a secure identity profile? Sign Up" : 'Already enrolled? Access Lobby Sign In'}
            </button>
          </div>
        </div>

        {/* Demo hints */}
        <div className="mt-6 glass-plate rounded-xl p-4 border border-white/5 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0" />
          <p className="text-[10px] text-slate-500 leading-normal">
            <strong>Demonstration tip:</strong> Toggle between tabs. Selecting roles automatically loads pre-filled demo accounts to test specific Candidate or Admin dashboard views instantly.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
