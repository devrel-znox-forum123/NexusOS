import React, { useState, useEffect } from 'react';
import { Rocket, Zap, Shield, Cpu, Gauge, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

export default function PerformanceBoost() {
  const [isBoosting, setIsBoosting] = useState(false);
  const [boostLevel, setBoostLevel] = useState(0);
  const [steps, setSteps] = useState<string[]>([]);
  const [isOptimized, setIsOptimized] = useState(false);

  const boostProcess = [
    "Clearing system cache...",
    "Freeing up virtual memory (RAM)...",
    "Optimizing background processes...",
    "Prioritizing CPU threads for current apps...",
    "Reducing input latency...",
    "Stabilizing frame rates...",
    "Applying ultimate performance profile..."
  ];

  const handleBoost = () => {
    setIsBoosting(true);
    setBoostLevel(0);
    setSteps([]);
    setIsOptimized(false);

    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < boostProcess.length) {
        setSteps(prev => [...prev, boostProcess[stepIdx]]);
        setBoostLevel((stepIdx + 1) * (100 / boostProcess.length));
        stepIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsBoosting(false);
          setIsOptimized(true);
        }, 500);
      }
    }, 600);
  };

  return (
    <div className="h-full bg-[#0a0a0c] text-white flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-black uppercase tracking-tighter italic">Nexus Booster</h1>
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">System Optimization Engine</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <StatusBadge icon={<Cpu className="w-3 h-3" />} label="CPU: 12%" color="bg-emerald-500" />
           <StatusBadge icon={<Gauge className="w-3 h-3" />} label="RAM: 4.2GB" color="bg-blue-500" />
        </div>
      </div>

      <div className="flex-1 p-8 flex flex-col items-center justify-center relative">
        <AnimatePresence mode="wait">
          {!isBoosting && !isOptimized ? (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-8"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-orange-500/20 blur-[100px] rounded-full" />
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-[0_0_50px_rgba(249,115,22,0.3)]"
                >
                  <Rocket className="w-16 h-16 text-white" />
                </motion.div>
              </div>
              <div>
                <h2 className="text-3xl font-black italic tracking-tighter mb-2">System Feeling Sluggish?</h2>
                <p className="text-white/40 max-w-xs mx-auto text-sm">Nexus Booster clears invisible junk and prioritizes your active apps for 0% input lag.</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(249,115,22,0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBoost}
                className="bg-gradient-to-r from-orange-500 to-red-600 px-12 py-4 rounded-full font-black uppercase tracking-widest text-sm shadow-xl"
              >
                Ignite Turbo Boost
              </motion.button>
            </motion.div>
          ) : isBoosting ? (
            <motion.div 
              key="boosting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-md space-y-8"
            >
              <div className="flex flex-col items-center gap-4">
                 <div className="relative w-48 h-48">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="96"
                        cy="96"
                        r="80"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-white/5"
                      />
                      <motion.circle
                        cx="96"
                        cy="96"
                        r="80"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={502.4}
                        animate={{ strokeDashoffset: 502.4 - (502.4 * boostLevel) / 100 }}
                        className="text-orange-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                       <span className="text-4xl font-black italic">{Math.round(boostLevel)}%</span>
                       <span className="text-[10px] uppercase font-bold text-white/40">Optimizing</span>
                    </div>
                 </div>
              </div>
              
              <div className="space-y-3">
                 {steps.slice(-3).map((step, i) => (
                   <motion.div 
                     key={`step-${step}-${i}`}
                     initial={{ opacity: 0, x: -20 }}
                     animate={{ opacity: 1, x: 0 }}
                     className="flex items-center gap-3 text-xs font-bold"
                   >
                     <Zap className="w-3 h-3 text-orange-500 animate-pulse" />
                     <span className={i === steps.slice(-3).length - 1 ? "text-white" : "text-white/40"}>
                       {step}
                     </span>
                   </motion.div>
                 ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="optimized"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-6"
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 10 }}
                className="w-24 h-24 mx-auto rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.3)]"
              >
                <CheckCircle2 className="w-12 h-12 text-white" />
              </motion.div>
              <div>
                <h2 className="text-3xl font-black italic tracking-tighter text-emerald-400 mb-1">Nexus Optimized</h2>
                <p className="text-white/40 text-sm">Background lag removed. Experience is now 40% smoother.</p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                 <Stat Result="-1.2GB" Label="Cache Purged" />
                 <Stat Result="+15%" Label="FPS Gain" />
                 <Stat Result="-8ms" Label="Latence Fix" />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOptimized(false)}
                className="text-[10px] uppercase font-black tracking-widest text-white/40 hover:text-white transition-colors"
              >
                Return to Dashboard
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 bg-white/5 border-t border-white/5 flex items-center justify-between">
         <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-orange-500" />
            <span className="text-[10px] font-black uppercase tracking-widest opacity-40">System Core Integrity: Secure</span>
         </div>
         <div className="text-[10px] font-black uppercase tracking-widest opacity-20 hover:opacity-100 transition-opacity cursor-default">
            NexusOS Performance Engine v2.0
         </div>
      </div>
    </div>
  );
}

function StatusBadge({ icon, label, color }: { icon: React.ReactNode, label: string, color: string }) {
  return (
    <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
      <div className={cn("w-2 h-2 rounded-full animate-pulse", color)} />
      {icon}
      <span className="text-[10px] font-bold text-white/60">{label}</span>
    </div>
  );
}

function Stat({ Result, Label }: { Result: string, Label: string }) {
  return (
    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
      <div className="text-lg font-black text-emerald-400 italic tracking-tighter">{Result}</div>
      <div className="text-[9px] font-bold uppercase text-white/40 tracking-widest">{Label}</div>
    </div>
  );
}
