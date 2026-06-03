import React, { useState } from 'react';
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

export default function App() {
  // Navigation states: 'landing', 'auth', 'portal'
  const [view, setView] = useState('landing');
  const [user, setUser] = useState(null);
  
  // Active navigation tab within secure dashboard portal
  const [activeTab, setActiveTab] = useState('dashboard');

  // Unified global data stores to link pages together
  const [extractedSkills, setExtractedSkills] = useState([]);
  const [lockedRole, setLockedRole] = useState('Full Stack Development');
  const [isFaceRegistered, setIsFaceRegistered] = useState(false);
  const [isLivenessPassed, setIsLivenessPassed] = useState(false);
  const [completedReport, setCompletedReport] = useState({
    userName: 'Harishlal M E',
    events: [],
    summary: {
      riskScore: 0,
      fillerCount: 0,
      pauseTime: 0,
      speechSpeed: 140
    }
  });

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
    <div className="min-h-screen text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white bg-[#030712]">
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
            />

            {/* Scrolling active viewport content area */}
            <main className="flex-1 flex flex-col bg-[#030712] relative min-w-0">
              {renderPortalView()}
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
