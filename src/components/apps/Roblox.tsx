import React, { useState } from 'react';
import { Play, Grid3X3, Users, MessageSquare, Search, ChevronRight, Bell, Settings, CreditCard, Shield, Globe, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface RobloxGame {
  id: string;
  title: string;
  thumbnail: string;
  players: string;
  rating: string;
  creator: string;
}

const DISCOVER_GAMES: RobloxGame[] = [
  { id: '1', title: 'Adopt Me!', thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop', players: '240k+', rating: '92%', creator: 'DreamCraft' },
  { id: '2', title: 'Blox Fruits', thumbnail: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=400&h=300&fit=crop', players: '560k+', rating: '95%', creator: 'Gamer Robot' },
  { id: '3', title: 'Brookhaven RP', thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop', players: '320k+', rating: '88%', creator: 'Wolfpaq' },
  { id: '4', title: 'Pet Simulator 99', thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252723f?w=400&h=300&fit=crop', players: '120k+', rating: '91%', creator: 'BIG Games' },
  { id: '5', title: 'Murder Mystery 2', thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&h=300&fit=crop', players: '85k+', rating: '90%', creator: 'Nikilis' },
  { id: '6', title: 'BedWars', thumbnail: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop', players: '110k+', rating: '93%', creator: 'Easy Games' },
];

export default function Roblox() {
  const [activeTab, setActiveTab] = useState('Home');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="h-full bg-[#1b1c20] flex flex-col text-white font-sans selection:bg-blue-600/30">
      {/* Dynamic Navigation Bar */}
      <nav className="bg-[#2a2b30] border-b border-white/5 px-6 py-3 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-10">
           <div className="flex items-center gap-2 group cursor-pointer text-white">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center p-1.5 transition-transform group-hover:scale-110">
                <div className="w-full h-full bg-black rounded-[2px]" />
              </div>
              <span className="text-xl font-[900] italic tracking-tighter uppercase leading-none">ROBLOX</span>
           </div>
           
           <div className="hidden lg:flex items-center gap-1">
             {['Home', 'Discover', 'Avatar', 'Robux'].map((tab) => (
               <motion.button 
                 key={tab}
                 whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                 whileTap={{ scale: 0.95 }}
                 onClick={() => setActiveTab(tab)}
                 className={cn(
                   "px-4 py-1.5 rounded-full text-sm font-bold transition-all relative",
                   activeTab === tab ? "text-white" : "text-white/40 hover:text-white/80"
                 )}
               >
                 {tab}
                 {activeTab === tab && (
                   <motion.div layoutId="activeTab" className="absolute -bottom-1 left-2 right-2 h-0.5 bg-white rounded-full" />
                 )}
               </motion.button>
             ))}
           </div>
        </div>

        <div className="flex items-center gap-6">
           <div className="relative group text-white">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-blue-400 transition-colors" />
              <input 
                type="text" 
                placeholder="Search games, players..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-black/20 rounded-full py-2 pl-10 pr-4 text-xs outline-none focus:bg-black/40 border border-white/5 focus:border-white/20 transition-all w-48 md:w-80" 
              />
           </div>
           
           <div className="flex items-center gap-3">
             <IconButton icon={<Bell className="w-4 h-4" />} />
             <IconButton icon={<Settings className="w-4 h-4" />} />
             <div className="h-6 w-px bg-white/10 mx-1" />
             <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center border border-white/20 shadow-lg">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=NexusUser" alt="User" className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold">NexusExplorer</span>
             </div>
           </div>
        </div>
      </nav>

      <div className="flex-1 overflow-auto bg-[#131417]">
        <div className="max-w-[1600px] mx-auto p-10 space-y-12">
          
          {/* Welcome Section */}
          <section>
            <div className="flex items-center justify-between mb-8">
               <h1 className="text-3xl font-black italic tracking-tighter">HELLO, NEXUS EXPLORER!</h1>
               <div className="flex gap-4">
                  <StatItem value="0" label="Robux" icon={<CreditCard className="w-3 h-3 text-white" />} />
                  <StatItem value="12" label="Friends" icon={<Users className="w-3 h-3 text-white" />} />
               </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
               <motion.div 
                 whileHover={{ scale: 1.02 }}
                 className="md:col-span-3 h-48 rounded-[32px] bg-gradient-to-br from-blue-600 to-indigo-800 p-8 flex items-center justify-between overflow-hidden relative"
               >
                  <div className="relative z-10">
                     <span className="text-blue-200 text-[10px] font-bold uppercase tracking-[0.2em] mb-2 block">Weekly Featured</span>
                     <h2 className="text-4xl font-black italic tracking-tighter mb-4 leading-none">Adopt Me!<br/>Tropical Update</h2>
                     <motion.button 
                       whileHover={{ scale: 1.05 }}
                       whileTap={{ scale: 0.95 }}
                       className="bg-white text-blue-800 px-6 py-2 rounded-full font-black uppercase text-xs shadow-xl"
                     >
                        Play Now
                     </motion.button>
                  </div>
                  <img 
                    src={DISCOVER_GAMES[0].thumbnail} 
                    className="absolute right-0 top-0 h-full w-[60%] object-cover opacity-60 blur-sm pointer-events-none" 
                    style={{ maskImage: 'linear-gradient(to left, rgba(0,0,0,1), transparent)' }}
                  />
               </motion.div>
               <div className="rounded-[32px] bg-[#1e1f23] p-6 border border-white/5 flex flex-col justify-center">
                  <h3 className="text-lg font-bold mb-1">Coming Soon</h3>
                  <p className="text-white/40 text-xs leading-relaxed mb-4">Discover upcoming metaverse events and limited drops.</p>
                  <div className="flex items-center gap-1">
                     {[1,2,3,4].map(i => (
                       <div key={`coming-soon-dot-${i}`} className="w-2 h-2 rounded-full bg-blue-500" />
                     ))}
                  </div>
               </div>
            </div>
          </section>

          {/* Games Grid */}
          <section>
             <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                   <div className="w-2 h-8 bg-blue-600 rounded-full" />
                   <h2 className="text-2xl font-black italic tracking-tighter">TOP EXPERIENCES</h2>
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white transition-colors">See Discovery <ChevronRight className="w-4 h-4 inline" /></button>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {DISCOVER_GAMES.map((game, i) => (
                  <GameCard key={game.id} game={game} index={i} />
                ))}
             </div>
          </section>

          {/* Social / Friends Section */}
          <section className="bg-[#1e1f23] rounded-[40px] p-10 border border-white/5">
             <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-black italic tracking-tighter">FRIENDS (12)</h3>
                <button className="bg-white/5 hover:bg-white/10 px-6 py-2 rounded-full text-xs font-bold transition-all text-white">Find People</button>
             </div>
             <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide">
                {[1,2,3,4,5,6,7].map((friend) => (
                  <div key={`friend-${friend}`} className="flex flex-col items-center gap-3 shrink-0 group cursor-pointer text-white">
                    <motion.div 
                      whileHover={{ y: -4 }}
                      className="relative"
                    >
                      <div className="w-16 h-16 rounded-3xl bg-[#2a2b30] border-2 border-white/10 flex items-center justify-center overflow-hidden transition-all group-hover:border-blue-500 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Friend${friend}`} alt="Friend" className="w-12 h-12" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-4 border-[#1e1f23]" />
                    </motion.div>
                    <span className="text-[11px] font-bold text-white/60 group-hover:text-white transition-colors">Friend.{friend}</span>
                  </div>
                ))}
             </div>
          </section>
        </div>
      </div>
      
      {/* Footer / Status Bar */}
      <footer className="bg-[#1b1c20] border-t border-white/5 px-6 py-3 flex items-center justify-between text-[10px] font-bold text-white/20">
         <div className="flex gap-4">
            <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> SECURITY: SECURE</span>
            <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> LATENCY: 12ms</span>
         </div>
         <div>NEXUS ROBLOX ENGINE v4.2.0</div>
      </footer>
    </div>
  );
}

interface GameCardProps {
  game: RobloxGame;
  index: number;
}

const GameCard: React.FC<GameCardProps> = ({ game, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[3/4] rounded-[24px] overflow-hidden mb-4 shadow-2xl bg-[#2a2b30] border border-white/5">
         <img 
           src={game.thumbnail} 
           alt={game.title} 
           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out" 
         />
         <div className="absolute inset-0 bg-black/0 group-hover:bg-blue-600/20 transition-colors flex flex-col items-center justify-center p-6 text-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <motion.div
              initial={{ scale: 0.8 }}
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl mb-4"
            >
               <Play className="w-8 h-8 fill-current translate-x-0.5" />
            </motion.div>
            <span className="bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-white">{game.rating} Liked</span>
         </div>
         {/* Live Badge */}
         <div className="absolute top-4 left-4 bg-red-600 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-tighter animate-pulse shadow-lg text-white font-bold">LIVE</div>
      </div>
      <div className="px-1 text-center">
         <div className="font-black italic tracking-tighter text-sm mb-0.5 group-hover:text-blue-400 transition-colors text-white uppercase">{game.title}</div>
         <div className="flex items-center justify-center gap-3 opacity-40 text-[9px] font-bold uppercase tracking-widest text-white">
            <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {game.players}</span>
            <span>{game.creator}</span>
         </div>
      </div>
    </motion.div>
  );
};

function IconButton({ icon }: { icon: React.ReactNode }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.05)' }}
      whileTap={{ scale: 0.9 }}
      className="p-2 rounded-full text-white/40 hover:text-white transition-colors"
    >
      {icon}
    </motion.button>
  );
}

function StatItem({ value, label, icon }: { value: string, label: string, icon: React.ReactNode }) {
  return (
    <div className="flex flex-col items-end">
       <div className="flex items-center gap-1.5 text-lg font-black italic tracking-tighter text-white">
          {icon}
          {value}
       </div>
       <span className="text-[9px] font-bold uppercase tracking-widest text-white/30">{label}</span>
    </div>
  );
}

