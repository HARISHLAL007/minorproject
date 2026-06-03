import React from 'react';
import { motion } from 'framer-motion';

export default function DynamicOrb({ isSpeaking, isListening }) {
  // Orb pulses based on state
  const getScale = () => {
    if (isSpeaking) return [1, 1.2, 1, 1.15, 1];
    if (isListening) return [1, 1.05, 1];
    return [1, 1.02, 1];
  };

  const getDuration = () => {
    if (isSpeaking) return 2;
    if (isListening) return 3;
    return 4;
  };

  const getColors = () => {
    if (isSpeaking) return ['#8b5cf6', '#6366f1', '#8b5cf6'];
    if (isListening) return ['#06b6d4', '#3b82f6', '#06b6d4'];
    return ['#475569', '#334155', '#475569'];
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      {/* Outer Glow Ring */}
      <motion.div
        animate={{
          scale: isSpeaking ? [1.2, 1.4, 1.2] : isListening ? [1.1, 1.2, 1.1] : [1, 1.05, 1],
          opacity: isSpeaking ? [0.4, 0.6, 0.4] : [0.1, 0.2, 0.1]
        }}
        transition={{ repeat: Infinity, duration: getDuration(), ease: "easeInOut" }}
        className="absolute w-48 h-48 rounded-full blur-2xl"
        style={{
          background: `radial-gradient(circle, ${getColors()[0]} 0%, transparent 70%)`
        }}
      />
      
      {/* Middle Grid Ring */}
      <motion.div
        animate={{
          rotate: isSpeaking ? 360 : isListening ? -180 : 90
        }}
        transition={{ repeat: Infinity, duration: isSpeaking ? 10 : 20, ease: "linear" }}
        className="absolute w-40 h-40 rounded-full border-2 border-dashed border-white/20"
      />

      {/* Core Orb */}
      <motion.div
        animate={{
          scale: getScale(),
          boxShadow: isSpeaking 
            ? ['0 0 20px #8b5cf6', '0 0 40px #6366f1', '0 0 20px #8b5cf6']
            : isListening
              ? ['0 0 10px #06b6d4', '0 0 20px #3b82f6', '0 0 10px #06b6d4']
              : ['0 0 0px transparent', '0 0 0px transparent'],
        }}
        transition={{ repeat: Infinity, duration: getDuration(), ease: "easeInOut" }}
        className="relative z-10 w-32 h-32 rounded-full overflow-hidden flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900 to-purple-900 opacity-90" />
        
        {/* Swirling Inner Gradients */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="absolute inset-[-50%] w-[200%] h-[200%]"
          style={{
            background: `conic-gradient(from 0deg, transparent, ${getColors()[1]}80, transparent, ${getColors()[0]}80, transparent)`
          }}
        />
        
        {/* Core highlight */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/20 to-transparent backdrop-blur-sm" />
      </motion.div>
    </div>
  );
}
