import React from 'react';

export default function RiskGauge({ score = 0, size = 120, strokeWidth = 10 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let color = 'hsl(var(--emerald))';
  let glow = 'rgba(16, 185, 129, 0.2)';
  
  if (score > 30) {
    color = 'hsl(var(--crimson))';
    glow = 'rgba(239, 68, 68, 0.25)';
  } else if (score > 10) {
    color = 'hsl(var(--amber))';
    glow = 'rgba(245, 158, 11, 0.2)';
  }

  return (
    <div className="relative flex flex-col items-center justify-center" style={{ width: size, height: size }}>
      
      {/* SVG Circle Track */}
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="rgba(255, 255, 255, 0.03)"
          strokeWidth={strokeWidth}
        />
        
        {/* Glowing Indicator Arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{
            filter: `drop-shadow(0 0 4px ${glow})`,
            transition: 'stroke-dashoffset 0.5s ease, stroke 0.5s ease'
          }}
        />
      </svg>
      
      {/* Inside value overlay */}
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-2xl font-black text-white font-mono">{score}%</span>
        <span className="text-[8px] uppercase font-black text-slate-500 tracking-wider mt-0.5">Risk Factor</span>
      </div>
      
    </div>
  );
}
