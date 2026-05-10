import React, { useState } from 'react';
import { FileText, Grid, FileBarChart, PenTool, Search, Save, Share2, Download, Printer } from 'lucide-react';
import { motion } from 'motion/react';

export default function WPSOffice() {
  const [activeTab, setActiveTab] = useState<'writer' | 'spreadsheet' | 'presentation'>('writer');

  return (
    <div className="h-full bg-[#f8f9fa] flex flex-col text-gray-800">
      {/* Ribbon / Top Nav */}
      <div className="bg-[#f1f3f4] border-b border-gray-200">
        <div className="flex items-center gap-1 p-1">
          <div className="w-10 h-10 flex items-center justify-center text-red-500"><FileText className="w-6 h-6" /></div>
          <div className="flex gap-2 text-xs font-medium">
             <TabButton active={activeTab === 'writer'} onClick={() => setActiveTab('writer')} color="bg-blue-600">Writer</TabButton>
             <TabButton active={activeTab === 'spreadsheet'} onClick={() => setActiveTab('spreadsheet')} color="bg-green-600">Spreadsheet</TabButton>
             <TabButton active={activeTab === 'presentation'} onClick={() => setActiveTab('presentation')} color="bg-orange-600">Presentation</TabButton>
          </div>
        </div>
        <div className="bg-white border-b border-gray-200 p-2 flex items-center gap-6 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-3 border-r border-gray-200 pr-4">
             <RibbonButton icon={<Save className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />} label="Save" />
             <RibbonButton icon={<Download className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />} label="Export" />
             <RibbonButton icon={<Printer className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />} label="Print" />
          </div>
          <div className="flex items-center gap-4 text-[11px] font-medium text-gray-500 whitespace-nowrap">
             {['Edit', 'Insert', 'Page Layout', 'References', 'Review', 'View'].map((item, i) => (
               <motion.span 
                 key={item}
                 whileHover={{ color: '#111' }}
                 className={`cursor-pointer transition-colors ${i === 0 ? 'text-gray-900 border-b-2 border-blue-600 pb-1' : 'hover:text-gray-900'}`}
               >
                 {item}
               </motion.span>
             ))}
          </div>
        </div>
      </div>

      <div className="flex-1 bg-gray-200/50 p-10 overflow-auto flex flex-col items-center">
         {activeTab === 'writer' && (
           <div className="w-[800px] min-h-[1056px] bg-white shadow-2xl p-20 focus:outline-none mb-10" contentEditable suppressContentEditableWarning={true} spellCheck={false}>
              <h1 className="text-3xl font-bold mb-8">WPS Writer Virtual Document</h1>
              <p className="leading-relaxed mb-4">NexusOS Office allows you to create and edit professional documents in the cloud environment. Your changes are automatically synced to your Nexus account.</p>
              <p className="leading-relaxed mb-4">Build powerful reports, creative stories, or academic papers with ease.</p>
              <ul className="list-disc ml-6 space-y-2">
                 <li>Real-time persistence</li>
                 <li>Advanced typography</li>
                 <li>Integrated AI assistance</li>
              </ul>
           </div>
         )}
         {activeTab === 'spreadsheet' && (
           <div className="w-full h-full bg-white border border-gray-300 overflow-hidden flex flex-col">
              <div className="grid grid-cols-[40px_repeat(20,100px)] border-b border-gray-200">
                 <div className="h-8 bg-gray-100 border-r border-gray-300 flex items-center justify-center text-[10px] font-bold text-gray-400">#</div>
                 {Array.from({ length: 20 }).map((_, i) => (
                   <div key={i} className="h-8 bg-gray-100 border-r border-gray-300 flex items-center justify-center text-[10px] font-bold text-gray-400">{String.fromCharCode(65 + i)}</div>
                 ))}
              </div>
              <div className="flex-1 overflow-auto">
                 {Array.from({ length: 100 }).map((_, row) => (
                   <div key={row} className="grid grid-cols-[40px_repeat(20,100px)] border-b border-gray-100">
                      <div className="h-6 bg-gray-50 border-r border-gray-300 flex items-center justify-center text-[10px] font-bold text-gray-400">{row + 1}</div>
                      {Array.from({ length: 20 }).map((_, col) => (
                        <input key={col} className="h-6 border-r border-gray-300 outline-none px-2 text-xs focus:bg-blue-50 focus:ring-1 focus:ring-blue-400" />
                      ))}
                   </div>
                 ))}
              </div>
           </div>
         )}
         {activeTab === 'presentation' && (
           <div className="flex gap-8 w-full h-full p-4">
              <div className="w-48 bg-white border border-gray-200 rounded p-4 space-y-4 shadow-sm overflow-auto">
                 <div className="aspect-video bg-gradient-to-br from-blue-500 to-indigo-600 rounded border-2 border-blue-600 shadow-lg p-2 flex items-center justify-center text-[8px] text-white">Slide 1</div>
                 <div className="aspect-video bg-gray-100 rounded border border-gray-200 p-2 flex items-center justify-center text-[8px] text-gray-400">Slide 2</div>
                 <div className="aspect-video bg-gray-100 rounded border border-gray-200 p-2 flex items-center justify-center text-[8px] text-gray-400">Slide 3</div>
              </div>
              <div className="flex-1 flex flex-col items-center">
                 <div className="w-[800px] aspect-video bg-gradient-to-br from-blue-500 to-indigo-600 shadow-2xl rounded-xl flex flex-col items-center justify-center p-20 text-white text-center">
                    <h1 className="text-6xl font-bold mb-4 tracking-tight drop-shadow-2xl">NexusOS Evolution</h1>
                    <p className="text-xl text-white/80">A new era of cloud computing</p>
                 </div>
              </div>
           </div>
         )}
      </div>

      {/* Footer Status */}
      <div className="bg-white border-t border-gray-200 p-1 flex items-center justify-between text-[10px] text-gray-400 px-4">
         <div>Page 1 of 1 | 42 Words</div>
         <div className="flex items-center gap-4 uppercase font-bold tracking-widest text-blue-600">
           <span>English (US)</span>
           <span>Saved to Cloud</span>
         </div>
      </div>
    </div>
  );
}

function RibbonButton({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <motion.button 
      whileHover={{ scale: 1.05, backgroundColor: 'rgba(0,0,0,0.05)' }}
      whileTap={{ scale: 0.95 }}
      className="flex flex-col items-center gap-1 p-2 rounded transition-colors group min-w-[48px]"
    >
      {icon}
      <span className="text-[10px]">{label}</span>
    </motion.button>
  );
}

function TabButton({ children, active, onClick, color }: { children: React.ReactNode, active: boolean, onClick: () => void, color: string }) {
  return (
    <motion.button 
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`px-4 py-2 rounded-t transition-all ${
        active ? `${color} text-white shadow-lg` : 'bg-transparent text-gray-500 hover:bg-black/5'
      }`}
    >
      {children}
    </motion.button>
  );
}
