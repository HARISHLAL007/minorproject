import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutDashboard, Video, Camera, FileText, Activity } from 'lucide-react';

export default function CommandPalette({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const items = [
    { id: 'dashboard', label: 'Dashboard Portal', icon: LayoutDashboard },
    { id: 'resume', label: 'Resume ATS Parser', icon: FileText },
    { id: 'biometric', label: 'Face Registration', icon: Camera },
    { id: 'interview', label: 'AI Interview Arena', icon: Video },
    { id: 'diagnostics', label: 'Biometric Diagnostics', icon: Activity },
  ];

  const filteredItems = items.filter(item => item.label.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (id) => {
    onNavigate(id);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[15vh]">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-xl glass-plate overflow-hidden shadow-2xl shadow-black/80 flex flex-col"
          >
            <div className="flex items-center gap-3 px-4 py-4 border-b border-white/5">
              <Search className="w-5 h-5 text-indigo-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands, pages, or tools..."
                className="flex-1 bg-transparent border-none outline-none text-white font-sans text-sm placeholder:text-slate-500"
                onKeyDown={(e) => {
                  if (e.key === 'Escape') onClose();
                  if (e.key === 'Enter' && filteredItems.length > 0) {
                    handleSelect(filteredItems[0].id);
                  }
                }}
              />
              <div className="text-[10px] font-mono font-bold text-slate-500 px-1.5 py-0.5 rounded bg-slate-900 border border-white/5">ESC</div>
            </div>

            <div className="max-h-[300px] overflow-y-auto p-2">
              {filteredItems.length > 0 ? (
                filteredItems.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm text-slate-300 hover:bg-indigo-500/10 hover:text-white transition group cursor-pointer"
                  >
                    <item.icon className="w-4 h-4 text-slate-500 group-hover:text-indigo-400" />
                    {item.label}
                  </button>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-slate-500">No results found for "{query}"</div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
