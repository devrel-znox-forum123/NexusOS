import React, { useState, useRef } from 'react';
import { 
  Folder, 
  File, 
  ChevronRight, 
  Search, 
  HardDrive, 
  Clock, 
  Star, 
  Trash2, 
  Upload, 
  Cloud, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  FileText,
  MoreVertical,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file' | 'image' | 'video';
  size: string;
  category: 'documents' | 'photos' | 'videos' | 'downloads' | 'cloud';
}

export default function FileManager() {
  const [currentPath, setCurrentPath] = useState(['Home']);
  const [files, setFiles] = useState<FileItem[]>([
    { id: '1', name: 'Documents', type: 'folder', size: '--', category: 'documents' },
    { id: '2', name: 'Pictures', type: 'folder', size: '--', category: 'photos' },
    { id: '3', name: 'Music', type: 'folder', size: '--', category: 'videos' },
    { id: '4', name: 'Nexus_Intro.mp4', type: 'video', size: '124 MB', category: 'videos' },
    { id: '5', name: 'Manifesto.pdf', type: 'file', size: '1.2 MB', category: 'documents' },
    { id: '6', name: 'Landscape.png', type: 'image', size: '4.5 MB', category: 'photos' },
    { id: '7', name: 'Cloud_Backup_01.zip', type: 'file', size: '2 GB', category: 'cloud' },
  ]);
  const [isSyncing, setIsSyncing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsSyncing(true);
    
    // Simulate upload delay
    setTimeout(() => {
      const newFile: FileItem = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type.startsWith('image/') ? 'image' : file.type.startsWith('video/') ? 'video' : 'file',
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        category: 'downloads'
      };
      setFiles(prev => [newFile, ...prev]);
      setIsSyncing(false);
    }, 2000);
  };

  const getIcon = (item: FileItem) => {
    if (item.type === 'folder') return <Folder className="w-10 h-10 text-yellow-500 fill-current" />;
    if (item.type === 'image') return <ImageIcon className="w-10 h-10 text-blue-400" />;
    if (item.type === 'video') return <VideoIcon className="w-10 h-10 text-purple-400" />;
    return <FileText className="w-10 h-10 text-gray-400" />;
  };

  return (
    <div className="flex h-full bg-[#f8f9fa] text-gray-800 select-none">
      <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
      
      {/* Sidebar */}
      <div className="w-56 bg-[#f1f3f4] border-r border-gray-200 p-4 flex flex-col">
        <div className="space-y-1 mb-8">
          <SidebarItem icon={<Clock className="w-4 h-4" />} label="Recent" />
          <SidebarItem icon={<Star className="w-4 h-4" />} label="Starred" />
          <SidebarItem icon={<Trash2 className="w-4 h-4" />} label="Trash" />
        </div>

        <div className="space-y-6 flex-1">
          <div>
            <h3 className="text-[10px] font-bold text-gray-400 uppercase mb-2 px-2 tracking-widest">Local Storage</h3>
            <SidebarItem icon={<HardDrive className="w-4 h-4" />} label="Desktop" />
            <SidebarItem icon={<Folder className="w-4 h-4" />} label="Documents" />
            <SidebarItem icon={<ImageIcon className="w-4 h-4" />} label="Pictures" />
          </div>
          <div>
            <h3 className="text-[10px] font-bold text-blue-500 uppercase mb-2 px-2 tracking-widest flex items-center gap-1">
              <Cloud className="w-3 h-3" /> Nexus Cloud
            </h3>
            <SidebarItem icon={<Cloud className="w-4 h-4" />} label="Cloud Drive" active />
            <SidebarItem icon={<Users className="w-4 h-4" />} label="Shared with me" />
          </div>
        </div>

        {/* Storage usage */}
        <div className="mt-auto p-2 bg-gray-200/50 rounded-xl">
          <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-1">
            <span>STORAGE</span>
            <span className="text-blue-500 italic">UNLIMITED</span>
          </div>
          <div className="h-1 bg-gray-300 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-1/4 animate-pulse" />
          </div>
          <p className="text-[9px] text-gray-400 mt-2">NexusOS Cloud Sync Active</p>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="h-14 border-b border-gray-200 flex items-center px-4 justify-between bg-white shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 rounded-lg px-3 py-1.5 border border-gray-200">
              {currentPath.map((p, i) => (
                <React.Fragment key={`${p}-${i}`}>
                  <span className="hover:text-blue-600 cursor-pointer font-medium">{p}</span>
                  {i < currentPath.length - 1 && <ChevronRight className="w-3 h-3 mx-1" />}
                </React.Fragment>
              ))}
            </div>
            
            <button 
              onClick={handleUploadClick}
              disabled={isSyncing}
              className={cn(
                "flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm",
                isSyncing ? "bg-gray-100 text-gray-400" : "bg-blue-600 text-white hover:bg-blue-500 active:scale-95"
              )}
            >
              <Upload className={cn("w-4 h-4", isSyncing && "animate-bounce")} />
              {isSyncing ? 'Syncing...' : 'Upload File'}
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search files and folders"
                className="bg-gray-100 rounded-xl px-10 py-1.5 text-xs outline-none focus:bg-white focus:ring-1 focus:ring-blue-400 transition-all border border-transparent focus:border-gray-200 w-64 shadow-inner"
              />
            </div>
          </div>
        </div>

        {/* Sync Progress Bar */}
        <AnimatePresence>
          {isSyncing && (
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: 2 }}
              exit={{ height: 0 }}
              className="bg-blue-600 w-full overflow-hidden"
            >
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                className="w-full h-full bg-blue-400 opacity-50"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid */}
        <div className="flex-1 p-4 overflow-auto bg-[#fafafa]">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {files.map(file => (
              <motion.div 
                key={file.id}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 group cursor-pointer relative"
                onDoubleClick={() => file.type === 'folder' && setCurrentPath([...currentPath, file.name])}
                onClick={() => {
                  // For mobile/single touch
                  if (file.type === 'folder') {
                    setCurrentPath([...currentPath, file.name]);
                  }
                }}
              >
                <div className="relative">
                  <div className="p-1 rounded-2xl group-hover:bg-blue-500/10 transition-colors">
                    {getIcon(file)}
                  </div>
                  <button className="absolute -top-1 -right-1 p-1 bg-white border border-gray-200 rounded-full opacity-0 group-hover:opacity-100 shadow-sm transition-opacity hover:bg-gray-50">
                    <MoreVertical className="w-3 h-3 text-gray-500" />
                  </button>
                </div>
                
                <div className="text-center w-full">
                  <div className="text-xs font-bold text-gray-700 truncate px-2 group-hover:text-blue-600">{file.name}</div>
                  <div className="text-[10px] text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {file.size}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Drop zone visual hint */}
        <div className="p-4 border-t border-gray-200 bg-white/80 backdrop-blur text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          Drop files anywhere to transfer to Nexus Cloud
        </div>
      </div>
    </div>
  );
}

function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <motion.button 
      whileHover={{ scale: 1.02, backgroundColor: active ? undefined : 'rgba(255,255,255,0.8)' }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all",
        active ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "text-gray-500 hover:text-gray-900"
      )}
    >
      {icon}
      {label}
    </motion.button>
  );
}

function Users(props: any) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
