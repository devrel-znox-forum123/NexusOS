import React from 'react';
import { motion } from 'motion/react';

interface DesktopIconProps {
  key?: React.Key;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

export default function DesktopIcon({ icon, label, onClick }: DesktopIconProps) {
  return (
    <motion.div 
      drag
      dragMomentum={false}
      dragElastic={0.1}
      className="flex flex-col items-center justify-start p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer w-[var(--desktop-icon-size)] h-[var(--desktop-icon-size)] group outline-none focus-visible:bg-white/20 focus-visible:ring-2 focus-visible:ring-blue-500 z-10 desktop-icon"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95, cursor: 'grabbing' }}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick();
        }
      }}
      onDoubleClick={onClick}
      onClick={(e) => {
        // Handle single click if browser doesn't support double click well or for mobile
        if (e.detail === 1) {
          // Could just use single click for simplicity on web
          onClick();
        }
      }}
    >
      <div className="p-2 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10 group-hover:border-white/20 transition-all shadow-lg">
        {icon}
      </div>
      <span className="mt-1 text-[10px] text-white text-center font-medium drop-shadow-md px-1 py-0.5 rounded group-hover:bg-black/20 break-all line-clamp-2 max-w-full leading-tight">
        {label}
      </span>
    </motion.div>
  );
}
