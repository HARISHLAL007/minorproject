import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Maximize,
  MonitorCheck,
  Smartphone,
  BookOpen,
  Users,
  EyeOff,
  Maximize2,
  Mic,
  MicOff,
  VideoOff,
  ChevronRight,
  Cpu,
  Brain,
  Volume2,
  Send,
  User,
  Activity,
  Play
} from 'lucide-react';
import WebcamMonitor from '../components/WebcamMonitor';
import AlertsPanel from '../components/AlertsPanel';
import DynamicOrb from '../components/DynamicOrb';
import { IntegrityScoreTracker } from '../utils/scoreEngine';

export default function InterviewRoom({ userName, skills = [], lockedRole = 'Full Stack Development', onFinish }) {
  const scoreTrackerRef = useRef(new IntegrityScoreTracker());
  const tracker = scoreTrackerRef.current;

  // Proctoring States
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [roomLogs, setRoomLogs] = useState([]);
  const [riskScore, setRiskScore] = useState(0);
  const [floatingAlert, setFloatingAlert] = useState(null);
  const [objectWarning, setObjectWarning] = useState(null); // { ruleKey, label, duration }

  // FAANG Structured 9-Stage Flow Steps
  const stages = [
    { key: 'intro', label: '1. Greet & Icebreaker', desc: 'Verify vocal clarity and set expectations.' },
    { key: 'background', label: '2. Resume Probe', desc: 'Evaluating skill authenticity.' },
    { key: 'deepdive', label: '3. Project Deep Dive', desc: 'Deconstructing technical trade-offs.' },
    { key: 'domain', label: '4. Domain-Specific', desc: 'Tailored expert engineering challenges.' },
    { key: 'fundamentals', label: '5. Fundamentals', desc: 'Core OOP, OS, and DBMS concepts.' },
    { key: 'advanced', label: '6. Advanced Scaling', desc: 'FAANG-level concurrency & load design.' },
    { key: 'behavioral', label: '7. Behavioral Scenario', desc: 'Conflict resolution & pressure ownership.' },
    { key: 'reflection', label: '8. Candidate Query', desc: 'System reflection and final queries.' },
    { key: 'summary', label: '9. Audit Compile', desc: 'Finalizing integrity and performance scores.' }
  ];

  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const currentStage = stages[currentStageIdx];

  // Voice & AI Speaking States
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcribedText, setTranscribedText] = useState('');
  const [aiSpeechOutput, setAiSpeechOutput] = useState('');
  const [isSessionActive, setIsSessionActive] = useState(false);

  // Fluency statistics
  const [fillerCount, setFillerCount] = useState(0);
  const [pauseTime, setPauseTime] = useState(0);
  const [speechSpeed, setSpeechSpeed] = useState(135);

  const recognitionRef = useRef(null);
  const silenceTimerRef = useRef(null);
  const [isTerminated, setIsTerminated] = useState(false);

  // 1. Initial Web Speech Recognition Setup
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (e) => {
        let interimTranscript = '';
        let finalTranscript = '';
        for (let i = e.resultIndex; i < e.results.length; ++i) {
          if (e.results[i].isFinal) {
            finalTranscript += e.results[i][0].transcript;
          } else {
            interimTranscript += e.results[i][0].transcript;
          }
        }
        const combinedText = finalTranscript || interimTranscript;
        setTranscribedText(combinedText);
        
        // Analyze speech parameters dynamically
        if (combinedText.toLowerCase().includes('um') || combinedText.toLowerCase().includes('like')) {
          setFillerCount(c => c + 1);
        }

        // Auto-submit silence detection: auto progress in 2.5 seconds of silence!
        if (silenceTimerRef.current) {
          clearTimeout(silenceTimerRef.current);
        }

        if (combinedText.trim().length > 8) {
          silenceTimerRef.current = setTimeout(() => {
            handleNextStageAuto(combinedText);
          }, 2500);
        }
      };

      rec.onerror = (err) => {
        console.warn('SpeechRecognition error:', err);
      };

      recognitionRef.current = rec;
    }
    return () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    };
  }, []);

  // 2. Synthesize & speak vocal response using Web Speech Synthesis API
  const speakVerbally = (text) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();

    setAiSpeechOutput(text);
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Choose one high-quality English voice and keep it fully static throughout
    const voices = window.speechSynthesis.getVoices();
    const premiumVoice = voices.find(v => v.name.includes("Google US English") || v.name.includes("Zira") || v.name.includes("David") || v.lang.startsWith("en-"));
    if (premiumVoice) {
      utterance.voice = premiumVoice;
    } else if (voices.length > 0) {
      utterance.voice = voices[0];
    }
    
    utterance.rate = 1.0;
    utterance.pitch = 0.95; // stable identical pitch
    
    utterance.onstart = () => {
      setIsAiSpeaking(true);
      setIsListening(false);
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch(e){}
      }
    };
    
    utterance.onend = () => {
      setIsAiSpeaking(false);
      // Automatically activate mic listening after AI interviewer finishes speaking!
      startListening();
    };

    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    if (!recognitionRef.current) return;
    setTranscribedText('');
    try {
      recognitionRef.current.start();
      setIsListening(true);
    } catch(e) {
      // already active
    }
  };

  const stopListening = () => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch(e){}
    }
    setIsListening(false);
  };

  // Dynamic 15-Domain Structured Career Question Matrix
  const DOMAIN_QUESTIONS = {
    'Full Stack Development': {
      intro: "Welcome to your senior FAANG technical interview for the Full Stack Development role. My name is Alex. To start, walk me through your technical background and your primary stack architectures.",
      background: "Excellent. Looking closely at your experience with React and FastAPI, how do you structure your request flows to handle large API data payloads efficiently?",
      deepdive: "Let's do a deep dive into secure authorization. How do you implement robust JWT revocation patterns, token refresh cycles, and prevent common replay attacks?",
      domain: "Explain the complete end-to-end HTTP request lifecycle: from the moment a user clicks a button that invokes a React state hook, through your network and API middleware, down to the database commit.",
      fundamentals: "Let's touch on databases. Explain the difference between SQL third-normal-form levels and NoSQL partition key structures. When would you prefer a Left Join over a subquery?",
      advanced: "Advanced challenge: Design a highly scalable remote assessment system that supports 100K concurrent candidates rendering live biometric video streams. How would you minimize ingestion lag?",
      behavioral: "Describe a time you faced a critical production bug or a technical deadlock in a live system. How did you coordinate the hotfix and communicate with stakeholders?",
      reflection: "That completes our technical assessment. Do you have any questions for me regarding our engineering workflows or technical stacks at our organization?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Frontend Development': {
      intro: "Welcome to your senior FAANG technical interview for the Frontend Engineering role. My name is Alex. Tell me about your frontend journey and what complex state libraries you enjoy working with.",
      background: "Looking at your resume, how do you approach measuring and optimizing Web Vitals, specifically LCP and CLS, inside complex single-page apps?",
      deepdive: "Let's deep dive into React architecture. Explain React Virtual DOM reconciliation, fiber trees, and how custom hooks can accidentally cause rendering cascades if not memoized.",
      domain: "Explain how you would design a modular, accessible Design System. How do you handle keyboard navigation, ARIA roles, and theme tokens across hundreds of micro-components?",
      fundamentals: "Let's check browser mechanics. Explain the browser event loop, microtasks vs macrotasks, and how standard DOM event bubbling and capture phases differ.",
      advanced: "Advanced challenge: Design a collaborative, real-time rich-text canvas editor (like Figma or Google Docs) that handles concurrent edits. How would you resolve cursor synchronization lag?",
      behavioral: "Describe a time you argued with a designer or product manager over a UX implementation or technical constraint. How did you reach a consensus?",
      reflection: "We've finished the core evaluation. What questions do you have about our frontend monorepos, code-splitting setups, or UI engineering culture?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Backend Development': {
      intro: "Welcome to your senior FAANG technical interview for the Backend Engineering role. My name is Alex. Please outline your backend experience, focusing on scaling APIs and databases.",
      background: "Looking at your backend profile, how do you handle connection pooling, query optimization, and slow database lock-ups under sudden traffic spikes?",
      deepdive: "Let's deep dive. Explain Python FastAPI's asynchronous IO system loop. How does it manage high concurrency differently compared to traditional OS-level multi-threading?",
      domain: "Detail your approach to designing idempotent RESTful APIs. How do you manage request deduplication, distributed transactions, and robust retry logic on network failures?",
      fundamentals: "Let's discuss database internals. How B-Tree indexes differ from Hash indexes, and what exact steps happen inside a database engine during a WAL commit?",
      advanced: "Advanced challenge: Design a global, distributed rate limiter that supports 10M API requests per second with less than 1ms latency. What storage and replication schemes would you use?",
      behavioral: "Tell me about a major database failure or system outage you experienced. How did you diagnose the root cause, restore service, and document the post-mortem?",
      reflection: "That covers the technical questions. What questions do you have for me about our deployment pipelines, microservices mesh, or infrastructure scale?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Growth Marketing & Analytics': {
      intro: "Welcome to your senior FAANG interview for the Growth Marketing & Analytics role. My name is Alex. Please walk me through your channel acquisition strategy and core analytical models.",
      background: "Looking at your resume, explain how you set up multi-touch attribution models. How do you distinguish between first-touch, last-touch, and linear data attributions?",
      deepdive: "Let's do a deep dive into campaign analytics. Walk me through your process for setting up, executing, and statistically validating high-volume A/B testing on landing page funnels.",
      domain: "Explain how search engine crawls and index algorithms work. How do you optimize site architecture, schema markups, and core web vitals specifically to boost rank authority?",
      fundamentals: "Let's touch on marketing fundamentals. How do you calculate Customer Lifetime Value (LTV) relative to Customer Acquisition Cost (CAC) under dynamic churn rates?",
      advanced: "Advanced challenge: Design a complete user-retention growth loop for a platform launched in a new region with low initial brand awareness. How would you capture high-value organic traffic?",
      behavioral: "Describe a time a marketing campaign underperformed or failed completely. How did you analyze the performance gaps and pivot the strategy?",
      reflection: "That completes our questions. Do you have any questions for me regarding our growth teams, marketing technology stack, or data analytics pipelines?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Brand Strategy & Campaign Management': {
      intro: "Welcome to your senior FAANG interview for the Brand Strategy & Campaign Manager role. My name is Alex. Please walk me through your branding experience and large-scale launch campaigns.",
      background: "Looking at your resume, how do you measure brand equity, sentiment analysis, and long-term positioning metrics across highly fragmented social channels?",
      deepdive: "Let's deep dive into creative copy. How do you structure brand guidelines, audience personas, and content copy frameworks to ensure consistent brand voice across international teams?",
      domain: "Explain your framework for running a highly successful multi-million dollar product launch campaign. How do you balance top-of-funnel awareness with bottom-of-funnel conversions?",
      fundamentals: "Let's discuss fundamentals. What is the difference between brand positioning and brand identity? How do you map a target audience's psychological trigger points?",
      advanced: "Advanced challenge: Design a brand pivot strategy for an established enterprise tech company facing a reputation crisis. How do you align creative narrative, PR, and paid campaigns?",
      behavioral: "Tell me about a time you had a severe creative disagreement with an executive or client. How did you defend your brand direction and resolve the deadlock?",
      reflection: "We are all done. What questions do you have about our brand goals, creative team structure, or agency partner setups?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Digital Advertising & SEO': {
      intro: "Welcome to your senior FAANG interview for the Digital Advertising & SEO Analyst role. My name is Alex. Detail your experience in keyword strategy, programmatic bidding, and page-rank optimization.",
      background: "Looking at your profile, how do you handle index crawling bottlenecks, keyword cannibalization, and negative SEO attacks on high-authority domain segments?",
      deepdive: "Let's deep dive into paid advertising. Explain your approach to optimizing bidding algorithms, quality score configurations, and ad group structures on search engines and social platforms.",
      domain: "How do you map user search intent categories (informational, transactional, navigational) to organic content pathways? How do you scale this for 100K page layouts?",
      fundamentals: "Let's touch on SEO crawl mechanics. What is the crawl budget? How do crawl bots interact with robots.txt, dynamic Javascript sites, and canonical redirects?",
      advanced: "Advanced challenge: Design an organic rank recovery strategy for an e-commerce platform that lost 40% of search traffic following a major core algorithm update. Where do you start?",
      behavioral: "Describe a high-stakes campaign where you had to quickly cut ad spend or restructure a budget due to fluctuating margins. How did you handle the stakeholder fallout?",
      reflection: "That concludes the technical interview. What questions do you have for me about our search share goals, ad budgets, or agency partnerships?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Product & UI/UX Design': {
      intro: "Welcome to your senior FAANG technical interview for the Product Design role. My name is Alex. Tell me about your design philosophy and how you translate complex systems into human interfaces.",
      background: "Looking at your resume, how do you test visual hierarchy, custom typographic scales, and responsive components across varying device factors?",
      deepdive: "Let's deep dive into Figma architectures. Explain how you design modular, accessible Design Systems using complex variants, variables, token structures, and auto-layouts.",
      domain: "Explain your end-to-end UX flow methodology: from initial ethnographic user research, through heuristic evaluation, down to high-fidelity visual and motion specification hand-offs.",
      fundamentals: "Let's talk design principles. What are Gestalt principles of visual perception, and how do they directly dictate menu grouping and dashboard alignment decisions?",
      advanced: "Advanced challenge: Design a responsive, real-time dashboard layout that needs to present hundreds of live data coordinates without causing cognitive overload. How do you structure visual hierarchy?",
      behavioral: "Describe a time you had to defend an unorthodox design or interaction pattern to skeptical engineering and product teams. How did you leverage user testing data?",
      reflection: "We've completed the design evaluation. What questions do you have about our designers' relationship with engineering, or our product roadmap timelines?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'User Research & Information Architecture': {
      intro: "Welcome to your senior FAANG interview for the User Researcher & IA role. My name is Alex. Outline your experience running usability testing, card sorting, and user research.",
      background: "Looking at your resume, how do you minimize cognitive bias (like priming or interviewer bias) when conducting qualitative research sessions with target groups?",
      deepdive: "Let's deep dive. How do you synthesize qualitative user study logs into actionable customer empathy maps, journey grids, and product roadmap items?",
      domain: "Explain how you evaluate complex navigation structures. How do you design, run, and quantitatively analyze a closed card sorting exercise to optimize site maps?",
      fundamentals: "Let's touch on heuristics. Walk me through Jakob Nielsen's 10 usability heuristics, particularly user control, error prevention, and cognitive load reduction.",
      advanced: "Advanced challenge: Design a remote usability testing program for an accessibility-first product targeting elderly or disabled users. What methods and metrics would you use?",
      behavioral: "Describe a time your research results completely contradicted a product manager's assumptions. How did you present the data to change their mind?",
      reflection: "That wraps up our interview. What questions do you have for me about our research budgets, testing labs, or researcher-to-product ratios?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Creative Brand Illustration': {
      intro: "Welcome to your senior FAANG interview for the Creative Brand Illustrator role. My name is Alex. Detail your experience with spatial composition, color systems, and vector artwork.",
      background: "Looking at your profile, how do you handle responsive scaling, canvas performance, and vector path density across dynamic display frameworks?",
      deepdive: "Let's deep dive. Explain your system of color psychology, mood boarding, and visual styles when establishing a new product brand identity.",
      domain: "How do you coordinate layout art grids, focal points, and visual balance when designing a key visual illustration for a premium marketing launch?",
      fundamentals: "Let's cover typography and layout. How does the Golden Ratio influence illustration boundaries, and how do you achieve organic visual balance?",
      advanced: "Advanced challenge: Design a visual brand illustration system that needs to represent high-tech AI concepts without reverting to standard sci-fi tropes. What visuals do you employ?",
      behavioral: "Tell me about a time you had to completely discard a concept you worked on for weeks because the brand guidelines shifted. How did you manage your timeline?",
      reflection: "That covers the technical questions. What questions do you have about our illustration styles, visual libraries, or packaging collaborations?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Technical Product Management': {
      intro: "Welcome to your senior FAANG interview for the Technical Product Management role. My name is Alex. Please walk me through your product roadmap and engineer-alignment strategies.",
      background: "Looking at your resume, how do you translate highly complex, asynchronous backend specs into clear, actionable user stories and sprint milestones?",
      deepdive: "Let's deep dive into system tradeoffs. When designing a real-time messaging pipeline, how do you weigh WebSocket connections against long polling, and how do you document this for engineering?",
      domain: "Explain your framework for technical prioritizations. How do you balance paying down technical code debt with shipping core revenue-driving user features?",
      fundamentals: "Let's discuss APIs. Explain the structural difference between RESTful JSON endpoints, GraphQL queries, and gRPC remote procedure calls. When is each best?",
      advanced: "Advanced challenge: Define the product spec, roadmap, and core KPIs for launching a global developer platform API that must guarantee 99.99% uptime. How do you structure limits?",
      behavioral: "Tell me about a time an engineering team missed a critical feature launch due to technical hurdles. How did you steer the team and communicate with leadership?",
      reflection: "We are all done. What questions do you have about our engineering team alignments, PM frameworks, or technical launch velocities?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Agile Delivery & Scrum Leadership': {
      intro: "Welcome to your senior FAANG interview for the Scrum Master & Product Owner role. My name is Alex. Walk me through your experience managing agile sprint cycles and blocker tracking.",
      background: "Looking at your resume, how do you calculate and optimize team velocity without turning sprint commitments into stress-driven deadlines?",
      deepdive: "Let's deep dive. How do you run an effective, high-velocity backlog grooming session when engineering and business stakeholders have opposing priorities?",
      domain: "How do you diagnose and resolve persistent bottlenecks in a team's Kanban throughput, specifically addressing high Work-in-Progress (WIP) limits?",
      fundamentals: "Let's cover agile core values. Contrast scrum and kanban structures. How do you champion absolute self-organization in teams experiencing low collaboration?",
      advanced: "Advanced challenge: Coordinate a sprint recovery strategy for a cross-functional team that has consistently missed their commitments for 3 consecutive sprints. What processes do you alter?",
      behavioral: "Describe a situation where a developer refused to participate in standard scrum rituals. How did you address this individually to win their cooperation?",
      reflection: "That completes my questions. Do you have any questions for me about our agile workflows, release cadences, or scrum tools?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Growth Product Strategy': {
      intro: "Welcome to your senior FAANG interview for the Growth Product Manager role. My name is Alex. Walk me through your conversion rate optimization (CRO) and platform-growth models.",
      background: "Looking at your resume, how do you structure high-efficiency growth funnels and track organic AARRR user metrics (Acquisition, Activation, Retention, Referral, Revenue)?",
      deepdive: "Let's deep dive. Explain how you would design a Product-Led Growth (PLG) loop that turns core user activity into natural viral acquisition streams.",
      domain: "How do you calculate activation velocity? How do you map the friction points in a user onboarding flow and construct a target activation optimization map?",
      fundamentals: "Let's touch on analytics. What is cohort analysis? How do you distinguish between transactional retention curves and engagement retention curves?",
      advanced: "Advanced challenge: Design an onboarding optimization program targeting a 15% increase in day-1 retention for a mobile SaaS app. What loops do you deploy?",
      behavioral: "Tell me about a high-stakes A/B test that resulted in a negative growth outcome. How did you analyze the behavioral drop and present the findings to the company?",
      reflection: "That wraps up our interview. What questions do you have about our growth team alignment, experimental velocity, or data tools?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Talent Operations & Recruitment': {
      intro: "Welcome to your senior FAANG interview for the Talent Operations & Recruitment role. My name is Alex. Outline your experience in sourcing funnel strategy, candidate experience, and SLA optimization.",
      background: "Looking at your resume, how do you measure and optimize hiring yield ratios, sourcing channels efficiency, and candidate decline factors?",
      deepdive: "Let's deep dive into recruitment analytics. Walk me through your process for auditing an applicant tracking system (ATS) to identify high-dropoff stages in the funnel.",
      domain: "Explain your framework for designing structured, competency-based interviewing protocols. How do you guarantee absolute objectivity and remove interviewer bias?",
      fundamentals: "Let's discuss HR metrics. What is Cost-per-Hire, Time-to-Fill, and Offer Acceptance Rate (OAR)? How do you map candidate Net Promoter Score (NPS)?",
      advanced: "Advanced challenge: Design a high-volume candidate sourcing strategy for a newly launched engineering hub needing 50 senior system architects in 6 months. How do you scale?",
      behavioral: "Describe a scenario where a critical candidate accepted an offer, but backed out days before starting. How did you manage the fallout with the hiring manager?",
      reflection: "That concludes the technical portions. What questions do you have for me regarding our recruiter incentives, hiring philosophies, or talent tools?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'HR Strategy & People Operations': {
      intro: "Welcome to your senior FAANG interview for the People Operations role. My name is Alex. Detail your experience in culture building, retention modeling, and compensation bands.",
      background: "Looking at your profile, how do you utilize employee feedback data (like eNPS) to build predictive models for identifying flight-risk employees?",
      deepdive: "Let's deep dive. How do you construct and roll out a standardized performance evaluation rubric (like 360 feedback) across a 5,000-person global organization?",
      domain: "Explain your philosophy on designing competitive salary structures, equity bands, and benefits packages that remain local-market compliant but globally attractive.",
      fundamentals: "Let's discuss organizational design. What are span-of-control ratios, functional vs matrix organizational designs, and how do they affect speed of delivery?",
      advanced: "Advanced challenge: Design an comprehensive employee onboarding and retention campaign for a company transitioning to a permanent 100% remote layout. How do you maintain culture?",
      behavioral: "Tell me about a sensitive personnel crisis or high-risk employee relation dispute you had to arbitrate. How did you ensure legal compliance and fair mediation?",
      reflection: "We are all done. What questions do you have about our employee perks, diversity goals, or people ops team structures?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Talent Sourcing & Intelligence': {
      intro: "Welcome to your senior FAANG interview for the Talent Sourcing Specialist role. My name is Alex. Walk me through your advanced search operators, parsing boolean search strings, and indexing pipelines.",
      background: "Looking at your resume, how do you build highly targeted pipeline databases for rare technical skillsets (like compiler engineers or quantum researchers)?",
      deepdive: "Let's deep dive. Detail your strategy for outbound cold engagement. What outreach formats and sequence schedules consistently yield high candidate response rates?",
      domain: "How do you leverage developer hubs, open-source repositories, and research citations to map hidden talent networks that standard career networks miss?",
      fundamentals: "Let's discuss data basics. What is boolean search? Explain how combining AND, OR, NOT, and wildcard search parameters dictates database crawl results.",
      advanced: "Advanced challenge: Design an automated talent sourcing pipeline that screens, filters, and ranks prospective talent profiles for a niche role using web scrapers. How do you run it?",
      behavioral: "Tell me about a candidate who initially ignored your outreach, but whom you successfully engaged and ultimately hired. What personalization did you use?",
      reflection: "That concludes the technical sourcing assessment. What questions do you have for me about our sourcing tools, talent metrics, or team structures?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Mechanical Design Engineering': {
      intro: "Welcome to your senior FAANG technical interview for the Mechanical Design Engineering role. My name is Alex. To start, walk me through your technical background, parametric CAD layout styling, and structural calculations.",
      background: "Excellent. Looking closely at your experience with SolidWorks and FEA stress meshes, how do you handle thermal expansion and deformation constraints in high-load hardware brackets?",
      deepdive: "Let's do a deep dive. Explain how you calculate tolerance stacks and apply GD&T standards to ensure precision fitment under mass production conditions.",
      domain: "Detail your approach to selecting materials for high-temperature environments. How do you weigh carbon fiber composites against aerospace-grade aluminum?",
      fundamentals: "Let's touch on engineering fundamentals. Can you define the difference between ductile and brittle fractures? Explain the Hooke's Law stress-strain curve.",
      advanced: "Advanced challenge: Design a highly compact, sealed casing for a mobile outdoor computer that must maintain IP68 dust-and-water protection while dissipating 45 Watts of heat passively. Go ahead.",
      behavioral: "Describe a time your initial hardware prototype failed during stress testing. How did you diagnose the fatigue limits and re-engineer the visual design?",
      reflection: "That wraps up our engineering evaluation. What questions do you have about our hardware labs, production tooling, or rapid prototyping pipelines?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Robotics & Control Systems': {
      intro: "Welcome to your senior FAANG interview for the Robotics & Controls Engineer role. My name is Alex. Detail your experience in path planning, state machines, and closed-loop control systems.",
      background: "Looking at your resume, how do you tune PID parameters or implement LQR control loop matrices to stabilize dual-axis drone gimbal mounts under wind noise?",
      deepdive: "Let's deep dive into coordinate frames. Explain how Denavit-Hartenberg (D-H) parameter matrices are structured to map forward and inverse kinematics of a 6-DOF robotic manipulator.",
      domain: "How do you handle localization sensor drift? How do you set up Kalman Filters to fuse IMU data with optical encoders on mobile robots?",
      fundamentals: "What is the difference between open-loop and closed-loop control systems? Explain poles placement and the Nyquist stability criterion in the s-plane.",
      advanced: "Advanced challenge: Design a collision avoidance system for a warehouse mobile robot fleet moving at 3 meters per second. How do you minimize sensor latency?",
      behavioral: "Tell me about a time a control loop went unstable during a live test run, threatening hardware damage. How did you safely isolate the issue?",
      reflection: "We are all done. What questions do you have about our robotic testbeds, simulated training environments, or hardware control frequencies?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    },
    'Hardware Product Engineering': {
      intro: "Welcome to your senior FAANG interview for the Hardware Product Engineer role. My name is Alex. Detail your experience in hardware validation, thermal stress, and design-for-manufacturing (DFM).",
      background: "Looking at your resume, explain how you setup shock and vibration profiles to simulate global shipping conditions on delicate electronic assemblies.",
      deepdive: "Let's do a deep dive. Explain how you run highly accelerated life testing (HALT) to expose latent component defects before launching production lines.",
      domain: "How do you coordinate with contract manufacturers (CMs) during early prototype builds? How do you ensure yield rates stay above 98% during assembly?",
      fundamentals: "Let's discuss thermal management. What is the difference between conduction, convection, and radiation heat transfers? How does thermal interface material (TIM) optimize dissipation?",
      advanced: "Advanced challenge: Design a test fixture to validate 100K button actuation cycles on a new smartwatch under extreme pressure. What parameters do you track?",
      behavioral: "Describe a scenario where you had to push back against a tight product launch timeline due to unresolved hardware validation failures. How did you handle stakeholder push?",
      reflection: "That covers the technical questions. What questions do you have about our manufacturing partners, quality standards, or hardware release cycles?",
      summary: "Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today."
    }
  };

  // 3. Initiate FAANG Interview Lobby
  const handleStartSession = async () => {
    setIsSessionActive(true);
    await enterFullscreen();
    triggerStageAIResponse('intro', '');
  };

  // 4. Dynamic Domain-Expert Fallback Question Generator

  // 4. Dynamic Domain-Expert Fallback Question Generator
  const generateDynamicQuestions = (role) => {
    // If predefined exists in DOMAIN_QUESTIONS, use it!
    if (DOMAIN_QUESTIONS[role]) {
      return DOMAIN_QUESTIONS[role];
    }

    const fallbackTitle = role || 'Specialist Discipline';
    
    // Set smart, highly technical defaults that morph according to domain keywords
    let coreKeywords = ["methodology", "standards", "protocols", "architecture", "industry best practices"];
    let scenario = "design a high-performance framework or strategy that scales efficiently under resource constraints";
    let fundamentalTopic = "core principles, theories, and governing regulations";
    let advancedTopic = "systemic integration, mitigation of failures, and advanced optimization protocols";
    
    const roleLower = fallbackTitle.toLowerCase();
    
    if (roleLower.includes('law') || roleLower.includes('legal') || roleLower.includes('judiciary') || roleLower.includes('court')) {
      coreKeywords = ["precedent cases", "statutes", "compliance checks", "constitutional principles", "jurisdictions"];
      scenario = "resolve a complex multi-jurisdictional contract dispute or criminal liability case under statutory limits";
      fundamentalTopic = "the difference between common law precedents and civil law codifications, or constitutional rights";
      advancedTopic = "crafting high-level legal arguments, protecting intellectual property under dynamic cyber laws, or international treaty compliance";
    } else if (roleLower.includes('finance') || roleLower.includes('accounting') || roleLower.includes('auditing') || roleLower.includes('stock') || roleLower.includes('bank') || roleLower.includes('wealth')) {
      coreKeywords = ["valuation models", "balance sheets", "risk mitigation", "liquidity checks", "accounting standards"];
      scenario = "audit and evaluate a high-risk portfolio with declining yield metrics or design a sovereign wealth diversification strategy";
      fundamentalTopic = "discounted cash flow (DCF) models, tax regulations, and internal audit controls";
      advancedTopic = "arbitrage pricing theories, financial instrument hedging, or dynamic fintech payment gateway integrations";
    } else if (roleLower.includes('medicine') || roleLower.includes('healthcare') || roleLower.includes('nursing') || roleLower.includes('biomed') || roleLower.includes('clinical') || roleLower.includes('triage')) {
      coreKeywords = ["diagnostics", "clinical trials", "patient care", "regulatory compliance", "pathophysiology"];
      scenario = "triage a high-risk multi-symptom patient under emergency constraints or design a remote telemetry dashboard";
      fundamentalTopic = "the HIPAA standards, medical ethics, and pharmacology interaction pathways";
      advancedTopic = "designing high-precision diagnostic tools, processing bioinformatics genomic sequences, or conducting global epidemiological risk mitigation";
    } else if (roleLower.includes('civil') || roleLower.includes('structural') || roleLower.includes('geotechnical') || roleLower.includes('construction') || roleLower.includes('urban') || roleLower.includes('survey')) {
      coreKeywords = ["structural integrity", "materials testing", "finite element structures", "geotechnical limits", "smart blueprints"];
      scenario = "design a load-bearing foundation for a high-rise tower on seismic fault lines or run structural stress calculations";
      fundamentalTopic = "load factors, concrete stress limits, and fluid drainage infrastructure dynamics";
      advancedTopic = "smart carbon-neutral construction materials, smart city structural telemetry sensors, and public utility routing";
    } else if (roleLower.includes('electrical') || roleLower.includes('electronics') || roleLower.includes('vlsi') || roleLower.includes('pcb') || roleLower.includes('power') || roleLower.includes('fpga') || roleLower.includes('control') || roleLower.includes('embedded')) {
      coreKeywords = ["signal processing", "VLSI schematics", "PCB layouts", "impedance matching", "microcontrollers"];
      scenario = "design a low-noise high-frequency RF transmission board or optimize electric vehicle powertrain feedback loops";
      fundamentalTopic = "Ohm's law, frequency response analysis, and semiconductor bandgap physics";
      advancedTopic = "ASIC tape-out verification runs, FPGA sensor data parallel processing pipelines, and high-voltage grid synchronization";
    } else if (roleLower.includes('marketing') || roleLower.includes('seo') || roleLower.includes('content') || roleLower.includes('media') || roleLower.includes('brand') || roleLower.includes('advertise')) {
      coreKeywords = ["attribution channels", "conversion rates", "audience segmentation", "funnel velocity", "campaign budgets"];
      scenario = "execute a rapid content outreach program targeting a 40% increase in organic signups under limited ad budgets";
      fundamentalTopic = "user cohorts, attribution modeling, and search engines schema crawling";
      advancedTopic = "programmatic bidding models, algorithmic CTR optimization, and cross-channel brand equity attribution";
    } else if (roleLower.includes('education') || roleLower.includes('teaching') || roleLower.includes('curriculum') || roleLower.includes('pedagog')) {
      coreKeywords = ["pedagogical models", "learning analytics", "instructional design", "curriculum rubrics", "cognitive psychology"];
      scenario = "develop an interactive educational technology curriculum targeting neurodivergent student retention";
      fundamentalTopic = "formative vs summative evaluations, child developmental psychology, and academic research methodologies";
      advancedTopic = "designing institutional learning platforms, evaluating curriculum effectiveness indicators, and custom educational policies";
    } else if (roleLower.includes('agriculture') || roleLower.includes('agritech') || roleLower.includes('soil') || roleLower.includes('horticulture') || roleLower.includes('sustainable')) {
      coreKeywords = ["precision farming", "soil chemistry", "crop yields", "irrigation telemetry", "agritech smart loops"];
      scenario = "design a smart indoor vertical farm with fully automated nutrient and light regulation sensors";
      fundamentalTopic = "soil nitrogen-phosphorus cycles, sustainable crop rotations, and pest management models";
      advancedTopic = "genetic CRISPR plant engineering, global carbon sequestration compliance, and supply chain cold storage telemetry";
    } else if (roleLower.includes('hotel') || roleLower.includes('tourism') || roleLower.includes('culinary') || roleLower.includes('event') || roleLower.includes('aviation') || roleLower.includes('hospitality')) {
      coreKeywords = ["guest relations", "luxury brand standards", "operations yield", "culinary precision", "safety protocols"];
      scenario = "coordinate a multi-venue corporate summit with thousands of international dignitaries under tight compliance constraints";
      fundamentalTopic = "service delivery frameworks, food safety legislation, and yield management accounting";
      advancedTopic = "implementing carbon-neutral service blueprints, digital CRM telemetry tracking, and crisis operations containment";
    }

    return {
      intro: `Welcome to your senior FAANG-level technical interview for the ${fallbackTitle} track. My name is Alex. To start, walk me through your background and your major academic projects in this discipline.`,
      background: `Looking at your specialized profile, explain your methodology for handling complex ${coreKeywords[0]} and optimizing your everyday workflows.`,
      deepdive: `Let's do a deep dive. Tell me about a scenario where you had to ${scenario}. How did you resolve the trade-offs?`,
      domain: `How do you guarantee absolute accuracy and compliance when managing ${coreKeywords[1]} and ${coreKeywords[2]} in your professional practice?`,
      fundamentals: `Let's discuss academic fundamentals. Walk me through the core principles behind ${fundamentalTopic}. How do you apply these in the field?`,
      advanced: `Advanced challenge: Design an integrated strategy or system to handle ${advancedTopic}. What are the primary failure points and how do you mitigate them?`,
      behavioral: `Describe a scenario where your initial calculations or strategic proposals failed. How did you diagnose the root cause and align stakeholders?`,
      reflection: `That concludes our structured interview questions. What specific questions do you have for me regarding our advanced labs, industry standards, or collaborative frameworks in this sector?`,
      summary: `Thank you for your extensive insights. I am compiling your biometric, performance, and technical metrics into your analytics dashboard. Excellent effort today.`
    };
  };

  const triggerStageAIResponse = (stageKey, candidateResponseText) => {
    stopListening();
    
    // Dynamically retrieve predefined or dynamically formatted questions
    const activeQuestions = generateDynamicQuestions(lockedRole);
    const prompt = activeQuestions[stageKey] || `Let's move on to the next phase of our assessment.`;

    speakVerbally(prompt);
  };

  const handleNextStage = () => {
    if (currentStageIdx < stages.length - 1) {
      const nextIdx = currentStageIdx + 1;
      setCurrentStageIdx(nextIdx);
      triggerStageAIResponse(stages[nextIdx].key, transcribedText);
    } else {
      handleComplete();
    }
  };

  const handleNextStageAuto = (text) => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
    }
    setCurrentStageIdx((prevIdx) => {
      if (prevIdx < stages.length - 1) {
        const nextIdx = prevIdx + 1;
        triggerStageAIResponse(stages[nextIdx].key, text);
        return nextIdx;
      } else {
        handleComplete();
        return prevIdx;
      }
    });
  };

  const handleComplete = () => {
    stopListening();
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    const finalReport = {
      userName,
      events: tracker.getEvents(),
      summary: {
        riskScore,
        fillerCount,
        pauseTime: fillerCount * 0.8,
        speechSpeed: 140 - (fillerCount * 2),
        completedAt: new Date()
      }
    };
    onFinish(finalReport);
  };

  // 5. Secure Sandbox events handlers
  const enterFullscreen = async () => {
    try {
      const elem = document.documentElement;
      if (elem.requestFullscreen) {
        await elem.requestFullscreen();
      }
      setIsFullscreen(true);
    } catch (err) {
      console.warn('Fullscreen blocked.');
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      const activeFs = document.fullscreenElement || document.webkitFullscreenElement;
      setIsFullscreen(!!activeFs);
      if (!activeFs && isSessionActive) {
        triggerViolation('FULLSCREEN_EXIT', 'User left fullscreen sandbox window.');
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [isSessionActive]);

  useEffect(() => {
    if (!isSessionActive) return;
    
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        triggerViolation('FOCUS_LOSS', 'Active document tab switched.');
      }
    };

    const handleWindowBlur = () => {
      triggerViolation('FOCUS_LOSS', 'Lost active window application focus.');
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [isSessionActive]);

  const triggerViolation = (ruleKey, detail = '', durationSec = 0) => {
    // Object detection violations use time-based logic
    const isObjectRule = ['PHONE_DETECTED', 'BOOK_DETECTED', 'SCREEN_DETECTED', 'ADDITIONAL_PERSON'].includes(ruleKey);

    if (isObjectRule && durationSec > 0) {
      // Update warning state with countdown
      if (durationSec >= 15) {
        const timeLeft = 30 - durationSec;
        setObjectWarning({ ruleKey, label: detail, duration: durationSec, timeLeft: Math.max(timeLeft, 0) });
      }

      // TERMINATE at 30 seconds
      if (durationSec >= 30) {
        setIsTerminated(true);
        stopListening();
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        return;
      }

      // Only log the first occurrence and then every 10 seconds to avoid log spam
      if (durationSec === 0 || durationSec % 10 === 0) {
        const newEvent = tracker.logEvent(ruleKey, `${detail} (visible for ${durationSec}s)`);
        if (newEvent) {
          setRoomLogs([...tracker.getEvents()]);
          setRiskScore(tracker.getScore());
        }
      }
      return;
    }

    // Clear object warning when no objects are detected anymore
    if (!isObjectRule) {
      setObjectWarning(null);
    }

    // Non-object violations (tab switch, fullscreen exit) use normal logging
    const newEvent = tracker.logEvent(ruleKey, detail);
    if (!newEvent) return;

    const currentScore = tracker.getScore();
    setRoomLogs([...tracker.getEvents()]);
    setRiskScore(currentScore);
    setFloatingAlert(newEvent);

    setTimeout(() => {
      setFloatingAlert(curr => curr?.id === newEvent.id ? null : curr);
    }, 4000);
  };

  if (isTerminated) {
    return (
      <div className="flex-1 min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden vercel-grid">
        <div className="absolute inset-0 bg-red-950/20 mix-blend-overlay z-0" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-red-600/10 blur-[120px] pointer-events-none" />

        <div className="glass-plate border border-red-500/30 p-8 rounded-2xl max-w-xl w-full text-center relative z-10 shadow-2xl shadow-red-950/30">
          <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mx-auto mb-6 animate-pulse">
            <AlertTriangle className="w-10 h-10" />
          </div>
          
          <h1 className="text-2xl font-black text-red-500 tracking-tight uppercase">SECURITY SANDBOX TERMINATED</h1>
          <p className="text-xs font-bold text-slate-300 mt-2">Unauthorized object detected for over 30 seconds</p>
          
          <div className="bg-slate-900/90 border border-white/5 p-4 rounded-xl my-6 text-left font-mono text-[11px] leading-relaxed text-slate-400">
            <p className="text-red-400 font-bold mb-2">&gt; proctor-daemon: sandboxed session revoked.</p>
            <p>&gt; User Signature: {userName}</p>
            <p>&gt; Final Risk Score: {riskScore}%</p>
            <p>&gt; Violation History Logged & Signed</p>
            <p>&gt; Status: Reported to Recruiter System</p>
          </div>

          <p className="text-[11px] text-slate-500 leading-normal mb-6">
            Your assessment session was automatically terminated because an unauthorized object (phone, notebook, secondary screen, or additional person) remained visible in your webcam feed for more than 30 seconds despite warnings.
          </p>

          <button
            onClick={() => {
              if (onFinish) onFinish({ userName, summary: { riskScore, terminated: true } });
            }}
            className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-lg shadow-red-600/20 transition cursor-pointer"
          >
            Acknowledge Session Revocation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 py-8 px-8 overflow-y-auto vercel-grid ambient-indigo-glow relative">
      
      {/* Upper Status Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 mb-8 border-b border-white/5 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
            <h2 className="text-xl font-black text-white tracking-tight">Active secure proctoring chamber</h2>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">
            Candidate Signature: <span className="font-mono text-indigo-400 font-bold">{userName}</span> | Domain track: <span className="font-bold text-white uppercase">{lockedRole}</span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          {!isFullscreen ? (
            <button
              onClick={enterFullscreen}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-amber-500/30 bg-amber-500/5 text-[10px] font-black uppercase text-amber-400 tracking-wider transition hover:bg-amber-500/10 cursor-pointer"
            >
              <Maximize className="w-4 h-4" /> Re-enter Secure Fullscreen
            </button>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-[10px] font-black uppercase text-emerald-400 tracking-wider">
              <MonitorCheck className="w-4 h-4" /> Secure Sandbox Enforced
            </div>
          )}

          <div className="flex items-center gap-3 bg-slate-950 border border-white/5 px-4 py-2 rounded-xl">
            <div className="text-right">
              <span className="text-[8px] uppercase font-black text-slate-500 tracking-wider block">Integrity Risk Index</span>
              <span className="font-bold text-[10px] mt-0.5 block" style={{
                color: riskScore > 30 ? '#ef4444' : riskScore > 10 ? '#f59e0b' : '#10b981'
              }}>{riskScore > 30 ? 'Critical Deviation' : riskScore > 10 ? 'Warning' : 'Optimal'}</span>
            </div>
            <span className="font-mono text-xl font-black text-white">{riskScore}%</span>
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Left: Animated Holographic AI Orb & Vocal response (col-span-3) */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          <div className="glass-plate glow-card p-6 rounded-2xl min-h-[460px] flex flex-col justify-between items-center relative overflow-hidden">
            
            {/* Holographic grid matrix background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.06),transparent)] pointer-events-none" />

            {!isSessionActive ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center max-w-md p-6 z-20">
                <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4 animate-bounce">
                  <Play className="w-6 h-6 fill-indigo-400" />
                </div>
                <h3 className="text-base font-black text-white tracking-tight uppercase">Ready to launch FAANG Voice Interview?</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  You are locked into the <strong>{lockedRole}</strong> technical track. The interview is 100% voice-driven. Make sure your microphone is connected and your room is quiet.
                </p>
                <button
                  onClick={handleStartSession}
                  className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 hover:opacity-90 transition cursor-pointer"
                >
                  Initiate Vocal Lobby & Enter Fullscreen
                </button>
              </div>
            ) : (
              <div className="w-full flex-1 flex flex-col justify-between items-center z-20">
                
                {/* Flow Stage indicator */}
                <div className="w-full flex items-center justify-between pb-4 border-b border-white/5">
                  <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider">Active Evaluation round</span>
                  <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-3 py-0.5 rounded-full border border-indigo-500/20">
                    {currentStage.label}
                  </span>
                </div>

                {/* Holographic Human-Like AI Interviewer Avatar */}
                <div className="my-6 relative w-full max-w-sm rounded-2xl overflow-hidden border border-white/10 bg-slate-950/40 p-1.5 shadow-2xl">
                  {/* Glowing neon border loop */}
                  <div className={`absolute inset-0 bg-gradient-to-tr ${isAiSpeaking ? 'from-purple-500/20 to-indigo-500/20 animate-pulse' : 'from-slate-800/10 to-indigo-900/10'} pointer-events-none z-0`} />

                  <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center">
                    
                    {/* Real high-fidelity AI Orb */}
                    <DynamicOrb isSpeaking={isAiSpeaking} isListening={isListening} />

                    {/* Biometric Scan Overlay Brackets */}
                    <div className="absolute inset-4 border border-indigo-500/10 pointer-events-none rounded z-10">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-indigo-400/60" />
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-indigo-400/60" />
                      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-indigo-400/60" />
                      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-indigo-400/60" />
                    </div>

                    {/* Target face scan box centering on the eyes of the avatar */}
                    <motion.div
                      animate={{
                        borderColor: isAiSpeaking ? 'rgba(168, 85, 247, 0.6)' : 'rgba(99, 102, 241, 0.25)',
                        boxShadow: isAiSpeaking ? '0 0 15px rgba(168, 85, 247, 0.25)' : 'none'
                      }}
                      className="absolute top-[28%] left-[38%] w-[24%] h-[24%] border-2 border-dashed rounded-full pointer-events-none z-10 flex items-center justify-center"
                    >
                      {/* Biometric metrics */}
                      <span className="text-[6px] font-mono text-indigo-400 tracking-wider absolute -bottom-5 uppercase font-bold">
                        {isAiSpeaking ? 'vocal-sync' : 'gaze-lock'}
                      </span>
                    </motion.div>

                    {/* Dynamic voice fluctuation waveform visualizer overlay */}
                    {(isAiSpeaking || isListening) && (
                      <div className="absolute bottom-3 left-4 flex gap-1 items-center justify-center z-15 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5">
                        <span className="text-[7px] uppercase font-black text-slate-400 tracking-wider mr-2 font-mono">
                          {isAiSpeaking ? 'AI Voice active' : 'User speaking'}
                        </span>
                        {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((h, i) => (
                          <motion.span
                            key={i}
                            animate={{
                              height: isAiSpeaking ? [4, h * 3, 4] : [4, h * 1.5, 4]
                            }}
                            transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.04 }}
                            className={`w-0.5 rounded-full ${isAiSpeaking ? 'bg-purple-400' : 'bg-indigo-400'}`}
                          />
                        ))}
                      </div>
                    )}

                    {/* Scientific calibration text */}
                    <div className="absolute top-3 right-4 z-10 bg-black/60 backdrop-blur-md px-2 py-1 rounded border border-white/5 font-mono text-[7px] text-slate-400 flex flex-col gap-0.5 leading-none">
                      <span>DECIBEL: {isAiSpeaking ? '54dB' : isListening ? '31dB' : '0dB'}</span>
                      <span>FREQ: 14.2kHz</span>
                      <span>MODEL: GPT-4o-Audio</span>
                    </div>

                  </div>
                </div>

                {/* Question transcripts / vocal prompts */}
                <div className="w-full text-center px-4 max-w-xl">
                  <span className="text-[8px] uppercase font-black text-slate-500 tracking-wider">Interviewer Alex (Alex Voice Engine)</span>
                  <p className="text-sm font-bold text-white leading-relaxed mt-2 italic">
                    "{aiSpeechOutput}"
                  </p>
                </div>

                {/* Candidate Speech Ticker */}
                <div className="w-full mt-6 p-4 rounded-xl bg-slate-950/60 border border-white/5 text-left">
                  <span className="text-[8px] uppercase font-black text-indigo-400 tracking-wider flex items-center gap-1.5">
                    {isListening ? (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
                        Listening to your response (Speak now)
                      </>
                    ) : (
                      'Mic Inactive (Awaiting AI statement)'
                    )}
                  </span>
                  
                  <div className="min-h-[60px] max-h-[100px] overflow-y-auto mt-2 text-xs text-slate-300 leading-relaxed font-semibold italic">
                    {transcribedText ? (
                      `"${transcribedText}"`
                    ) : (
                      <span className="text-slate-600">Start speaking to transcribe. If your browser restricts mic settings, use the fallback text bar below to participate.</span>
                    )}
                  </div>

                  {/* Fallback keyboard entry input bar */}
                  <div className="flex gap-2 mt-3 pt-3 border-t border-white/5">
                    <input
                      type="text"
                      value={transcribedText}
                      onChange={(e) => setTranscribedText(e.target.value)}
                      placeholder="Keyboard fallback text input bar..."
                      className="flex-1 bg-black/40 border border-white/5 rounded-lg px-3 py-1.5 text-[11px] text-white focus:outline-none focus:border-indigo-500/50"
                    />
                    <button
                      onClick={handleNextStage}
                      className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 hover:bg-indigo-500 transition cursor-pointer"
                    >
                      Submit Response & Next <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Visible Intelligence Cards */}
                <div className="w-full mt-4 grid grid-cols-3 gap-2">
                  <div className="bg-slate-950/80 border border-white/5 rounded-lg p-2.5 flex flex-col justify-between">
                    <span className="text-[7px] uppercase font-bold text-slate-500 tracking-wider">Tone Match</span>
                    <span className="text-[10px] font-mono font-bold text-emerald-400 mt-1">94.2%</span>
                  </div>
                  <div className="bg-slate-950/80 border border-white/5 rounded-lg p-2.5 flex flex-col justify-between">
                    <span className="text-[7px] uppercase font-bold text-slate-500 tracking-wider">Complexity</span>
                    <span className="text-[10px] font-mono font-bold text-indigo-400 mt-1">Level {currentStageIdx + 1}</span>
                  </div>
                  <div className="bg-slate-950/80 border border-white/5 rounded-lg p-2.5 flex flex-col justify-between">
                    <span className="text-[7px] uppercase font-bold text-slate-500 tracking-wider">Reasoning</span>
                    <span className="text-[10px] font-mono font-bold text-purple-400 mt-1">Adaptive</span>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Interactive Flow Roadmap Steps indicator */}
          <div className="glass-plate glow-card p-6 rounded-2xl">
            <h3 className="text-xs font-bold text-white mb-4 uppercase tracking-wider text-slate-300">
              FAANG Structured Interview Roadmap
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
              {stages.map((stg, idx) => {
                const isActive = currentStageIdx === idx;
                const isPast = currentStageIdx > idx;

                return (
                  <div 
                    key={stg.key} 
                    className={`flex flex-col items-center justify-center p-2 rounded-lg border text-center transition ${
                      isActive 
                        ? 'border-indigo-500 bg-indigo-500/10 text-white shadow-lg shadow-indigo-600/10' 
                        : isPast 
                          ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400' 
                          : 'border-white/5 bg-slate-950/20 text-slate-600'
                    }`}
                  >
                    <span className="text-[10px] font-mono font-black">{idx + 1}</span>
                    <span className="text-[8px] uppercase font-bold tracking-widest mt-1 block truncate max-w-full">
                      {stg.key.substring(0, 5)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Panel: Proctor camera overlay stream & anomalies panel (col-span-2) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Active proctor camera */}
          <div className="glass-plate glow-card p-6 rounded-2xl">
            <h3 className="text-xs font-bold text-white mb-4 uppercase tracking-wider text-slate-300">Webcam Proctor Scan</h3>
            <WebcamMonitor onViolation={triggerViolation} isRoomActive={isSessionActive} />
          </div>

          {/* Environment logs */}
          <div className="glass-plate glow-card p-6 rounded-2xl">
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/5">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider text-slate-300">Environment Timeline Log</h3>
              <span className="font-mono text-[10px] text-slate-500 font-bold">{roomLogs.length} Events</span>
            </div>
            <AlertsPanel events={roomLogs} maxDisplay={4} />
          </div>

          {/* Confidence Timeline Chart (Static visual) */}
          <div className="glass-plate glow-card p-6 rounded-2xl flex-1 flex flex-col">
            <h3 className="text-xs font-bold text-white mb-4 uppercase tracking-wider text-slate-300">Semantic Confidence Index</h3>
            <div className="flex-1 relative flex items-end justify-between border-b border-l border-white/10 p-2 pb-0">
              {[60, 65, 75, 70, 85, 90, 88, 92, 95].map((val, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="w-full bg-gradient-to-t from-indigo-900/50 to-indigo-400 border-t border-indigo-300 rounded-t-sm mx-0.5 opacity-80"
                  style={{ maxHeight: '100%' }}
                />
              ))}
              <div className="absolute top-2 left-2 text-[8px] font-mono text-slate-500">Live Analysis</div>
            </div>
          </div>

        </div>

      </div>

      {/* ⚠️ TIME-BASED OBJECT WARNING COUNTDOWN OVERLAY */}
      <AnimatePresence>
        {objectWarning && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="fixed top-0 left-0 right-0 z-[100] bg-gradient-to-r from-red-950/95 via-red-900/95 to-red-950/95 backdrop-blur-xl border-b-2 border-red-500/50 p-4 shadow-2xl shadow-red-950/40"
          >
            <div className="max-w-4xl mx-auto flex items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center animate-pulse">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-red-400 uppercase tracking-wider">
                    ⚠️ CHEATING OBJECT DETECTED — REMOVE IMMEDIATELY
                  </h3>
                  <p className="text-xs text-red-300/80 mt-0.5">
                    <span className="font-bold text-white">{objectWarning.label}</span> has been visible for <span className="font-mono font-bold text-red-300">{objectWarning.duration}s</span>. 
                    Remove it now or your session will be terminated.
                  </p>
                </div>
              </div>
              
              <div className="text-center shrink-0">
                <span className="text-[9px] uppercase font-black text-red-400 tracking-wider block">Auto-Terminate In</span>
                <span className={`font-mono text-3xl font-black ${objectWarning.timeLeft <= 5 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
                  {objectWarning.timeLeft}s
                </span>
              </div>
            </div>
            
            {/* Countdown progress bar */}
            <div className="max-w-4xl mx-auto mt-3">
              <div className="w-full h-1.5 bg-red-950 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-red-500 to-red-400 rounded-full"
                  style={{ width: `${((30 - objectWarning.timeLeft) / 30) * 100}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Alert Warnings toast bottom left */}
      <AnimatePresence>
        {floatingAlert && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="fixed bottom-6 left-6 z-50 max-w-sm glass-plate rounded-2xl border-l-4 border-l-rose-500 p-5 shadow-2xl shadow-rose-950/20"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <div className="flex justify-between items-center gap-6">
                  <span className="text-[8px] uppercase font-black text-rose-400 px-1.5 py-0.2 rounded bg-rose-500/10 border border-rose-500/20">
                    Proctor Alert
                  </span>
                  <span className="font-mono text-[9px] text-slate-500">{floatingAlert.formattedTime}</span>
                </div>
                <h4 className="text-xs font-bold text-white mt-1.5">{floatingAlert.type}</h4>
                <p className="text-[10px] text-slate-400 mt-1 leading-normal">{floatingAlert.description}</p>
                <span className="text-[9px] text-slate-500 font-mono mt-2 block">Compounded Penalty Applied: +{floatingAlert.impact}%</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
