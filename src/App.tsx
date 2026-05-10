/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Monitor, 
  Search, 
  Folder, 
  Calculator as CalculatorIcon, 
  FileText, 
  Music as MusicIcon, 
  Gamepad2, 
  Settings as SettingsIcon, 
  Terminal as TerminalIcon,
  Globe,
  X,
  Minus,
  Square,
  Maximize2,
  Trash2,
  Files,
  Chrome as ChromeIcon,
  Layout,
  Briefcase,
  Rocket,
  ShoppingBag,
  Play,
  Youtube,
  MessageSquare,
  Wallet
} from 'lucide-react';
import { WindowState, AppType } from './types';
import { cn } from './lib/utils';
import AccessibilityOverlay from './components/AccessibilityOverlay';

// Components
import Taskbar from './components/Taskbar';
import DesktopIcon from './components/DesktopIcon';
import Window from './components/Window';
import StartMenu from './components/StartMenu';
import LoginScreen from './components/LoginScreen';
import BootScreen from './components/BootScreen';

// Apps
import Browser from './components/apps/Browser';
import FileManager from './components/apps/FileManager';
import Calculator from './components/apps/Calculator';
import Notes from './components/apps/Notes';
import MusicPlayer from './components/apps/MusicPlayer';
import Games from './components/apps/Games';
import Terminal from './components/apps/Terminal';
import Settings from './components/apps/Settings';
import Roblox from './components/apps/Roblox';
import RobloxStudio from './components/apps/RobloxStudio';
import WPSOffice from './components/apps/WPSOffice';
import PerformanceBoost from './components/apps/PerformanceBoost';

export default function App() {
  const [user, setUser] = useState<{ name: string, email: string } | null>(() => {
    const saved = localStorage.getItem('nexus_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [showAccessibility, setShowAccessibility] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number, y: number, type: 'desktop' | 'taskbar', data?: any } | null>(null);
  const [wallpaper, setWallpaper] = useState('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2074&auto=format&fit=crop');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selection, setSelection] = useState<{ start: { x: number, y: number }, end: { x: number, y: number } } | null>(null);
  const [selectedIcons, setSelectedIcons] = useState<string[]>([]);
  const [isBooting, setIsBooting] = useState(true);
  const [snapPreview, setSnapPreview] = useState<{ x: number | string, y: number | string, width: string, height: string } | null>(null);

  const longPressTimer = React.useRef<NodeJS.Timeout | null>(null);
  const lastTap = React.useRef<number>(0);

  const handleDoubleTap = (e: React.PointerEvent) => {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      setShowAccessibility(true);
    }
    lastTap.current = now;
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (userData: { name: string, email: string }) => {
    setUser(userData);
    localStorage.setItem('nexus_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('nexus_user');
    setWindows([]);
  };

  const openApp = useCallback((type: AppType, title: string) => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const existingWindow = windows.find(w => w.type === type);
    
    if (existingWindow) {
      setActiveWindowId(existingWindow.id);
      setWindows(prev => prev.map(w => 
        w.id === existingWindow.id ? { ...w, isMinimized: false, zIndex: Math.max(...prev.map(win => win.zIndex)) + 1 } : w
      ));
    } else {
      const newId = `win-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const maxZ = windows.length > 0 ? Math.max(...windows.map(w => w.zIndex)) : 10;
      
      // Default sizes based on app type
      let defaultSize = { width: 800, height: 600 };
      if (type === 'calculator') defaultSize = { width: 320, height: 480 };
      if (type === 'notes') defaultSize = { width: 400, height: 500 };
      if (type === 'terminal') defaultSize = { width: 700, height: 400 };
      if (type === 'browser' || type === 'chrome') defaultSize = { width: 1000, height: 700 };

      const newWindow: WindowState = {
        id: newId,
        type,
        title,
        isOpen: true,
        isMaximized: isMobile,
        isMinimized: false,
        zIndex: maxZ + 1,
        size: defaultSize
      };
      setWindows(prev => [...prev, newWindow]);
      setActiveWindowId(newId);
    }
    setIsStartMenuOpen(false);
  }, [windows]);

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const toggleMinimize = (id: string) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, isMinimized: !w.isMinimized } : w
    ));
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const toggleMaximize = (id: string) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
    ));
  };

  const focusWindow = (id: string) => {
    const maxZ = Math.max(...windows.map(w => w.zIndex), 0);
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, zIndex: maxZ + 1, isMinimized: false } : w
    ));
    setActiveWindowId(id);
  };

  if (isBooting) {
    return <BootScreen onBootComplete={() => setIsBooting(false)} />;
  }

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    if (contextMenu) setContextMenu(null);
    if (isStartMenuOpen) setIsStartMenuOpen(false);
    
    const target = e.target as HTMLElement;
    const isIcon = target.closest('.desktop-icon');
    const isDesktop = target.closest('.desktop-surface') && !isIcon;
    
    if (isDesktop) {
      setSelectedIcons([]);
      setSelection({ 
        start: { x: e.clientX, y: e.clientY }, 
        end: { x: e.clientX, y: e.clientY } 
      });
    }

    longPressTimer.current = setTimeout(() => {
      if (!selection) {
        setContextMenu({ x: e.clientX, y: e.clientY, type: 'desktop' });
      }
    }, 500);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (selection) {
      setSelection(prev => prev ? { ...prev, end: { x: e.clientX, y: e.clientY } } : null);
    }
  };

  const handlePointerUp = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
    setSelection(null);
  };

  const handleDrag = (_: any, info: any) => {
    const { x, y } = info.point;
    const threshold = 20;
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    if (y < threshold) {
      setSnapPreview({ x: 0, y: 0, width: '100%', height: 'calc(100vh - var(--taskbar-height))' });
    } else if (x < threshold) {
      setSnapPreview({ x: 0, y: 0, width: '50%', height: 'calc(100vh - var(--taskbar-height))' });
    } else if (x > screenWidth - threshold) {
      setSnapPreview({ x: '50%', y: 0, width: '50%', height: 'calc(100vh - var(--taskbar-height))' });
    } else {
      setSnapPreview(null);
    }
  };

  const handleDragEnd = (id: string, info: any) => {
    const { x, y } = info.point;
    const threshold = 20;
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    if (y < threshold) {
      toggleMaximize(id);
    } else if (x < threshold) {
      setWindows(prev => prev.map(w => w.id === id ? { 
        ...w, 
        isMaximized: false,
        position: { x: 0, y: 0 },
        size: { width: screenWidth / 2, height: screenHeight - 48 }
      } : w));
    } else if (x > screenWidth - threshold) {
      setWindows(prev => prev.map(w => w.id === id ? { 
        ...w, 
        isMaximized: false,
        position: { x: screenWidth / 2, y: 0 },
        size: { width: screenWidth / 2, height: screenHeight - 48 }
      } : w));
    } else {
      setWindows(prev => prev.map(w => w.id === id ? { ...w, position: { x, y } } : w));
    }
    setSnapPreview(null);
  };

  const WALLPAPERS = [
    'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2074&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1614850523296-62c192d13ca0?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1496715976403-7e36dc43f17b?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop'
  ];

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden bg-cover bg-center select-none"
      style={{ backgroundImage: `url(${wallpaper})` }}
      onClick={() => {
        setIsStartMenuOpen(false);
        setContextMenu(null);
      }}
      onPointerDown={(e) => {
        handlePointerDown(e);
        handleDoubleTap(e);
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onContextMenu={(e) => {
        e.preventDefault();
        setContextMenu({ x: e.clientX, y: e.clientY, type: 'desktop' });
      }}
    >
      {/* Snap Preview */}
      <AnimatePresence>
        {snapPreview && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed z-[40] bg-blue-500/20 border-2 border-blue-500/50 backdrop-blur-sm pointer-events-none rounded-xl"
            style={{
              left: snapPreview.x,
              top: snapPreview.y,
              width: snapPreview.width,
              height: snapPreview.height,
            }}
          />
        )}
      </AnimatePresence>

      {/* Selection Lasso */}
      {selection && (
        <div 
          className="fixed z-[9999] border border-blue-500/50 bg-blue-500/10 pointer-events-none"
          style={{
            left: Math.min(selection.start.x, selection.end.x),
            top: Math.min(selection.start.y, selection.end.y),
            width: Math.abs(selection.start.x - selection.end.x),
            height: Math.abs(selection.start.y - selection.end.y),
          }}
        />
      )}

      {/* Desktop Space */}
      <div className={cn(
        "absolute inset-0 p-4 grid desktop-grid grid-flow-row md:grid-flow-col md:grid-cols-none gap-4 content-start items-start w-full md:w-fit transition-all duration-500 desktop-surface",
        contextMenu ? "blur-md scale-105" : "blur-0 scale-100"
      )}>
        <DesktopIcon key="pc" icon={<Monitor className="w-8 h-8 text-blue-300" />} label="This PC" onClick={() => openApp('files', 'This PC')} />
        <DesktopIcon key="store" icon={<ShoppingBag className="w-8 h-8 text-pink-400" />} label="Nexus Store" onClick={() => openApp('app_store', 'Nexus Store')} />
        <DesktopIcon key="play" icon={<Play className="w-8 h-8 text-emerald-400" />} label="Play Store" onClick={() => openApp('google_play', 'Google Play')} />
        <DesktopIcon key="chrome" icon={<ChromeIcon className="w-8 h-8 text-blue-400" />} label="Chrome" onClick={() => openApp('chrome', 'Google Chrome')} />
        <DesktopIcon key="documents" icon={<Files className="w-8 h-8 text-yellow-400" />} label="Documents" onClick={() => openApp('files', 'My Documents')} />
        <DesktopIcon key="youtube" icon={<Youtube className="w-8 h-8 text-red-600" />} label="YouTube" onClick={() => openApp('youtube', 'YouTube')} />
        <DesktopIcon key="discord" icon={<MessageSquare className="w-8 h-8 text-indigo-500" />} label="Discord" onClick={() => openApp('discord', 'Discord')} />
        <DesktopIcon key="roblox" icon={<Layout className="w-8 h-8 text-gray-200" />} label="Roblox" onClick={() => openApp('roblox', 'Roblox Player')} />
        <DesktopIcon key="games" icon={<Gamepad2 className="w-8 h-8 text-purple-400" />} label="Games" onClick={() => openApp('games', 'Nexus Games')} />
        <DesktopIcon key="gcash" icon={<Wallet className="w-8 h-8 text-blue-500" />} label="GCash" onClick={() => openApp('gcash', 'GCash')} />
        <DesktopIcon key="maya" icon={<Wallet className="w-8 h-8 text-emerald-500" />} label="Maya" onClick={() => openApp('maya', 'Maya')} />
        <DesktopIcon key="trash" icon={<Trash2 className="w-8 h-8 text-gray-400" />} label="Recycle Bin" onClick={() => openApp('trash', 'Recycle Bin')} />
      </div>

      {/* Windows Layer */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatePresence>
          {windows.map(window => (
            <Window 
              key={window.id}
              appWindow={window}
              isActive={activeWindowId === window.id}
              onClose={() => closeWindow(window.id)}
              onMinimize={() => toggleMinimize(window.id)}
              onMaximize={() => toggleMaximize(window.id)}
              onFocus={() => focusWindow(window.id)}
              onResize={(id, size) => {
                setWindows(prev => prev.map(w => w.id === id ? { ...w, size } : w));
              }}
              onDrag={(id, info) => handleDrag(id, info)}
              onDragEnd={(id, info) => handleDragEnd(id, info)}
            >
              <AppContent type={window.type} onOpenApp={openApp} />
            </Window>
          ))}
        </AnimatePresence>
      </div>

      {/* Overlays */}
      <AnimatePresence>
        {isStartMenuOpen && (
          <StartMenu 
            onOpenApp={openApp} 
            onClose={() => setIsStartMenuOpen(false)} 
            onLogout={handleLogout}
            user={user}
          />
        )}
      </AnimatePresence>

      {/* Taskbar */}
      <Taskbar 
        windows={windows} 
        activeWindowId={activeWindowId}
        onStartClick={(e) => {
          e.stopPropagation();
          setIsStartMenuOpen(!isStartMenuOpen);
          setContextMenu(null);
        }}
        onWindowClick={(id) => {
          const win = windows.find(w => w.id === id);
          if (win?.isMinimized) {
            toggleMinimize(id);
          }
          focusWindow(id);
        }}
        onLongPress={(e, id) => {
          setContextMenu({ x: e.clientX, y: e.clientY, type: 'taskbar', data: id });
        }}
        currentTime={currentTime}
      />

      <AccessibilityOverlay 
        onOpenApp={openApp} 
        showMenu={showAccessibility} 
        setShowMenu={setShowAccessibility} 
      />

      {/* Context Menu Overlay */}
      <AnimatePresence>
        {contextMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="fixed z-[10000] min-w-[220px] bg-black/60 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-2 overflow-hidden"
            style={{ 
              left: Math.min(contextMenu.x, window.innerWidth - 240), 
              top: Math.min(contextMenu.y, window.innerHeight - 300) 
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {contextMenu.type === 'desktop' ? (
              <div className="space-y-1">
                <div className="px-3 py-2 text-[10px] font-black text-white/40 uppercase tracking-widest">Personalize</div>
                <div className="flex gap-2 px-3 py-2 mb-2">
                  {WALLPAPERS.map((wp, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        setWallpaper(wp);
                        setContextMenu(null);
                      }}
                      className={cn(
                        "w-8 h-8 rounded-full border-2 transition-all overflow-hidden",
                        wallpaper === wp ? "border-blue-500 scale-110 shadow-lg shadow-blue-500/50" : "border-white/10"
                      )}
                    >
                      <img src={wp} className="w-full h-full object-cover" />
                    </motion.button>
                  ))}
                </div>
                <ContextItem label="Add Shortcut" onClick={() => setContextMenu(null)} />
                <ContextItem label="View Settings" onClick={() => { openApp('settings', 'Settings'); setContextMenu(null); }} />
                <div className="h-px bg-white/5 my-1" />
                <ContextItem label="Refresh Desktop" onClick={() => setContextMenu(null)} />
              </div>
            ) : (
              <div className="space-y-1">
                <div className="px-3 py-2 text-[10px] font-black text-white/40 uppercase tracking-widest">Window Options</div>
                <ContextItem label="Pin to Taskbar" onClick={() => setContextMenu(null)} />
                <ContextItem label="Minmize" onClick={() => { toggleMinimize(contextMenu.data); setContextMenu(null); }} />
                <div className="h-px bg-white/5 my-1" />
                <ContextItem 
                  label="Close Window" 
                  danger 
                  onClick={() => { closeWindow(contextMenu.data); setContextMenu(null); }} 
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ContextItem({ label, onClick, danger = false }: { label: string, onClick: () => void, danger?: boolean }) {
  return (
    <motion.button
      whileHover={{ backgroundColor: danger ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 255, 255, 0.05)' }}
      onClick={onClick}
      className={cn(
        "w-full flex items-center px-3 py-2 rounded-lg text-sm font-bold transition-colors text-left",
        danger ? "text-red-400" : "text-white/80"
      )}
    >
      {label}
    </motion.button>
  );
}

function AppContent({ type, onOpenApp }: { type: AppType, onOpenApp: (type: AppType, title: string) => void }) {
  switch (type) {
    case 'browser':
    case 'chrome':
    case 'google':
    case 'search':
      return <Browser />;
    case 'files':
    case 'documents':
    case 'trash':
      return <FileManager />;
    case 'calculator': return <Calculator />;
    case 'notes': return <Notes />;
    case 'music': return <MusicPlayer />;
    case 'games': return <Games onLaunch={() => {}} onOpenApp={onOpenApp} />;
    case 'roblox': return <Roblox />;
    case 'roblox_studio': return <RobloxStudio />;
    case 'roblox_beta': return <Roblox />;
    case 'wps_office': return <WPSOffice />;
    case 'terminal': return <Terminal />;
    case 'settings': return <Settings />;
    case 'booster': return <PerformanceBoost />;
    case 'app_store':
    case 'google_play':
    case 'console':
    case 'clock':
    case 'calendar':
    case 'youtube':
    case 'tiktok':
    case 'facebook':
    case 'twitch':
    case 'discord':
    case 'messenger':
    case 'instagram':
    case 'bigo_live':
    case 'library':
    case 'geometry_dash':
    case 'gcash':
    case 'maya':
      return <GenericAppShell type={type} />;
    default: return <div className="p-4 text-white">App "{type}" Coming Soon</div>;
  }
}

function GenericAppShell({ type }: { type: string }) {
  const titles: Record<string, string> = {
    app_store: 'Nexus Store',
    google_play: 'Google Play',
    console: 'System Console',
    clock: 'System Clock',
    calendar: 'Social Calendar',
    youtube: 'YouTube',
    tiktok: 'TikTok',
    facebook: 'Facebook',
    twitch: 'Twitch',
    discord: 'Discord',
    messenger: 'Messenger',
    instagram: 'Instagram',
    bigo_live: 'BIGO Live',
    library: 'Media Library',
    geometry_dash: 'Geometry Dash',
    gcash: 'GCash',
    maya: 'Maya'
  };

  const colors: Record<string, string> = {
    app_store: 'from-pink-500 to-rose-600',
    google_play: 'from-emerald-500 to-teal-600',
    youtube: 'from-red-600 to-red-700',
    facebook: 'from-blue-600 to-indigo-700',
    discord: 'from-indigo-500 to-purple-600',
    gcash: 'from-blue-500 to-cyan-600',
    maya: 'from-emerald-400 to-green-600'
  };

  return (
    <div className="h-full w-full bg-[#0a0a0a] flex flex-col items-center justify-center p-8 text-center">
      <div className={cn(
        "w-24 h-24 rounded-3xl mb-6 flex items-center justify-center bg-gradient-to-br shadow-2xl",
        colors[type] || "from-gray-700 to-gray-900 border border-white/10"
      )}>
        <Globe className="w-12 h-12 text-white/20 animate-pulse" />
      </div>
      <h2 className="text-3xl font-black italic tracking-tighter text-white mb-2 uppercase">{titles[type] || type}</h2>
      <p className="text-white/40 text-sm font-medium max-w-xs">
        {type.includes('gcash') || type.includes('maya') 
          ? "Secure fintech gateway active. Virtual transaction environment isolated."
          : "Connecting to virtualized service endpoints. Please wait while the cloud environment scales."}
      </p>
      <div className="mt-8 flex gap-2">
         {[1,2,3].map(i => <div key={i} className="w-2 h-2 rounded-full bg-white/10 animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />)}
      </div>
    </div>
  );
}


