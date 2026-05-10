import React from 'react';
import { motion } from 'motion/react';
import { 
  Globe, 
  Folder, 
  Calculator, 
  FileText, 
  Music, 
  Gamepad2, 
  Settings, 
  Terminal,
  Search,
  User,
  Power,
  Layout,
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
  Zap,
  Wallet
} from 'lucide-react';
import { AppType } from '../types';

interface StartMenuProps {
  onOpenApp: (type: AppType, title: string) => void;
  onClose: () => void;
  onLogout: () => void;
  user: { name: string, email: string };
}

const APPS = [
  { type: 'chrome' as AppType, name: 'Chrome', icon: <Globe className="w-5 h-5 text-blue-400" /> },
  { type: 'google' as AppType, name: 'Google', icon: <Search className="w-5 h-5 text-white" /> },
  { type: 'files' as AppType, name: 'Files', icon: <Folder className="w-5 h-5 text-yellow-500" /> },
  { type: 'app_store' as AppType, name: 'Nexus Store', icon: <ShoppingBag className="w-5 h-5 text-pink-400" /> },
  { type: 'google_play' as AppType, name: 'Google Play', icon: <Play className="w-5 h-5 text-emerald-400" /> },
  { type: 'wps_office' as AppType, name: 'WPS Writer', icon: <FileText className="w-5 h-5 text-blue-600" /> },
  { type: 'music' as AppType, name: 'Music', icon: <Music className="w-5 h-5 text-pink-500" /> },
  { type: 'games' as AppType, name: 'Nexus Games', icon: <Gamepad2 className="w-5 h-5 text-purple-500" /> },
  { type: 'calculator' as AppType, name: 'Calculator', icon: <Calculator className="w-5 h-5 text-green-500" /> },
  { type: 'notes' as AppType, name: 'Notes', icon: <FileText className="w-5 h-5 text-orange-500" /> },
  { type: 'terminal' as AppType, name: 'Terminal', icon: <Terminal className="w-5 h-5 text-gray-200" /> },
  { type: 'settings' as AppType, name: 'Settings', icon: <Settings className="w-5 h-5 text-gray-400" /> },
];

const SOCIAL_APPS = [
  { type: 'youtube' as AppType, name: 'YouTube', icon: <Youtube className="w-5 h-5 text-red-600" /> },
  { type: 'tiktok' as AppType, name: 'TikTok', icon: <Video className="w-5 h-5 text-cyan-400" /> },
  { type: 'facebook' as AppType, name: 'Facebook', icon: <Facebook className="w-5 h-5 text-blue-600" /> },
  { type: 'twitch' as AppType, name: 'Twitch', icon: <Twitch className="w-5 h-5 text-purple-600" /> },
  { type: 'discord' as AppType, name: 'Discord', icon: <MessageSquare className="w-5 h-5 text-indigo-500" /> },
  { type: 'instagram' as AppType, name: 'Instagram', icon: <Instagram className="w-5 h-5 text-pink-600" /> },
  { type: 'messenger' as AppType, name: 'Messenger', icon: <MessageCircle className="w-5 h-5 text-blue-500" /> },
  { type: 'bigo_live' as AppType, name: 'BIGO Live', icon: <Video className="w-5 h-5 text-yellow-500" /> },
  { type: 'gcash' as AppType, name: 'GCash', icon: <Wallet className="w-5 h-5 text-blue-500" /> },
  { type: 'maya' as AppType, name: 'Maya', icon: <Wallet className="w-5 h-5 text-emerald-500" /> },
];

export default function StartMenu({ onOpenApp, onClose, onLogout, user }: StartMenuProps) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 20, opacity: 0 }}
      className="absolute bottom-14 left-1/2 -translate-x-1/2 w-[520px] max-w-[95vw] bg-black/70 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-2xl z-[9998] overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="p-6 overflow-y-auto max-h-[70vh] no-scrollbar">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input 
            type="text" 
            placeholder="Search for apps, settings, and documents"
            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-white text-sm outline-none focus:bg-white/10 focus:border-white/20 transition-all"
            autoFocus
          />
        </div>

        {/* Pinned Apps */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-semibold text-white">Productivity</span>
            <button className="text-[10px] text-white/60 hover:text-white transition-colors bg-white/5 px-1.5 py-0.5 rounded">All apps &gt;</button>
          </div>
          <div className="grid grid-cols-6 gap-1">
            {APPS.map(app => (
              <motion.button
                key={app.type}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  onOpenApp(app.type, app.name);
                  onClose();
                }}
                className="flex flex-col items-center gap-2 p-2 rounded-xl transition-all group"
              >
                <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-white/10 group-active:scale-95 transition-all">
                  {app.icon}
                </div>
                <span className="text-[10px] text-white/90 text-center truncate w-full">{app.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Social & Fintech */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-semibold text-white">Social & Wallet</span>
          </div>
          <div className="grid grid-cols-6 gap-1">
            {SOCIAL_APPS.map(app => (
              <motion.button
                key={app.type}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  onOpenApp(app.type, app.name);
                  onClose();
                }}
                className="flex flex-col items-center gap-2 p-2 rounded-xl transition-all group"
              >
                <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-white/10 group-active:scale-95 transition-all">
                  {app.icon}
                </div>
                <span className="text-[10px] text-white/90 text-center truncate w-full">{app.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Recommended / Recent */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-semibold text-white">Recommended</span>
          </div>
          <div className="grid grid-cols-2 gap-2 px-1">
            <motion.div 
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.05)' }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 p-1.5 rounded-lg cursor-pointer"
            >
              <div className="w-7 h-7 rounded bg-blue-500/20 flex items-center justify-center">
                <FileText className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-white font-medium">Project Plan.docx</span>
                <span className="text-[9px] text-white/40">Recently opened</span>
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.05)' }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 p-2 rounded-lg cursor-pointer"
            >
              <div className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center">
                <Gamepad2 className="w-4 h-4 text-purple-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-white font-medium">Roblox Studio</span>
                <span className="text-[10px] text-white/40">Created 2m ago</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white/5 p-3 flex items-center justify-between border-t border-white/5">
        <motion.div 
          whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.05)' }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-1.5 py-1 rounded-lg cursor-pointer transition-colors"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-[10px] text-white uppercase shadow-lg shadow-blue-500/20">
            {user.name.charAt(0)}
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[10px] text-white font-medium truncate max-w-[100px]">{user.name}</span>
            <span className="text-[9px] text-white/40">{user.email}</span>
          </div>
        </motion.div>
        <motion.button 
          onClick={onLogout}
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(239, 68, 68, 0.2)' }}
          whileTap={{ scale: 0.9 }}
          className="p-1.5 rounded-lg transition-colors text-white/60 hover:text-red-400 flex items-center gap-2 group"
        >
          <span className="text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Sign Out</span>
          <Power className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}
