import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Circle, 
  Camera, 
  Video, 
  Rocket, 
  X, 
  Maximize, 
  Maximize2,
  VideoOff,
  User,
  Monitor
} from 'lucide-react';
import { cn } from '../lib/utils';

import { AppType } from '../types';

interface AccessibilityOverlayProps {
  onOpenApp: (type: AppType, label: string) => void;
  showMenu: boolean;
  setShowMenu: (show: boolean) => void;
}

export default function AccessibilityOverlay({ onOpenApp, showMenu, setShowMenu }: AccessibilityOverlayProps) {
  const [isAssistiveTouchEnabled, setIsAssistiveTouchEnabled] = useState(true);
  const [position, setPosition] = useState({ x: window.innerWidth - 80, y: window.innerHeight / 2 });
  const [isDragging, setIsDragging] = useState(false);
  const [webcamEnabled, setWebcamEnabled] = useState(false);
  const [recording, setRecording] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (webcamEnabled) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          streamRef.current = stream;
          if (videoRef.current) videoRef.current.srcObject = stream;
        })
        .catch(err => {
          console.error("Webcam error:", err);
          setWebcamEnabled(false);
        });
    } else {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    }
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [webcamEnabled]);

  const handleScreenshot = () => {
    // Simple flash effect to simulate screenshot
    const flash = document.createElement('div');
    flash.className = 'fixed inset-0 bg-white z-[99999] pointer-events-none';
    document.body.appendChild(flash);
    
    setTimeout(() => {
      flash.style.transition = 'opacity 0.5s';
      flash.style.opacity = '0';
      setTimeout(() => document.body.removeChild(flash), 500);
    }, 50);

    // In a real app we might use html2canvas or similar, but for now, it's UI/UX
    alert("Screenshot saved to /Pictures/Screenshots");
    setShowMenu(false);
  };

  const handleScreenRecord = () => {
    setRecording(!recording);
    if (!recording) {
      // Simulate starting
      console.log("Recording started...");
    } else {
      alert("Recording saved to /Videos/Captures");
      setShowMenu(false);
    }
  };

  const handleDrag = (e: any, info: any) => {
    setPosition({ x: position.x + info.delta.x, y: position.y + info.delta.y });
  };

  return (
    <>
      <AnimatePresence>
        {isAssistiveTouchEnabled && (
          <motion.div
            drag
            dragMomentum={false}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={() => setTimeout(() => setIsDragging(false), 100)}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed z-[9999] cursor-grab active:cursor-grabbing"
            style={{ left: position.x, top: position.y }}
            onClick={() => !isDragging && setShowMenu(!showMenu)}
          >
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center shadow-xl group">
              <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center transition-all group-hover:bg-white/60">
                <div className="w-4 h-4 rounded-full bg-white shadow-inner" />
              </div>
            </div>
          </motion.div>
        )}

        {showMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, scale: 1, backdropFilter: 'blur(10px)' }}
            exit={{ opacity: 0, scale: 0.9, backdropFilter: 'blur(0px)' }}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/40"
            onClick={() => setShowMenu(false)}
          >
            <div 
              className="w-[320px] bg-[#222] border border-white/10 rounded-[40px] p-8 shadow-2xl relative grid grid-cols-3 gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10"
                onClick={() => setShowMenu(false)}
              >
                <X className="w-4 h-4" />
              </button>

              <AccessibilityItem icon={<Rocket className="w-6 h-6 text-orange-500" />} label="Booster" onClick={() => { onOpenApp('booster', 'Nexus Booster'); setShowMenu(false); }} />
              <AccessibilityItem icon={<Camera className="w-6 h-6 text-blue-400" />} label="Screenshot" onClick={handleScreenshot} />
              <AccessibilityItem icon={<Video className={cn("w-6 h-6", recording ? "text-red-500 animate-pulse" : "text-emerald-400")} />} label={recording ? "Stop" : "Record"} onClick={handleScreenRecord} />
              
              <AccessibilityItem 
                icon={webcamEnabled ? <VideoOff className="w-6 h-6 text-red-400" /> : <Monitor className="w-6 h-6 text-purple-400" />} 
                label="Webcam" 
                onClick={() => setWebcamEnabled(!webcamEnabled)} 
              />
              
              <AccessibilityItem icon={<User className="w-6 h-6 text-yellow-400" />} label="Gestures" onClick={() => alert("Custom gestures active")} />
              <AccessibilityItem icon={<Maximize2 className="w-6 h-6 text-gray-400" />} label="Scale" onClick={() => alert("UI Scaling: 100%")} />

              <div className="col-span-3 mt-4 text-center">
                 <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Nexus Accessibility Panel</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Webcam Preview */}
      <AnimatePresence>
        {webcamEnabled && (
          <motion.div
            drag
            initial={{ opacity: 0, scale: 0.8, x: 20, y: 20 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-20 right-8 z-[9999] w-64 aspect-video bg-black rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl group"
          >
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="w-full h-full object-cover grayscale brightness-110"
            />
            <div className="absolute inset-0 bg-blue-500/10 pointer-events-none" />
            <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md">
               <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
               <span className="text-[8px] font-black uppercase text-white tracking-widest">Live Cam</span>
            </div>
            <button 
              onClick={() => setWebcamEnabled(false)}
              className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      
      {recording && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[10001] px-4 py-2 bg-red-600 rounded-full flex items-center gap-2 shadow-lg shadow-red-600/20">
           <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
           <span className="text-xs font-black uppercase text-white tracking-widest">Recording Screen</span>
        </div>
      )}
    </>
  );
}

function AccessibilityItem({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="flex flex-col items-center gap-3 p-4 rounded-3xl transition-colors"
    >
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shadow-lg border border-white/5">
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{label}</span>
    </motion.button>
  );
}
