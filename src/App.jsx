import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Sidebar from './components/Sidebar';
import CandidateDashboard from './pages/CandidateDashboard';
import ResumeAtsLab from './pages/ResumeAtsLab';
import BiometricEnroll from './pages/BiometricEnroll';
import PreVerifyChamber from './pages/PreVerifyChamber';
import InterviewRoom from './pages/InterviewRoom';
import IntegrityFeed from './pages/IntegrityFeed';
import AnalyticsCenter from './pages/AnalyticsCenter';
import AdminControl from './pages/AdminControl';
import BiometricDiagnostics from './pages/BiometricDiagnostics';
import CommandPalette from './components/CommandPalette';
import TelemetryHeader from './components/TelemetryHeader';
import NodeBackground from './components/NodeBackground';

export default function App() {
  // Load persisted state or use defaults
  const loadState = (key, defaultVal) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultVal;
    } catch {
      return defaultVal;
    }
  };

  const [view, setView] = useState(() => loadState('app_view', 'landing'));
  const [user, setUser] = useState(() => loadState('app_user', null));
  const [activeTab, setActiveTab] = useState(() => loadState('app_activeTab', 'dashboard'));
  const [extractedSkills, setExtractedSkills] = useState(() => loadState('app_skills', []));
  const [lockedRole, setLockedRole] = useState(() => loadState('app_role', 'Full Stack Development'));
  const [isFaceRegistered, setIsFaceRegistered] = useState(() => loadState('app_faceReg', false));
  const [isLivenessPassed, setIsLivenessPassed] = useState(() => loadState('app_liveness', false));
  const [completedReport, setCompletedReport] = useState(() => loadState('app_report', {
    userName: 'Harishlal M E',
    events: [],
    summary: {
      riskScore: 0,
      fillerCount: 0,
      pauseTime: 0,
      speechSpeed: 140
    }
  }));

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Keyboard Shortcuts (G+..., Ctrl+K)
  useEffect(() => {
    let lastKey = '';
    let keyTimeout = null;

    const handleKeyDown = (e) => {
      // Ignore if typing in input/textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      // Ctrl+K
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      // Github style G + key
      if (lastKey === 'g') {
        if (e.key === 'd') { setActiveTab('dashboard'); lastKey = ''; }
        else if (e.key === 'i') { setActiveTab('interview'); lastKey = ''; }
        else if (e.key === 'b') { setActiveTab('biometric'); lastKey = ''; }
        else if (e.key === 'r') { setActiveTab('resume'); lastKey = ''; }
        else { lastKey = ''; }
      } else if (e.key === 'g' && !e.ctrlKey && !e.metaKey) {
        lastKey = 'g';
        clearTimeout(keyTimeout);
        keyTimeout = setTimeout(() => { lastKey = ''; }, 1000); // Reset after 1s
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(keyTimeout);
    };
  }, []);

  // Persist state changes
  useEffect(() => {
    localStorage.setItem('app_view', JSON.stringify(view));
    localStorage.setItem('app_user', JSON.stringify(user));
    localStorage.setItem('app_activeTab', JSON.stringify(activeTab));
    localStorage.setItem('app_skills', JSON.stringify(extractedSkills));
    localStorage.setItem('app_role', JSON.stringify(lockedRole));
    localStorage.setItem('app_faceReg', JSON.stringify(isFaceRegistered));
    localStorage.setItem('app_liveness', JSON.stringify(isLivenessPassed));
    localStorage.setItem('app_report', JSON.stringify(completedReport));
  }, [view, user, activeTab, extractedSkills, lockedRole, isFaceRegistered, isLivenessPassed, completedReport]);

  const handleLoginSuccess = (sessionUser) => {
    setUser(sessionUser);
    setView('portal');
    // Candidates enter Dashboard, Recruiters/Admins enter Admin Console
    if (sessionUser.role === 'candidate') {
      setActiveTab('dashboard');
    } else {
      setActiveTab('admin');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
    localStorage.clear();
  };

  const handleToggleRole = () => {
    setUser(prev => {
      if (!prev) return prev;
      const newRole = prev.role === 'candidate' ? 'recruiter' : 'candidate';
      setActiveTab(newRole === 'candidate' ? 'dashboard' : 'admin');
      return { ...prev, role: newRole };
    });
  };

  const handleSkillsExtracted = (skills, role) => {
    setExtractedSkills(skills);
    if (role) {
      setLockedRole(role);
    }
    setActiveTab('dashboard'); // Redirect to dashboard to see updated ATS card!
  };

  const handleEnrollSuccess = () => {
    setIsFaceRegistered(true);
    setActiveTab('preverify'); // Auto guide candidate to Pre-Verification next!
  };

  const handleVerificationSuccess = () => {
    setIsLivenessPassed(true);
    setActiveTab('interview'); // Auto guide candidate to dynamic Interview Room!
  };

  const handleInterviewFinish = (report) => {
    setCompletedReport(report);
    setActiveTab('analytics'); // Auto guide candidate to audit charts after interview!
  };

  // Switch right panel views in secure portal
  const renderPortalView = () => {
    let component;
    switch (activeTab) {
      case 'dashboard':
        component = (
          <CandidateDashboard 
            user={user} 
            onChangeTab={setActiveTab} 
            isFaceRegistered={isFaceRegistered}
            isLivenessPassed={isLivenessPassed}
            extractedSkills={extractedSkills}
            lockedRole={lockedRole}
          />
        );
        break;
      case 'resume':
        component = <ResumeAtsLab onSkillsExtracted={handleSkillsExtracted} />;
        break;
      case 'biometric':
        component = <BiometricEnroll onEnrollSuccess={handleEnrollSuccess} />;
        break;
      case 'preverify':
        component = <PreVerifyChamber onVerificationSuccess={handleVerificationSuccess} />;
        break;
      case 'diagnostics':
        component = <BiometricDiagnostics user={user} />;
        break;
      case 'interview':
        component = (
          <InterviewRoom 
            userName={user?.name || 'Harishlal M E'} 
            skills={extractedSkills} 
            lockedRole={lockedRole}
            onFinish={handleInterviewFinish} 
          />
        );
        break;
      case 'integrity':
        component = <IntegrityFeed report={completedReport} />;
        break;
      case 'analytics':
        component = <AnalyticsCenter report={completedReport} />;
        break;
      case 'admin':
        component = <AdminControl />;
        break;
      default:
        component = (
          <CandidateDashboard 
            user={user} 
            onChangeTab={setActiveTab} 
            isFaceRegistered={isFaceRegistered}
            isLivenessPassed={isLivenessPassed}
            extractedSkills={extractedSkills}
            lockedRole={lockedRole}
          />
        );
    }

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col min-h-0 min-w-0"
        >
          {component}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <>
      <CommandPalette 
        isOpen={isCommandPaletteOpen} 
        onClose={() => setIsCommandPaletteOpen(false)} 
        onNavigate={(tabId) => {
          if (user) {
            setView('portal');
            setActiveTab(tabId);
          }
        }} 
      />
      <div className="min-h-screen text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white bg-[#030712] relative z-0">
        <NodeBackground />
        
        <AnimatePresence mode="wait">
          {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.45 }}
            className="min-h-screen flex flex-col"
          >
            <LandingPage 
              onGetStarted={() => setView('auth')} 
              onTryDemo={() => handleLoginSuccess({ name: 'Harishlal M E (Demo)', role: 'candidate', email: 'demo@securehire.ai' })} 
            />
          </motion.div>
        )}

        {view === 'auth' && (
          <motion.div
            key="auth"
            initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -25, filter: 'blur(8px)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-screen flex flex-col"
          >
            <AuthPage onLoginSuccess={handleLoginSuccess} />
          </motion.div>
        )}

        {view === 'portal' && (
          <motion.div
            key="portal"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.5 }}
            className="flex-1 flex min-h-screen overflow-hidden"
          >
            {/* Vercel-style Navigation Sidebar */}
            <Sidebar 
              user={user} 
              activeTab={activeTab} 
              onChangeTab={setActiveTab} 
              onLogout={handleLogout} 
              onToggleRole={handleToggleRole}
            />

            {/* Scrolling active viewport content area */}
            <main className="flex-1 flex flex-col bg-bg-primary relative min-w-0">
              <TelemetryHeader user={user} />
              <div className="flex-1 overflow-y-auto">
                {renderPortalView()}
              </div>
            </main>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </>
  );
}
