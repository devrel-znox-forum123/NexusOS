import React from 'react';
import { Laptop, Palette, Shield, Wifi, Bell, Info } from 'lucide-react';
import { motion } from 'motion/react';

export default function Settings() {
  return (
    <div className="flex h-full bg-[#1e1e1e] text-white font-sans selection:bg-blue-500/30">
      {/* Sidebar */}
      <div className="w-64 bg-black/20 border-r border-white/5 p-4 py-8">
        <h2 className="text-xl font-bold mb-8 px-4">Settings</h2>
        <div className="space-y-1">
          <NavItem icon={<Laptop className="w-4 h-4" />} label="System" active />
          <NavItem icon={<Palette className="w-4 h-4" />} label="Personalization" />
          <NavItem icon={<Bell className="w-4 h-4" />} label="Notifications" />
          <NavItem icon={<Wifi className="w-4 h-4" />} label="Network" />
          <NavItem icon={<Shield className="w-4 h-4" />} label="Privacy & Security" />
          <NavItem icon={<NavItem icon={<Info className="w-4 h-4" />} label="About" iconOnly />} label="About" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-10 overflow-auto scrollbar-hide">
        <div className="max-w-3xl">
          <h3 className="text-2xl font-bold mb-8 tracking-tight">System Information</h3>
          
          <div className="grid gap-4">
            <SettingsCard 
              title="NexusOS Version" 
              value="v1.0.0 (Stable Build)" 
              description="NexusOS is powered by React and Gemini AI."
            />
            {/* Gestures Info Card */}
            <motion.div 
              whileHover={{ y: -3, backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
              className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-3xl transition-colors shadow-lg shadow-emerald-500/5"
            >
              <div className="text-[10px] text-emerald-400 uppercase tracking-widest font-black mb-3">Gesture & Snap Guide</div>
              <div className="space-y-3">
                <GestureItem label="Maximize" action="Drag to top Edge" />
                <GestureItem label="Tile Left/Right" action="Drag to Side Edge" />
                <GestureItem label="Snap Menu" action="Hover Maximize Button" />
                <GestureItem label="Multi-Select" action="Lasso Drag on Desktop" />
              </div>
            </motion.div>

            <SettingsCard 
              title="Processor" 
              value="Virtual Quantum Engine" 
              description="Optimized for web-based compute."
            />
            <SettingsCard 
              title="Storage" 
              value="Unlimited Virtual Storage" 
              description="Dynamic cloud-synced file system."
            />
            <SettingsCard 
              title="Identity" 
              value="Nexus Architect" 
              description="Authenticated via System Secure Core."
            />
          </div>

          <div className="mt-12">
             <h3 className="text-lg font-semibold mb-4 text-white/40 tracking-tight">System Actions</h3>
             <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden divide-y divide-white/5 shadow-2xl shadow-black/40">
                <motion.button 
                  whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                  className="w-full flex items-center justify-between p-5 transition-colors text-left group"
                >
                  <div>
                    <div className="text-sm font-bold group-hover:text-blue-400 transition-colors">Check for updates</div>
                    <div className="text-[11px] text-white/40">Last checked: Just now</div>
                  </div>
                  <div className="text-[10px] bg-blue-600 px-3 py-1 rounded-full font-black uppercase tracking-widest text-white shadow-lg shadow-blue-600/40">Latest</div>
                </motion.button>
                <motion.button 
                  whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
                  className="w-full flex items-center justify-between p-5 transition-colors text-left group"
                >
                   <div>
                    <div className="text-sm font-bold text-red-500/80 group-hover:text-red-500 transition-colors">Factory Reset</div>
                    <div className="text-[11px] text-white/40">Wipe all local and cloud data permanently</div>
                  </div>
                </motion.button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false, iconOnly = false }: { icon: React.ReactNode, label: string, active?: boolean, iconOnly?: boolean }) {
  if (iconOnly) return icon as any;
  return (
    <motion.button 
      whileHover={{ scale: 1.02, backgroundColor: active ? undefined : 'rgba(255, 255, 255, 0.03)' }}
      whileTap={{ scale: 0.98 }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
        active ? 'bg-white/10 text-white shadow-xl shadow-black/20' : 'text-white/40 hover:text-white/80'
      }`}
    >
      {icon}
      {label}
    </motion.button>
  );
}

function GestureItem({ label, action }: { label: string, action: string }) {
  return (
    <div className="flex items-center justify-between text-[11px]">
      <span className="text-white font-bold">{label}</span>
      <span className="text-white/40 italic">{action}</span>
    </div>
  );
}

function SettingsCard({ title, value, description }: { title: string, value: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -3, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
      className="bg-white/5 border border-white/5 p-6 rounded-3xl transition-colors shadow-lg"
    >
      <div className="text-[10px] text-white/30 uppercase tracking-widest font-black mb-2">{title}</div>
      <div className="text-lg font-bold mb-1 tracking-tight text-white/90">{value}</div>
      <div className="text-[11px] text-white/40 font-medium">{description}</div>
    </motion.div>
  );
}
