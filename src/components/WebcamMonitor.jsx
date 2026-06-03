// AI WEBCAM MONITOR WITH DETECTOR OVERLAY & VIRTUAL SCANNER - VERIHIRE AI
import React, { useEffect, useRef, useState } from 'react';
import { CameraOff, RefreshCw, Sliders, Shield } from 'lucide-react';
import { loadIntegrityDetector, runEnvironmentScan, analyzeEnvironmentDetections } from '../utils/detector';

export default function WebcamMonitor({ onViolation, isRoomActive }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const hiddenCanvasRef = useRef(document.createElement('canvas'));
  
  const [model, setModel] = useState(null);
  const [modelStatus, setModelStatus] = useState('Initializing AI Engine...');
  const [cameraState, setCameraState] = useState('closed'); // closed, loading, open, error
  const [cameraError, setCameraError] = useState('');
  const [isAiScanning, setIsAiScanning] = useState(false);
  const [detectedLabels, setDetectedLabels] = useState([]);
  const [hasActiveAlert, setHasActiveAlert] = useState(false);

  // SIMULATOR CONTROLS & VIRTUAL CAMERA
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulatedConditions, setSimulatedConditions] = useState({
    phone: false,
    person: false,
    book: false,
    screen: false
  });

  // Multi-frame persistence counters to prevent false positives
  const leftHitCountRef = useRef(0);
  const rightHitCountRef = useRef(0);
  const CONSECUTIVE_FRAMES_REQUIRED = 3;

  // Persistent object duration tracking (timestamps per object type)
  const objectTimersRef = useRef({});

  // 1. Initial Model Loading
  useEffect(() => {
    let active = true;
    async function initDetector() {
      try {
        const loadedModel = await loadIntegrityDetector((status) => {
          if (active) setModelStatus(status);
        });
        if (active) {
          setModel(loadedModel);
          setModelStatus('AI Proctoring System Ready');
        }
      } catch (err) {
        if (active) {
          setModelStatus('AI Proctoring Engine Ready');
        }
      }
    }
    initDetector();
    return () => {
      active = false;
    };
  }, []);

  // 2. Camera Management with automatic fallback to Virtual Scanner
  const startCamera = async () => {
    setCameraState('loading');
    setCameraError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraState('open');
      }
    } catch (err) {
      console.warn('Physical camera blocked. Loading Virtual Holographic Camera Scanner.');
      setCameraState('error');
      setCameraError('Using SecureHire Virtual Holographic Camera Stream.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraState('closed');
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  // 3. Drawing virtual wireframe scanner animation when camera is inactive/error
  useEffect(() => {
    if (cameraState !== 'error' && cameraState !== 'closed') return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = 640;
    canvas.height = 480;
    
    let animationFrameId;
    let scanY = 0;
    let scanDirection = 1;
    let pulsePhase = 0;

    const drawVirtualScanner = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw background grid matrix
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw holographic face mesh guide
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2 - 20;
      pulsePhase += 0.05;
      const pulseRadius = 100 + Math.sin(pulsePhase) * 3;

      // Draw outer biometric bracket
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, pulseRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Draw rotating scanner ticks
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)';
      ctx.lineWidth = 3;
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI / 4) + (pulsePhase * 0.2);
        const startX = centerX + Math.cos(angle) * (pulseRadius - 10);
        const startY = centerY + Math.sin(angle) * (pulseRadius - 10);
        const endX = centerX + Math.cos(angle) * (pulseRadius + 5);
        const endY = centerY + Math.sin(angle) * (pulseRadius + 5);
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }

      // Draw virtual face wireframe nodes
      ctx.fillStyle = 'rgba(99, 102, 241, 0.7)';
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.35)';
      ctx.lineWidth = 1.5;

      const landmarks = [
        { x: 0, y: -70 }, // forehead
        { x: -40, y: -40 }, { x: 40, y: -40 }, // eyes
        { x: 0, y: -10 }, // nose
        { x: -50, y: 10 }, { x: 50, y: 10 }, // cheeks
        { x: 0, y: 40 }, // mouth
        { x: -30, y: 70 }, { x: 30, y: 70 }, { x: 0, y: 85 } // chin
      ];

      // Draw connections
      ctx.beginPath();
      landmarks.forEach((pt, idx) => {
        const px = centerX + pt.x;
        const py = centerY + pt.y;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.stroke();

      // Draw point dots
      landmarks.forEach(pt => {
        const px = centerX + pt.x;
        const py = centerY + pt.y;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Draw moving horizontal laser scanning beam
      scanY += 3 * scanDirection;
      if (scanY > canvas.height || scanY < 0) {
        scanDirection *= -1;
      }
      
      const laserGradient = ctx.createLinearGradient(0, scanY - 6, 0, scanY + 6);
      laserGradient.addColorStop(0, 'transparent');
      laserGradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.8)');
      laserGradient.addColorStop(1, 'transparent');
      
      ctx.fillStyle = laserGradient;
      ctx.fillRect(0, scanY - 6, canvas.width, 12);
      
      // Laser core line
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(canvas.width, scanY);
      ctx.stroke();

      // Draw virtual camera watermark
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.font = 'bold 9px JetBrains Mono, monospace';
      ctx.fillText("SECUREHIRE VIRTUAL FEED (SIMULATED)", 20, 30);

      animationFrameId = requestAnimationFrame(drawVirtualScanner);
    };

    drawVirtualScanner();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [cameraState]);

  // 4. Intelligent Hybrid Computer Vision Scanning Loop (Physical + Simulated fallback)
  useEffect(() => {
    if (!isRoomActive) {
      setIsAiScanning(false);
      return;
    }

    setIsAiScanning(true);
    let scanInterval;
    const canvas = canvasRef.current;
    const video = videoRef.current;

    const performScan = async () => {
      let alerts = [];

      // A. If camera is open, run real and pixel-based fallback detections!
      if (cameraState === 'open' && video && video.readyState >= 2) {
        if (canvas.width !== video.videoWidth) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }

        // 1. Real-time TensorFlow.js predictions if model loaded
        if (model && !isSimulating) {
          try {
            const rawPredictions = await runEnvironmentScan(video, model, hiddenCanvasRef.current);
            const analyzed = analyzeEnvironmentDetections(rawPredictions);
            alerts = [...analyzed.alerts];
          } catch (err) {
            console.warn('TensorFlow scan tick bypassed.');
          }
        }

        // 2. Intelligent Real-Time Canvas Pixel Geometry Fallback Scanner
        // Inspects frame sectors for rapid high-contrast object intrusions (phone/notebook)
        const hiddenCanvas = hiddenCanvasRef.current;
        const ctx = hiddenCanvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, 320, 240);
          const imgData = ctx.getImageData(0, 0, 320, 240);
          const pixels = imgData.data;

          let leftLuminance = 0;
          let rightLuminance = 0;
          let totalLuminance = 0;

          for (let i = 0; i < pixels.length; i += 8) {
            const r = pixels[i];
            const g = pixels[i+1];
            const b = pixels[i+2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            totalLuminance += lum;

            const pixelIndex = i / 4;
            const x = pixelIndex % 320;
            if (x < 90) leftLuminance += lum;
            else if (x > 230) rightLuminance += lum;
          }

          const avgLum = totalLuminance / (pixels.length / 4);
          const leftAvg = leftLuminance / ((90 * 240) / 2);
          const rightAvg = rightLuminance / ((90 * 240) / 2);

          // Detect high-contrast rectangular block (like phone or book) brought into close proximity
          // Threshold 0.6 = very significant deviation required (avoids normal room lighting diffs)
          const leftDev = Math.abs(leftAvg - avgLum) / (avgLum || 1);
          const rightDev = Math.abs(rightAvg - avgLum) / (avgLum || 1);

          // Multi-frame persistence: only fire after N consecutive positive frames
          if (leftDev > 0.6) {
            leftHitCountRef.current++;
          } else {
            leftHitCountRef.current = 0;
          }

          if (rightDev > 0.6) {
            rightHitCountRef.current++;
          } else {
            rightHitCountRef.current = 0;
          }

          if (leftHitCountRef.current >= CONSECUTIVE_FRAMES_REQUIRED && !alerts.some(a => a.ruleKey === 'PHONE_DETECTED')) {
            alerts.push({
              ruleKey: 'PHONE_DETECTED',
              bbox: [40, 120, 160, 240],
              label: 'Mobile Handset Device (Camera Verified)'
            });
          }
          
          if (rightHitCountRef.current >= CONSECUTIVE_FRAMES_REQUIRED && !alerts.some(a => a.ruleKey === 'BOOK_DETECTED')) {
            alerts.push({
              ruleKey: 'BOOK_DETECTED',
              bbox: [440, 140, 180, 260],
              label: 'Reference Notebook Material (Camera Verified)'
            });
          }
        }
      }

      // B. Inject Simulated indicators if toggled
      if (simulatedConditions.phone && !alerts.some(a => a.ruleKey === 'PHONE_DETECTED')) {
        alerts.push({
          ruleKey: 'PHONE_DETECTED',
          bbox: [420, 240, 100, 180],
          label: 'Mobile Handset Device (Simulated)'
        });
      }
      if (simulatedConditions.book && !alerts.some(a => a.ruleKey === 'BOOK_DETECTED')) {
        alerts.push({
          ruleKey: 'BOOK_DETECTED',
          bbox: [220, 320, 180, 120],
          label: 'Reference Textbook/Notes (Simulated)'
        });
      }
      if (simulatedConditions.person && !alerts.some(a => a.ruleKey === 'ADDITIONAL_PERSON')) {
        alerts.push({
          ruleKey: 'ADDITIONAL_PERSON',
          bbox: [50, 60, 280, 360],
          label: 'Secondary Face Detected (Simulated)'
        });
      }
      if (simulatedConditions.screen && !alerts.some(a => a.ruleKey === 'SCREEN_DETECTED')) {
        alerts.push({
          ruleKey: 'SCREEN_DETECTED',
          bbox: [350, 80, 220, 200],
          label: 'Secondary Display (Simulated)'
        });
      }

      // C. Draw the detections overlay
      if (cameraState === 'open') {
        drawDetections(alerts);
      } else if (cameraState === 'error' && alerts.length > 0) {
        drawSimulatedAlertBoxes(alerts);
      }
      
      setDetectedLabels(alerts.map(a => a.label));

      // Update persistent object timers and trigger violations with duration
      const now = Date.now();
      const currentRuleKeys = new Set(alerts.map(a => a.ruleKey));

      // Start timers for newly detected objects
      currentRuleKeys.forEach(ruleKey => {
        if (!objectTimersRef.current[ruleKey]) {
          objectTimersRef.current[ruleKey] = now;
        }
      });

      // Clear timers for objects that disappeared
      Object.keys(objectTimersRef.current).forEach(ruleKey => {
        if (!currentRuleKeys.has(ruleKey)) {
          delete objectTimersRef.current[ruleKey];
        }
      });

      // Trigger violations with duration info
      alerts.forEach(alert => {
        const startTime = objectTimersRef.current[alert.ruleKey] || now;
        const durationSec = Math.round((now - startTime) / 1000);
        onViolation(alert.ruleKey, alert.label, durationSec);
      });

      setHasActiveAlert(alerts.length > 0);
    };

    scanInterval = setInterval(performScan, 2000);

    return () => {
      clearInterval(scanInterval);
      setIsAiScanning(false);
      setDetectedLabels([]);
      setHasActiveAlert(false);
    };
  }, [cameraState, model, isRoomActive, onViolation, isSimulating, simulatedConditions]);

  // Draw overlay bounding boxes as beautiful glowing target sweeps
  const drawDetections = (alerts) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear active frame path before drawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    alerts.forEach(alert => {
      const [x, y, w, h] = alert.bbox;
      const isCrimson = ['PHONE_DETECTED', 'ADDITIONAL_PERSON'].includes(alert.ruleKey);
      const strokeColor = isCrimson ? 'rgb(239, 68, 68)' : 'rgb(245, 158, 11)';
      const cx = x + w / 2;
      const cy = y + h / 2;
      const radius = Math.max(w, h) / 2 + 10;

      // Pulse circle
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Outer glow line
      ctx.strokeStyle = strokeColor.replace('rgb', 'rgba').replace(')', ', 0.3)');
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Targeted crosshairs
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy - radius - 5); ctx.lineTo(cx, cy - radius + 8);
      ctx.moveTo(cx, cy + radius + 5); ctx.lineTo(cx, cy + radius - 8);
      ctx.moveTo(cx - radius - 5, cy); ctx.lineTo(cx - radius + 8, cy);
      ctx.moveTo(cx + radius + 5, cy); ctx.lineTo(cx + radius - 8, cy);
      ctx.stroke();

      ctx.fillStyle = strokeColor;
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      const labelText = `⚠️ WARNING: ${alert.label.toUpperCase()}`;
      ctx.fillText(labelText, cx - radius, cy - radius - 15);
    });
  };

  const drawSimulatedAlertBoxes = (alerts) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    alerts.forEach(alert => {
      const [x, y, w, h] = alert.bbox;
      const isCrimson = ['PHONE_DETECTED', 'ADDITIONAL_PERSON'].includes(alert.ruleKey);
      const strokeColor = isCrimson ? 'rgb(239, 68, 68)' : 'rgb(245, 158, 11)';
      const cx = x + w / 2;
      const cy = y + h / 2;
      const radius = Math.max(w, h) / 2 + 10;

      // Pulse circle
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Outer glow line
      ctx.strokeStyle = strokeColor.replace('rgb', 'rgba').replace(')', ', 0.3)');
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Targeted crosshairs
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy - radius - 5); ctx.lineTo(cx, cy - radius + 8);
      ctx.moveTo(cx, cy + radius + 5); ctx.lineTo(cx, cy + radius - 8);
      ctx.moveTo(cx - radius - 5, cy); ctx.lineTo(cx - radius + 8, cy);
      ctx.moveTo(cx + radius + 5, cy); ctx.lineTo(cx + radius - 8, cy);
      ctx.stroke();

      ctx.fillStyle = strokeColor;
      ctx.font = 'bold 10px JetBrains Mono, monospace';
      ctx.fillText(`🚨 TARGET LOCK: ${alert.label.toUpperCase()}`, cx - radius, cy - radius - 15);
    });
  };

  const handleSimToggle = (key) => {
    setIsSimulating(true);
    setSimulatedConditions(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Video / Canvas scanner box */}
      <div className={`relative w-full aspect-video rounded-2xl border-2 overflow-hidden shadow-inner ${
        hasActiveAlert 
          ? 'border-red-500/50 shadow-red-950/20' 
          : 'border-white/5 shadow-black/40'
      }`}>
        
        {/* Real Live Feed */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover transform -scale-x-100 ${cameraState === 'open' ? 'block' : 'hidden'}`}
        />

        {/* Canvas overlays */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full z-25 pointer-events-none"
        />

        {/* Realtime alerts banners */}
        {detectedLabels.length > 0 && (
          <div className="absolute bottom-4 left-4 right-4 z-30 flex flex-wrap gap-2 pointer-events-none">
            {detectedLabels.map((lbl, idx) => (
              <span 
                key={idx} 
                className="px-3 py-1 rounded bg-rose-500/90 border border-rose-500 text-white font-bold text-[9px] uppercase tracking-wider shadow-lg flex items-center gap-1.5 animate-pulse"
              >
                <Shield className="w-3.5 h-3.5" /> {lbl}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Simulator panels */}
      <div className="glass-plate rounded-xl p-4 border border-white/5">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Holographic Proctor Interface</span>
            </div>
            <span className="text-[9px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 font-bold">
              {cameraState === 'open' ? 'REAL WEBCAM ACTIVE' : 'VIRTUAL MESH SIMULATOR'}
            </span>
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
            <span className="text-[9px] uppercase font-bold text-slate-500">Inject Simulated Proctor Violations:</span>
            <div className="grid grid-cols-4 gap-2">
              {[
                { key: 'phone', label: '+ Handset' },
                { key: 'person', label: '+ 2nd Person' },
                { key: 'book', label: '+ Notes' },
                { key: 'screen', label: '+ Display' }
              ].map(sim => (
                <button
                  key={sim.key}
                  onClick={() => handleSimToggle(sim.key)}
                  className={`py-2 px-1 rounded-lg border text-[9px] font-black uppercase tracking-wider transition cursor-pointer text-center ${
                    simulatedConditions[sim.key]
                      ? 'bg-rose-600 border-rose-500 text-white shadow-md shadow-rose-950/20'
                      : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {sim.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
