import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Zap, Shield, Database, Globe } from 'lucide-react';

interface BootScreenProps {
  onBootComplete: () => void;
}

export default function BootScreen({ onBootComplete }: BootScreenProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'bios' | 'loading' | 'complete'>('bios');

  const BOOT_LOGS = [
    "NEXUS QUANTUM BIOS v4.0.2",
    "Copyright (C) 2026 Nexus Systems Corp.",
    "CPU: Nexus V-Core @ 5.4GHz",
    "Memory Test: 65536MB OK",
    "Detecting Storage Devices...",
    "SSD 0: NX-GEN4 2TB [SECURE]",
    "Initializing Network Stack...",
    "Ethernet: 10Gbps [CONNECTED]",
    "Loading Kernel...",
    "NexusOS v1.0.0 [BUILD 20260509]",
    "Optimizing System Assets...",
    "Mounting Root File System...",
    "Starting GUI Services...",
    "System Ready."
  ];

  useEffect(() => {
    let currentLogIndex = 0;
    const logInterval = setInterval(() => {
      if (currentLogIndex < BOOT_LOGS.length) {
        setLogs(prev => [...prev, BOOT_LOGS[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(logInterval);
        setTimeout(() => setPhase('loading'), 1000);
      }
    }, 150);

    return () => clearInterval(logInterval);
  }, []);

  useEffect(() => {
    if (phase === 'loading') {
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            setTimeout(onBootComplete, 1000);
            return 100;
          }
          return prev + Math.random() * 10;
        });
      }, 200);
      return () => clearInterval(progressInterval);
    }
  }, [phase, onBootComplete]);

  return (
    <div className="fixed inset-0 bg-black z-[99999] flex flex-col items-center justify-center font-mono overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === 'bios' && (
          <motion.div 
            key="bios"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl text-emerald-500 text-sm md:text-base px-8"
          >
            {logs.map((log, i) => (
              <div key={i} className="mb-1">
                <span className="opacity-40 mr-2">[{new Date().toLocaleTimeString()}]</span>
                {log}
              </div>
            ))}
            <div className="flex gap-2 mt-8">
               <Cpu className="w-5 h-5 animate-pulse" />
               <Zap className="w-5 h-5 animate-pulse delay-75" />
               <Shield className="w-5 h-5 animate-pulse delay-150" />
               <Database className="w-5 h-5 animate-pulse delay-300" />
            </div>
          </motion.div>
        )}

        {phase === 'loading' && (
          <motion.div 
            key="loading"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-24 h-24 mb-12">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                 className="absolute inset-0 rounded-full border-b-2 border-blue-500 opacity-20"
               />
               <motion.div 
                 animate={{ rotate: -360 }}
                 transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                 className="absolute inset-2 rounded-full border-t-2 border-blue-400 opacity-40"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <motion.div
                   animate={{ scale: [1, 1.2, 1] }}
                   transition={{ repeat: Infinity, duration: 2 }}
                   className="w-10 h-10 bg-blue-500 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                 >
                   <Globe className="w-6 h-6 text-white" />
                 </motion.div>
               </div>
            </div>

            <div className="text-xl font-black italic tracking-tighter text-white/80 mb-6 uppercase">
              NexusOS
            </div>

            <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden relative border border-white/5">
              <motion.div 
                className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-4 text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">
               System Booting... {Math.round(progress)}%
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
