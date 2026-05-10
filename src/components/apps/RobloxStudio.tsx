import React, { useState } from 'react';
import { 
  Play, 
  Square, 
  Box, 
  Layout, 
  FileCode, 
  Folder, 
  Settings, 
  Search, 
  ChevronRight, 
  ChevronDown,
  Layers,
  Database,
  Palette,
  MousePointer2,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

export default function RobloxStudio() {
  const [activeTab, setActiveTab] = useState('Workspace');
  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedNode, setSelectedNode] = useState('Baseplate');

  const explorerItems = [
    { name: 'Workspace', icon: <Box className="w-3 h-3 text-blue-400" />, children: ['Camera', 'Terrain', 'Baseplate', 'SpawnLocation'] },
    { name: 'Players', icon: <Layers className="w-3 h-3 text-purple-400" /> },
    { name: 'Lighting', icon: <Palette className="w-3 h-3 text-yellow-400" /> },
    { name: 'ReplicatedStorage', icon: <Database className="w-3 h-3 text-orange-400" /> },
    { name: 'ServerStorage', icon: <Database className="w-3 h-3 text-red-400" /> },
    { name: 'StarterGui', icon: <Layout className="w-3 h-3 text-emerald-400" /> },
  ];

  return (
    <div className="h-full bg-[#2d2d2d] flex flex-col text-[#cccccc] font-sans selection:bg-blue-600/30 overflow-hidden">
      {/* Menu Bar */}
      <div className="bg-[#1e1e1e] px-2 py-1 flex items-center gap-1 text-[11px] border-b border-black/40">
        <div className="w-6 h-6 flex items-center justify-center mr-2">
           <div className="w-4 h-4 bg-white rounded-sm flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-black rounded-[1px]" />
           </div>
        </div>
        {['FILE', 'HOME', 'MODEL', 'AVATAR', 'TEST', 'VIEW', 'PLUGINS'].map((item) => (
          <button key={item} className="px-3 py-1 hover:bg-white/5 rounded transition-colors font-bold tracking-tight text-[#999] hover:text-white uppercase">
            {item}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2 pr-2">
           <div className="text-[10px] text-white/20 font-bold">NEXUS_PROJECT_ALPHA</div>
           <button className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-0.5 rounded text-[10px] font-bold shadow-lg shadow-blue-600/20">PUBLISH</button>
        </div>
      </div>

      {/* Ribbon / Toolbar */}
      <div className="bg-[#222222] p-2 flex items-center gap-6 border-b border-black/40 shadow-inner">
         <div className="flex items-center gap-1">
            <ToolbarButton 
              icon={<Play className={cn("w-5 h-5", isSimulating ? "text-emerald-500" : "text-emerald-400")} />} 
              label="Play" 
              active={isSimulating}
              onClick={() => setIsSimulating(!isSimulating)}
            />
            <ToolbarButton icon={<Square className="w-5 h-5 text-red-500" />} label="Stop" disabled={!isSimulating} onClick={() => setIsSimulating(false)} />
         </div>
         <div className="w-px h-10 bg-white/5" />
         <div className="flex items-center gap-1">
            <ToolbarButton icon={<MousePointer2 className="w-5 h-5" />} label="Select" active />
            <ToolbarButton icon={<Maximize2 className="w-5 h-5" />} label="Move" />
            <ToolbarButton icon={<Palette className="w-5 h-5" />} label="Material" />
            <ToolbarButton icon={<Box className="w-5 h-5" />} label="Part" />
         </div>
         <div className="w-px h-10 bg-white/5" />
         <div className="flex items-center gap-1">
            <ToolbarButton icon={<Settings className="w-5 h-5" />} label="Settings" />
            <ToolbarButton icon={<FileCode className="w-5 h-5 text-blue-400" />} label="Script" />
         </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Explorer */}
        <div className="w-64 bg-[#232323] border-r border-black/40 flex flex-col">
           <div className="p-2 border-b border-black/20 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Explorer</span>
              <Search className="w-3 h-3 text-white/20" />
           </div>
           <div className="flex-1 overflow-auto p-1 py-2">
              {explorerItems.map((item) => (
                <div key={item.name} className="mb-1">
                  <motion.div 
                    whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                    className={cn(
                      "flex items-center gap-2 px-2 py-1 rounded cursor-pointer group",
                      selectedNode === item.name ? "bg-blue-600/20 text-white" : "text-[#aaa] hover:text-white"
                    )}
                    onClick={() => setSelectedNode(item.name)}
                  >
                    <ChevronDown className="w-3 h-3 opacity-40" />
                    {item.icon}
                    <span className="text-[11px] font-medium">{item.name}</span>
                  </motion.div>
                  {item.children && (
                    <div className="ml-6 space-y-0.5 mt-0.5">
                      {item.children.map(child => (
                        <motion.div 
                          key={child}
                          whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                          onClick={() => setSelectedNode(child)}
                          className={cn(
                            "flex items-center gap-2 px-2 py-0.5 rounded cursor-pointer",
                            selectedNode === child ? "bg-blue-600/20 text-white" : "text-[#888] hover:text-[#bbb]"
                          )}
                        >
                          <Box className="w-2.5 h-2.5 opacity-40 text-blue-400" />
                          <span className="text-[11px]">{child}</span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
           </div>
        </div>

        {/* Center: Viewport / Script Editor */}
        <div className="flex-1 flex flex-col relative bg-[#1a1a1a]">
           <div className="flex bg-[#252525] border-b border-black/40 h-8">
              <div className="flex items-center gap-2 px-4 bg-[#2d2d2d] border-r border-black/40 text-[11px] text-white">
                 <Box className="w-3 h-3 text-blue-400" />
                 Baseplate
                 <button className="ml-2 opacity-40 hover:opacity-100 transition-opacity">×</button>
              </div>
              <div className="flex items-center gap-2 px-4 hover:bg-white/5 border-r border-black/20 text-[11px] cursor-pointer">
                 <FileCode className="w-3 h-3 text-blue-400" />
                 MainScript.lua
                 <button className="ml-2 opacity-40">×</button>
              </div>
           </div>
           
           <div className="flex-1 overflow-hidden relative">
              {/* Grid Background simulating a 3D engine */}
              <div className="absolute inset-0 bg-[#3c3c3c]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              
              {/* Central Project Card */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <AnimatePresence mode="wait">
                    {isSimulating ? (
                      <motion.div 
                        key="sim"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 1.1, opacity: 0 }}
                        className="flex flex-col items-center gap-4"
                      >
                         <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center animate-pulse border-2 border-emerald-500/50">
                            <Play className="w-10 h-10 text-emerald-400 fill-current" />
                         </div>
                         <div className="px-6 py-2 bg-black/60 backdrop-blur-md rounded-full border border-white/5 text-sm font-bold text-white shadow-2xl">
                            SIMULATING ENGINE...
                         </div>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center"
                      >
                         <div className="w-32 h-1 bg-blue-500/20 rounded-full mx-auto mb-8 overflow-hidden shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                            <motion.div 
                              animate={{ x: [-128, 128] }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                              className="w-full h-full bg-blue-500"
                            />
                         </div>
                         <h2 className="text-3xl font-[900] tracking-tighter italic text-white/10 select-none">ROBLOX STUDIO VIRTUAL</h2>
                      </motion.div>
                    )}
                 </AnimatePresence>
              </div>

              {/* Viewport Gizmos e.g. axis indicator */}
              <div className="absolute bottom-6 left-6 w-20 h-20 pointer-events-none opacity-20">
                 <div className="relative w-full h-full">
                    <div className="absolute left-1/2 bottom-0 w-0.5 h-full bg-emerald-400 origin-bottom" />
                    <div className="absolute left-0 bottom-1/2 w-full h-0.5 bg-red-400 origin-left" />
                    <div className="absolute left-1/2 bottom-1/2 w-8 h-8 rounded-full border border-white/10" />
                 </div>
              </div>
           </div>

           {/* Output / Console Panel */}
           <div className="h-32 bg-[#1e1e1e] border-t border-black/40 flex flex-col">
              <div className="p-1 px-3 bg-[#252525] border-b border-black/20 text-[9px] font-bold uppercase tracking-widest text-white/40 flex items-center justify-between">
                 <span>Output / Console</span>
                 <button className="hover:text-white transition-colors">Clear</button>
              </div>
              <div className="flex-1 overflow-auto p-2 font-mono text-[10px] space-y-1">
                 <div className="text-blue-400">14:02:29.102 - Roblox Studio Beta v5.0 initialized</div>
                 <div className="text-gray-500">14:02:29.412 - Connection to Nexus cloud established</div>
                 {isSimulating && (
                   <div className="text-emerald-400 animate-pulse">14:02:45.922 - Simulation started. FPS: 60, Ping: 1ms</div>
                 )}
              </div>
           </div>
        </div>

        {/* Right Panel: Properties */}
        <div className="w-64 bg-[#232323] border-l border-black/40 flex flex-col">
           <div className="p-2 border-b border-black/20">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Properties - {selectedNode}</span>
           </div>
           <div className="flex-1 overflow-auto divide-y divide-black/20">
              <PropertyItem label="Name" value={selectedNode} />
              <PropertyItem label="Parent" value="Workspace" />
              <PropertyItem label="Locked" value="True" />
              <PropertyItem label="Transparency" value="0" />
              <PropertyItem label="Reflectance" value="0.1" />
              <div className="p-2 px-3 text-[10px] font-bold uppercase tracking-tighter text-white/20 mt-4">Data</div>
              <PropertyItem label="Archivable" value="True" />
              <PropertyItem label="Source" value="Cloud" />
           </div>
        </div>
      </div>
      
      {/* Footer / Status */}
      <div className="bg-[#1e1e1e] border-t border-black/40 h-6 px-4 flex items-center justify-between text-[10px] font-medium text-white/20">
         <div className="flex gap-4">
            <span>GRID: 1 STUDS</span>
            <span>COLLISIONS: OFF</span>
         </div>
         <div className="flex gap-4">
            <span className="text-emerald-500/40">● LIVE CONNECTION</span>
            <span>CPU: 4%</span>
         </div>
      </div>
    </div>
  );
}

function ToolbarButton({ icon, label, active = false, disabled = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, disabled?: boolean, onClick?: () => void }) {
  return (
    <motion.button
      whileHover={!disabled ? { backgroundColor: 'rgba(255,255,255,0.05)' } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 p-2 rounded-lg transition-all w-16",
        active ? "bg-blue-600/20 text-white border border-blue-600/30" : "text-[#777] hover:text-[#ccc]",
        disabled && "opacity-20 cursor-not-allowed"
      )}
    >
      {icon}
      <span className="text-[9px] font-bold uppercase tracking-tighter">{label}</span>
    </motion.button>
  );
}

function PropertyItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex items-center text-[11px] group">
       <div className="w-1/2 p-1 px-3 text-[#777] border-r border-black/10 group-hover:bg-white/5 transition-colors">{label}</div>
       <div className="w-1/2 p-1 px-3 text-[#eee] group-hover:bg-white/5 transition-colors">{value}</div>
    </div>
  );
}
