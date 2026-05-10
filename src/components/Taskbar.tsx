import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutGrid, 
  Globe, 
  Folder, 
  Calculator, 
  FileText, 
  Music, 
  Gamepad2, 
  Settings, 
  Terminal, 
  Chrome, 
  Trash2, 
  Files, 
  Briefcase, 
  Search, 
  Cloud, 
  Rocket,
  ShoppingBag,
  Play,
  Cpu,
  Clock,
  Calendar,
  Youtube,
  Video,
  Facebook,
  Twitch,
  MessageSquare,
  MessageCircle,
  Instagram,
  Library,
  Wallet,
  Zap
} from 'lucide-react';
import { WindowState, AppType } from '../types';
import { cn } from '../lib/utils';

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: string | null;
  onStartClick: (e: React.MouseEvent) => void;
  onWindowClick: (id: string) => void;
  onLongPress: (e: React.PointerEvent, id: string) => void;
  currentTime: Date;
}

const APP_ICONS: Record<string, React.ReactNode> = {
  chrome: <Chrome className="w-5 h-5 text-blue-400" />,
  browser: <Globe className="w-5 h-5 text-white" />,
  google: <Search className="w-5 h-5 text-white" />,
  search: <Search className="w-5 h-5 text-blue-400" />,
  files: <Folder className="w-5 h-5 text-yellow-500" />,
  documents: <Files className="w-5 h-5 text-blue-500" />,
  trash: <Trash2 className="w-5 h-5 text-gray-400" />,
  calculator: <Calculator className="w-5 h-5 text-green-500" />,
  notes: <FileText className="w-5 h-5 text-orange-500" />,
  music: <Music className="w-5 h-5 text-pink-500" />,
  games: <Gamepad2 className="w-5 h-5 text-purple-500" />,
  roblox: <Gamepad2 className="w-5 h-5 text-gray-200" />,
  roblox_studio: <LayoutGrid className="w-5 h-5 text-blue-400" />,
  roblox_beta: <LayoutGrid className="w-5 h-5 text-red-400" />,
  wps_office: <Briefcase className="w-5 h-5 text-blue-500" />,
  settings: <Settings className="w-5 h-5 text-gray-400" />,
  terminal: <Terminal className="w-5 h-5 text-white" />,
  booster: <Rocket className="w-5 h-5 text-orange-500" />,
  app_store: <ShoppingBag className="w-5 h-5 text-pink-400" />,
  google_play: <Play className="w-5 h-5 text-emerald-400" />,
  console: <Cpu className="w-5 h-5 text-gray-300" />,
  clock: <Clock className="w-5 h-5 text-blue-200" />,
  calendar: <Calendar className="w-5 h-5 text-red-400" />,
  youtube: <Youtube className="w-5 h-5 text-red-600" />,
  tiktok: <Video className="w-5 h-5 text-cyan-400" />,
  facebook: <Facebook className="w-5 h-5 text-blue-600" />,
  twitch: <Twitch className="w-5 h-5 text-purple-600" />,
  discord: <MessageSquare className="w-5 h-5 text-indigo-500" />,
  messenger: <MessageCircle className="w-5 h-5 text-blue-500" />,
  instagram: <Instagram className="w-5 h-5 text-pink-600" />,
  bigo_live: <Video className="w-5 h-5 text-yellow-400" />,
  library: <Library className="w-5 h-5 text-amber-600" />,
  geometry_dash: <Zap className="w-5 h-5 text-yellow-500" />,
  gcash: <Wallet className="w-5 h-5 text-blue-500" />,
  maya: <Wallet className="w-5 h-5 text-emerald-500" />,
};

export default function Taskbar({ windows, activeWindowId, onStartClick, onWindowClick, onLongPress, currentTime }: TaskbarProps) {
  const longPressTimer = React.useRef<NodeJS.Timeout | null>(null);

  const handlePointerDown = (e: React.PointerEvent, id: string) => {
    longPressTimer.current = setTimeout(() => {
      onLongPress(e, id);
    }, 500);
  };

  const handlePointerUp = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 h-12 md:h-10 bg-black/60 backdrop-blur-xl border-t border-white/10 flex items-center px-1 md:px-2 z-[9999]">
      <motion.button 
        onClick={onStartClick}
        whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
        whileTap={{ scale: 0.9 }}
        className="p-2 md:p-1.5 mr-1 md:mr-2 rounded-lg transition-colors group focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <LayoutGrid className="w-5 h-5 text-blue-400 group-hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
      </motion.button>

      <div className="flex-1 flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth h-full">
        {windows.map(window => (
          <motion.button
            key={window.id}
            layoutId={window.id}
            onClick={() => onWindowClick(window.id)}
            onPointerDown={(e) => handlePointerDown(e, window.id)}
            onPointerUp={handlePointerUp}
            onContextMenu={(e) => {
              e.preventDefault();
              onLongPress(e as any, window.id);
            }}
            className={cn(
              "flex items-center gap-2 px-2 py-1 rounded-lg transition-all border border-transparent min-w-[40px] md:min-w-[100px] max-w-[160px] shrink-0 focus-visible:bg-white/20 h-[80%]",
              activeWindowId === window.id ? "bg-white/10 border-white/20" : "hover:bg-white/5"
            )}
          >
            <div className="shrink-0">{APP_ICONS[window.type]}</div>
            <span className="text-[10px] text-white truncate font-medium hidden md:block">
              {window.title}
            </span>
            <div className={cn(
              "absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-t-full bg-blue-400 transition-all scale-x-0",
              activeWindowId === window.id && "scale-x-100"
            )} />
          </motion.button>
        ))}
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-1 md:gap-2 text-white/90 text-sm font-medium ml-1 md:ml-2 h-full">
        <div className="hidden sm:flex items-center gap-1 text-white/40 hover:text-white transition-colors cursor-pointer mr-1">
          <Cloud className="w-3 h-3 text-blue-400 animate-pulse" />
          <span className="text-[8px] font-bold uppercase tracking-tighter hidden lg:block">Nexus Sync</span>
        </div>
        <div className="flex flex-col items-end leading-none border-l border-white/10 pl-1 md:pl-2">
          <span className="text-[10px] md:text-xs font-bold tracking-tight">{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          <span className="text-[8px] md:text-[9px] font-black opacity-30 uppercase tracking-widest whitespace-nowrap">
            {currentTime.toLocaleDateString([], { month: 'short', day: 'numeric' })}
          </span>
        </div>
        
        {/* Show Desktop Button */}
        <div 
          className="w-1.5 h-full bg-white/5 hover:bg-white/10 border-l border-white/10 transition-colors cursor-pointer ml-2" 
          title="Show Desktop"
          onClick={() => {
            // Minimize all windows
            windows.forEach(w => {
              if (!w.isMinimized) onWindowClick(w.id);
            });
          }}
        />
      </div>
    </div>
  );
}
