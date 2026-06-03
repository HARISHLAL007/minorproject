import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, CheckCircle, AlertTriangle, Info } from 'lucide-react';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback(({ title, message, type = 'info', duration = 5000 }) => {
    const id = Date.now().toString();
    setNotifications((prev) => [...prev, { id, title, message, type }]);
    
    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ addNotification, removeNotification }}>
      {children}
      <div className="fixed top-20 right-6 z-[100] flex flex-col gap-3 pointer-events-none w-80">
        <AnimatePresence>
          {notifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="glass-plate p-4 pointer-events-auto flex items-start gap-3 shadow-xl shadow-black/50"
            >
              <div className="mt-0.5 shrink-0">
                {notif.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                {notif.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                {notif.type === 'error' && <X className="w-4 h-4 text-rose-400" />}
                {notif.type === 'info' && <Info className="w-4 h-4 text-indigo-400" />}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[11px] font-bold text-white uppercase tracking-wider">{notif.title}</h4>
                {notif.message && <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{notif.message}</p>}
              </div>
              <button 
                onClick={() => removeNotification(notif.id)}
                className="shrink-0 text-slate-500 hover:text-white transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  );
}

export const useNotification = () => useContext(NotificationContext);
