import React, { useRef, useState, useEffect } from 'react';
import { motion, useDragControls, AnimatePresence } from 'motion/react';
import { X, Minus, Square, Maximize2 } from 'lucide-react';
import { WindowState } from '../types';
import { cn } from '../lib/utils';

interface WindowProps {
  key?: React.Key;
  appWindow: WindowState;
  isActive: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  children: React.ReactNode;
  onResize?: (id: string, size: { width: number, height: number }) => void;
  onDrag?: (id: string, info: any) => void;
  onDragEnd?: (id: string, info: any) => void;
}

export default function Window({ 
  appWindow, 
  isActive, 
  onClose, 
  onMinimize, 
  onMaximize, 
  onFocus, 
  children,
  onResize,
  onDrag,
  onDragEnd
}: WindowProps) {
  const controls = useDragControls();
  const windowRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(appWindow.size || { width: 800, height: 500 });
  const [showSnapLayouts, setShowSnapLayouts] = useState(false);

  useEffect(() => {
    if (appWindow.size) setSize(appWindow.size);
  }, [appWindow.size]);

  const handleResize = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    const startX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const startY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const startWidth = size.width;
    const startHeight = size.height;

    const onMouseMove = (moveEvent: MouseEvent | TouchEvent) => {
      const currentX = 'touches' in moveEvent ? moveEvent.touches[0].clientX : moveEvent.clientX;
      const currentY = 'touches' in moveEvent ? moveEvent.touches[0].clientY : moveEvent.clientY;
      
      const newWidth = Math.max(300, startWidth + (currentX - startX));
      const newHeight = Math.max(200, startHeight + (currentY - startY));
      
      setSize({ width: newWidth, height: newHeight });
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('touchmove', onMouseMove);
      document.removeEventListener('touchend', onMouseUp);
      if (onResize) onResize(appWindow.id, size);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('touchmove', onMouseMove, { passive: false });
    document.addEventListener('touchend', onMouseUp);
  };

  if (appWindow.isMinimized) return null;

  return (
    <motion.div
      ref={windowRef}
      initial={{ scale: 0.95, opacity: 0, y: 20 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        y: 0,
        ...(appWindow.isMaximized ? {
          x: 0,
          y: 0,
          width: '100vw',
          height: 'calc(100vh - var(--taskbar-height))',
          borderRadius: 0
        } : {
          x: appWindow.position?.x ?? 80,
          y: appWindow.position?.y ?? 80,
          width: size.width,
          height: size.height,
          borderRadius: '16px'
        })
      }}
      exit={{ scale: 0.95, opacity: 0, y: 20 }}
      drag={!appWindow.isMaximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      onDragEnd={(_, info) => {
        if (onDragEnd) {
          onDragEnd(appWindow.id, { x: info.point.x, y: info.point.y });
        }
      }}
      onPointerDown={onFocus}
      className={cn(
        "absolute top-0 left-0 pointer-events-auto bg-[#0c0c0e]/85 backdrop-blur-2xl border flex flex-col overflow-hidden shadow-2xl ring-1 ring-white/5",
        isActive ? "border-white/20 shadow-[0_30px_60px_-12px_rgba(0,0,0,0.8)]" : "border-white/10 opacity-90"
      )}
      style={{ 
        zIndex: appWindow.zIndex,
      }}
    >
      {/* Title Bar */}
      <div 
        className={cn(
          "h-10 md:h-8 flex items-center justify-between px-3 md:px-4 bg-white/5 border-b border-white/5 shrink-0 select-none cursor-default",
          isActive ? "bg-white/10" : ""
        )}
        onPointerDown={(e) => controls.start(e)}
        onDoubleClick={onMaximize}
      >
        <div className="flex items-center gap-2 md:gap-3">
          <div className="flex items-center gap-1 md:gap-1.5 mr-1 md:mr-2">
             <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors cursor-pointer" onClick={onClose} />
             <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors cursor-pointer" onClick={onMinimize} />
             <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-green-500/80 hover:bg-green-500 transition-colors cursor-pointer" onClick={onMaximize} />
          </div>
          <span className="text-[10px] md:text-[11px] text-white/50 font-black uppercase tracking-[0.1em] md:tracking-[0.15em] truncate">
            {appWindow.title}
          </span>
        </div>
        
        <div className="flex items-center gap-0.5 md:gap-1">
          <div className="relative">
            <motion.button 
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
              onMouseEnter={() => setShowSnapLayouts(true)}
              onMouseLeave={() => setShowSnapLayouts(false)}
              onClick={(e) => { e.stopPropagation(); onMaximize(); }}
              className="p-1.5 md:p-2 rounded-lg transition-colors text-white/40 hover:text-white"
            >
              {appWindow.isMaximized ? <Square className="w-3 md:w-3.5 h-3 md:h-3.5" /> : <Maximize2 className="w-3.5 md:w-4 h-3.5 md:h-4" />}
            </motion.button>
            <AnimatePresence>
              {showSnapLayouts && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  onMouseEnter={() => setShowSnapLayouts(true)}
                  onMouseLeave={() => setShowSnapLayouts(false)}
                  className="absolute top-full right-0 mt-2 p-3 bg-[#1a1a1e] border border-white/10 rounded-2xl shadow-2xl backdrop-blur-2xl z-[100] w-48"
                >
                  <div className="text-[10px] font-black uppercase text-white/20 tracking-widest mb-3 px-1">Snap Layouts</div>
                  <div className="grid grid-cols-2 gap-2">
                    <SnapOption label="Split Left" onClick={() => onResize?.(appWindow.id, { width: window.innerWidth / 2, height: window.innerHeight - 48 })} />
                    <SnapOption label="Split Right" onClick={() => onResize?.(appWindow.id, { width: window.innerWidth / 2, height: window.innerHeight - 48 })} />
                    <SnapOption label="Center" onClick={() => onResize?.(appWindow.id, { width: Math.min(1000, window.innerWidth - 100), height: Math.min(700, window.innerHeight - 150) })} />
                    <SnapOption label="Full" onClick={onMaximize} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <motion.button 
            whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#f87171' }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="p-1.5 md:p-2 rounded-lg transition-colors text-white/40 hover:text-white"
          >
            <X className="w-3.5 md:w-4 h-3.5 md:h-4" />
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto relative rounded-b-2xl">
        {children}
      </div>

      {/* Resize Handle */}
      {!appWindow.isMaximized && (
        <div 
          className="absolute bottom-0 right-0 w-6 h-6 cursor-nwse-resize z-50 flex items-end justify-end p-1 group"
          onMouseDown={handleResize}
          onTouchStart={handleResize}
        >
          <div className="w-2 h-2 border-r-2 border-b-2 border-white/20 group-hover:border-white/50 transition-colors rounded-br-sm" />
        </div>
      )}
    </motion.div>
  );
}

function SnapOption({ label, onClick }: { label: string, onClick: () => void }) {
  return (
    <button 
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className="group relative h-16 bg-white/5 hover:bg-white/10 rounded-lg transition-all border border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-[8px] font-black uppercase text-white/40">{label}</span>
      </div>
      <div className="absolute inset-2 border border-white/10 rounded-sm" />
    </button>
  );
}
