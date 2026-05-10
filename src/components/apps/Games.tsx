import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Gamepad2, 
  Play, 
  Trophy, 
  Clock, 
  Star, 
  Search, 
  Filter, 
  ArrowLeft, 
  Box, 
  Swords, 
  Diamond, 
  Zap, 
  Layers, 
  Monitor, 
  Smartphone,
  Cpu,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { AppType } from '../../types';

interface GamesProps {
  onLaunch?: (gameId: string) => void;
  onOpenApp?: (type: AppType, title: string) => void;
}

interface GameEntry {
  id: string;
  title: string;
  developer: string;
  rating: number;
  players: string;
  description: string;
  category: string;
  icon: React.ReactNode;
  color: string;
  type: 'simulation' | 'external' | 'internal_app';
  appType?: AppType;
}

const GAMES: GameEntry[] = [
  {
    id: 'mc-java',
    title: 'Minecraft: Java Edition',
    developer: 'Mojang Studios',
    rating: 4.9,
    players: '12M+',
    description: 'The original version of Minecraft. Java Edition has cross-platform play between Windows, Linux and macOS, and supports user-created skins and mods.',
    category: 'Sandbox',
    icon: <Box className="w-8 h-8" />,
    color: 'bg-emerald-600',
    type: 'simulation'
  },
  {
    id: 'mc-bedrock',
    title: 'Minecraft: Bedrock Edition',
    developer: 'Mojang Studios',
    rating: 4.8,
    players: '50M+',
    description: 'Experience Minecraft with cross-play across Xbox, PlayStation, Switch, and PC. Featuring the Marketplace and high-performance rendering.',
    category: 'Sandbox',
    icon: <Box className="w-8 h-8" />,
    color: 'bg-green-500',
    type: 'simulation'
  },
  {
    id: 'mc-pocket',
    title: 'Minecraft: Pocket Edition',
    developer: 'Mojang Studios',
    rating: 4.7,
    players: '100M+',
    description: 'Minecraft on the go. Optimized for touch controls and mobile performance. Now part of the Bedrock family.',
    category: 'Mobile / Sandbox',
    icon: <Smartphone className="w-8 h-8" />,
    color: 'bg-lime-500',
    type: 'simulation'
  },
  {
    id: 'blockman-go',
    title: 'Blockman Go',
    developer: 'Blockman GO studio',
    rating: 4.5,
    players: '5M+',
    description: 'The ultimate sandbox that lets you play, craft, and share your experiences with friends. Discover minigames like Bed Wars, Sky Wars, and Egg Wars!',
    category: 'Minigames',
    icon: <Zap className="w-8 h-8" />,
    color: 'bg-blue-500',
    type: 'simulation'
  },
  {
    id: 'cube-crafter',
    title: 'Cube Crafter',
    developer: 'Voxel Games',
    rating: 4.3,
    players: '1.2M+',
    description: 'Build your own voxel worlds and share them with the community. Featuring advanced crafting mechanics and survival elements.',
    category: 'Voxel / Builder',
    icon: <Layers className="w-8 h-8" />,
    color: 'bg-orange-500',
    type: 'simulation'
  },
  {
    id: 'geometry-dash',
    title: 'Geometry Dash',
    developer: 'RobTop Games',
    rating: 4.9,
    players: '20M+',
    description: 'Jump and fly your way through danger in this rhythm-based action platformer! Prepare for a near impossible challenge in the world of Geometry Dash.',
    category: 'Rhythm / Platformer',
    icon: <Zap className="w-8 h-8" />,
    color: 'bg-cyan-500',
    type: 'simulation'
  },
  {
    id: 'roblox-player',
    title: 'Roblox Player',
    developer: 'Roblox Corp',
    rating: 4.6,
    players: '200M+',
    description: 'Roblox is the ultimate virtual universe that lets you create, share experiences with friends, and be anything you can imagine.',
    category: 'Metaverse',
    icon: <Gamepad2 className="w-8 h-8" />,
    color: 'bg-slate-700',
    type: 'internal_app',
    appType: 'roblox'
  },
  {
    id: 'roblox-studio',
    title: 'Roblox Studio',
    developer: 'Roblox Corp',
    rating: 4.9,
    players: '10M creators',
    description: 'The essential tool for building Roblox games. Full physics engine, scripting with Luau, and instant publishing to the world.',
    category: 'Development',
    icon: <Cpu className="w-8 h-8" />,
    color: 'bg-blue-600',
    type: 'internal_app',
    appType: 'roblox_studio'
  },
  {
    id: 'snake-core',
    title: 'Snake Core',
    developer: 'Nexus Systems',
    rating: 5.0,
    players: 'Local Only',
    description: 'The classic snake experience built directly into NexusOS for testing kernel performance.',
    category: 'Classic',
    icon: <Swords className="w-8 h-8" />,
    color: 'bg-emerald-500',
    type: 'simulation'
  }
];

export default function Games({ onLaunch, onOpenApp }: GamesProps) {
  const [installedGames, setInstalledGames] = useState<string[]>(() => {
    const saved = localStorage.getItem('nexus_installed_games');
    return saved ? JSON.parse(saved) : ['snake-core', 'roblox-player', 'roblox-studio'];
  });
  const [selectedGame, setSelectedGame] = useState<GameEntry | null>(null);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLaunching, setIsLaunching] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    localStorage.setItem('nexus_installed_games', JSON.stringify(installedGames));
  }, [installedGames]);

  // Snake Game State
  const [showSnake, setShowSnake] = useState(false);
  const [activeGame, setActiveGame] = useState<GameEntry | null>(null);

  const handleGameClick = (game: GameEntry) => {
    setSelectedGame(game);
  };

  const handleInstall = () => {
    if (!selectedGame || isDownloading) return;
    
    setIsDownloading(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDownloading(false);
            setInstalledGames(prevInstalled => [...prevInstalled, selectedGame.id]);
          }, 800);
          return 100;
        }
        return prev + Math.random() * 8;
      });
    }, 150);
  };

  const launchGame = () => {
    if (!selectedGame) return;

    if (!installedGames.includes(selectedGame.id)) {
      handleInstall();
      return;
    }
    
    if (selectedGame.id === 'snake-core') {
      setShowSnake(true);
      return;
    }

    if (selectedGame.type === 'internal_app' && selectedGame.appType && onOpenApp) {
      onOpenApp(selectedGame.appType, selectedGame.title);
      return;
    }

    setIsLaunching(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLaunching(false);
            setActiveGame(selectedGame);
          }, 800);
          return 100;
        }
        return prev + Math.random() * 20;
      });
    }, 100);
  };

  const filteredGames = GAMES.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'installed') return matchesSearch && installedGames.includes(game.id);
    return matchesSearch && game.category.toLowerCase().includes(activeTab);
  });

  if (activeGame) {
    return <GameSimulator game={activeGame} onExit={() => setActiveGame(null)} />;
  }

  if (showSnake) {
    return <SnakeGame onBack={() => setShowSnake(false)} />;
  }

  return (
    <div className="h-full bg-[#0a0a0c] text-white flex overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/5 p-6 flex flex-col gap-8 bg-black/20">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-black tracking-tighter italic">GAME CENTER</h1>
          </div>

          <div className="space-y-1">
            <TabButton active={activeTab === 'all'} onClick={() => setActiveTab('all')} icon={<Monitor className="w-4 h-4" />} label="Library" />
            <TabButton active={activeTab === 'installed'} onClick={() => setActiveTab('installed')} icon={<Trophy className="w-4 h-4" />} label="Installed" />
            <TabButton active={activeTab === 'sandbox'} onClick={() => setActiveTab('sandbox')} icon={<Box className="w-4 h-4" />} label="Sandbox" />
            <TabButton active={activeTab === 'mobile'} onClick={() => setActiveTab('mobile')} icon={<Smartphone className="w-4 h-4" />} label="Mobile" />
          </div>
        </div>

        <div className="mt-auto">
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-400">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-black text-white/40 uppercase">Performance</div>
                <div className="text-xs font-bold text-emerald-400">OPTIMIZED</div>
              </div>
            </div>
            <p className="text-[10px] text-white/30 leading-relaxed font-medium">Virtual hardware acceleration is active for maximum frame rates.</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar relative">
        <header className="sticky top-0 z-10 p-8 flex items-center justify-between bg-[#0a0a0c]/80 backdrop-blur-xl">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
            <input 
              type="text" 
              placeholder="Search library..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5">
              <Clock className="w-4 h-4 text-white/40" />
              <span className="text-xs font-bold font-mono">124.5 HRS</span>
            </div>
            <div className="w-10 h-10 bg-white/5 rounded-full border border-white/10 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
              <Filter className="w-4 h-4 text-white/40" />
            </div>
          </div>
        </header>

        <div className="px-8 pb-12">
          {selectedGame ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12"
            >
              <div className="space-y-8">
                <button 
                  onClick={() => setSelectedGame(null)}
                  className="flex items-center gap-2 text-white/40 hover:text-white transition-colors group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  <span className="text-xs font-black uppercase tracking-wider">Back to Library</span>
                </button>

                <div className="flex items-start gap-6">
                  <div className={cn("w-32 h-32 rounded-3xl flex items-center justify-center shadow-2xl", selectedGame.color)}>
                    {selectedGame.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-4xl font-black italic tracking-tighter mb-2">{selectedGame.title}</h2>
                    <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-white/40">
                      <span className="text-indigo-400">{selectedGame.developer}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span>{selectedGame.rating}</span>
                      </div>
                      <span>{selectedGame.players} Players</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 p-8 rounded-3xl border border-white/5 space-y-6">
                  <p className="text-white/60 leading-relaxed">{selectedGame.description}</p>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <StatBox label="Last Played" value="2 days ago" />
                    <StatBox label="Storage" value="4.2 GB" />
                    <StatBox label="Cloud Sync" value="Verified" />
                  </div>

                  <button 
                    onClick={launchGame}
                    disabled={isLaunching || isDownloading}
                    className={cn(
                      "w-full py-5 rounded-2xl font-black italic text-lg tracking-tight transition-all flex items-center justify-center gap-3 overflow-hidden relative",
                      (isLaunching || isDownloading) 
                        ? "bg-indigo-600/50 cursor-not-allowed" 
                        : installedGames.includes(selectedGame.id)
                          ? "bg-emerald-600 hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-emerald-600/20"
                          : "bg-indigo-600 hover:bg-indigo-500 hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-indigo-600/20"
                    )}
                  >
                    {(isLaunching || isDownloading) ? (
                      <div className="flex flex-col items-center gap-2">
                        <div className="text-sm">
                          {isDownloading ? 'Downloading Minecraft Assets...' : 'Configuring Virtual Environment...'} {Math.round(progress)}%
                        </div>
                        <div className="w-48 h-1 bg-black/20 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-white"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        {installedGames.includes(selectedGame.id) ? (
                          <>
                            <Play className="fill-current w-5 h-5" />
                            PLAY GAME
                          </>
                        ) : (
                          <>
                            <Zap className="fill-current w-5 h-5" />
                            DOWNLOAD & INSTALL
                          </>
                        )}
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="text-xs font-black text-white/20 uppercase tracking-widest">Achievements</div>
                <div className="space-y-3">
                  <Achievement label="World Creator" progress={85} icon={<Box className="w-4 h-4" />} color="bg-emerald-500" />
                  <Achievement label="Speed Runner" progress={42} icon={<Zap className="w-4 h-4" />} color="bg-cyan-500" />
                  <Achievement label="Social Network" progress={100} icon={<Star className="w-4 h-4" />} color="bg-yellow-500" />
                </div>
              </div>
            </motion.div>
          ) : (
            <>
              <div className="mb-12">
                <div className="text-xs font-black text-white/20 uppercase tracking-widest mb-6">Featured This Week</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {GAMES.slice(0, 2).map(game => (
                    <FeaturedCard key={game.id} game={game} onClick={() => handleGameClick(game)} />
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-black text-white/20 uppercase tracking-widest mb-6">Your Collection</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {filteredGames.map(game => (
                    <GameCard 
                      key={game.id} 
                      game={game} 
                      onClick={() => handleGameClick(game)} 
                      isInstalled={installedGames.includes(game.id)}
                    />
                  ))}
                </div>
                {filteredGames.length === 0 && (
                  <div className="py-20 flex flex-col items-center justify-center text-white/20">
                    <Gamepad2 className="w-16 h-16 mb-4 opacity-10" />
                    <p className="font-bold italic">NO GAMES FOUND</p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, label, icon, onClick }: { active: boolean, label: string, icon: React.ReactNode, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-black transition-all",
        active ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "text-white/40 hover:bg-white/5 hover:text-white"
      )}
    >
      {icon}
      <span>{label.toUpperCase()}</span>
    </button>
  );
}

interface GameCardProps {
  game: GameEntry;
  onClick: () => void;
  key?: string | number;
}

const GameCard = ({ game, onClick, isInstalled }: { game: GameEntry; onClick: () => void; isInstalled?: boolean; key?: React.Key }) => {
  return (
    <motion.div 
      whileHover={{ y: -5, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
      className="bg-white/5 border border-white/5 rounded-3xl p-4 cursor-pointer transition-all group overflow-hidden relative"
      onClick={onClick}
    >
      <div className={cn("w-full aspect-square rounded-2xl mb-4 flex items-center justify-center text-white shadow-xl group-hover:scale-105 transition-transform", game.color)}>
        {game.icon}
      </div>
      <h3 className="text-sm font-black italic tracking-tight truncate mb-1">{game.title}</h3>
      <div className="flex items-center justify-between">
        <div className="text-[10px] text-white/30 font-bold uppercase">{game.category}</div>
        {isInstalled && (
          <div className="text-[8px] font-black bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded leading-none">INSTALLED</div>
        )}
      </div>
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-8 h-8 bg-white/10 rounded-full border border-white/10 flex items-center justify-center">
          {isInstalled ? <Play className="w-3 h-3 fill-white" /> : <Zap className="w-3 h-3 fill-white" />}
        </div>
      </div>
    </motion.div>
  );
};

interface FeaturedCardProps {
  game: GameEntry;
  onClick: () => void;
  key?: string | number;
}

const FeaturedCard = ({ game, onClick }: FeaturedCardProps) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={cn("h-64 rounded-[32px] p-8 cursor-pointer relative overflow-hidden group", game.color)}
      onClick={onClick}
    >
      <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform">
        {React.cloneElement(game.icon as React.ReactElement, { className: 'w-48 h-48' })}
      </div>
      <div className="relative z-10 h-full flex flex-col justify-end">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black/20 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest text-white/80 mb-3 w-fit">
          <Star className="w-3 h-3 fill-white" />
          FEATURED CONTENT
        </div>
        <h3 className="text-3xl font-black italic tracking-tighter text-white mb-2">{game.title}</h3>
        <p className="text-white/80 text-xs font-medium max-w-md line-clamp-2">{game.description}</p>
      </div>
    </motion.div>
  );
};

function StatBox({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-black/20 p-4 rounded-2xl border border-white/5 text-center">
      <div className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1">{label}</div>
      <div className="text-xs font-black text-indigo-400 uppercase">{value}</div>
    </div>
  );
}

function Achievement({ label, progress, icon, color }: { label: string, progress: number, icon: React.ReactNode, color: string }) {
  return (
    <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex items-center gap-4">
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white", color)}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-end mb-2">
          <div className="text-xs font-black italic tracking-tight">{label}</div>
          <div className="text-[10px] font-mono text-white/40">{progress}%</div>
        </div>
        <div className="h-1 bg-black/40 rounded-full overflow-hidden">
          <motion.div 
            className={cn("h-full", color)}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// Snake Game Logic moved into a sub-component for isolation
function SnakeGame({ onBack }: { onBack: () => void }) {
  const GRID_SIZE = 20;
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState({ x: 0, y: -1 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const gameLoopRef = useRef<number | null>(null);

  const moveSnake = useCallback(() => {
    if (isGameOver) return;

    setSnake(prev => {
      const newHead = {
        x: (prev[0].x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (prev[0].y + direction.y + GRID_SIZE) % GRID_SIZE
      };

      if (prev.some(part => part.x === newHead.x && part.y === newHead.y)) {
        setIsGameOver(true);
        return prev;
      }

      const newSnake = [newHead, ...prev];
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood({
          x: Math.floor(Math.random() * GRID_SIZE),
          y: Math.floor(Math.random() * GRID_SIZE)
        });
      } else {
        newSnake.pop();
      }
      return newSnake;
    });
  }, [direction, food, isGameOver]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = window.setInterval(moveSnake, 150);
    return () => { if (gameLoopRef.current) clearInterval(gameLoopRef.current); };
  }, [moveSnake]);

  return (
    <div className="h-full bg-slate-950 flex flex-col items-center justify-center p-8 select-none text-white relative">
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center gap-2 text-white/40 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-black italic text-sm">EXIT TO HUB</span>
      </button>

      <div className="mb-4 flex items-center justify-between w-full max-w-[400px]">
        <h2 className="text-2xl font-black italic tracking-tighter text-emerald-400">SNAKE CORE</h2>
        <div className="font-mono text-xl bg-emerald-500/10 px-4 py-1 rounded-full border border-emerald-500/20 text-emerald-400">
          {score}
        </div>
      </div>

      <div 
        className="relative bg-slate-900 border-8 border-slate-800 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.1)]"
        style={{ width: 400, height: 400 }}
      >
        {snake.map((part, i) => (
          <div 
            key={i}
            className="absolute bg-emerald-500 rounded-md"
            style={{ 
              width: 20, 
              height: 20, 
              left: part.x * 20, 
              top: part.y * 20,
              opacity: 1 - (i / snake.length) * 0.7,
              boxShadow: i === 0 ? '0 0 15px rgba(16,185,129,0.5)' : 'none'
            }}
          />
        ))}
        <div 
          className="absolute bg-red-500 rounded-full animate-pulse"
          style={{ 
            width: 14, 
            height: 14, 
            left: food.x * 20 + 3, 
            top: food.y * 20 + 3,
            boxShadow: '0 0 20px rgba(239,68,68,0.8)'
          }}
        />

        {isGameOver && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center">
            <Trophy className="w-16 h-16 text-yellow-500 mb-4 animate-bounce" />
            <h3 className="text-5xl font-black italic tracking-tighter text-red-500 mb-2 underline decoration-4">TERMINATED</h3>
            <p className="text-white/40 mb-8 font-black uppercase tracking-widest text-xs">Simulated performance was insufficient.</p>
            <button 
              onClick={() => {
                setSnake([{ x: 10, y: 10 }]);
                setIsGameOver(false);
                setScore(0);
                setDirection({ x: 0, y: -1 });
              }}
              className="bg-emerald-500 hover:bg-emerald-400 text-black px-12 py-4 rounded-2xl font-black italic tracking-tight transition-all active:scale-95 shadow-xl shadow-emerald-500/20"
            >
              REBOOT SYSTEM
            </button>
          </div>
        )}
      </div>

      <div className="mt-12 flex gap-8 text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">
         <div className="flex items-center gap-2">
           <Zap className="w-3 h-3 text-emerald-500" />
           Navigate with Arrows
         </div>
         <div className="flex items-center gap-2">
           <Zap className="w-3 h-3 text-emerald-500" />
           Collect Data Points
         </div>
      </div>
    </div>
  );
}

function GameSimulator({ game, onExit }: { game: GameEntry, onExit: () => void }) {
  return (
    <div className="h-full bg-black flex flex-col items-center justify-center p-8 select-none text-white relative overflow-hidden">
      {/* Dynamic Background */}
      <div className={cn("absolute inset-0 opacity-20 blur-[100px]", game.color)} />
      
      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center">
        <div className={cn("w-32 h-32 rounded-[40px] flex items-center justify-center shadow-2xl mb-8 border border-white/20", game.color)}>
           {React.cloneElement(game.icon as React.ReactElement, { className: 'w-16 h-16' })}
        </div>
        
        <h2 className="text-6xl font-black italic tracking-tighter mb-4 uppercase">{game.title}</h2>
        <div className="flex items-center gap-6 text-sm font-black uppercase tracking-[0.3em] text-white/40 mb-12">
           <span className="text-indigo-400">{game.developer}</span>
           <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
           <span className="text-emerald-400">Virtual Hardware Accelerated</span>
        </div>

        <div className="grid grid-cols-3 gap-6 w-full max-w-2xl mb-12">
           <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl">
              <div className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-1">FPS</div>
              <div className="text-3xl font-black italic text-emerald-400">144</div>
           </div>
           <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl">
              <div className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-1">Latency</div>
              <div className="text-3xl font-black italic text-indigo-400">2ms</div>
           </div>
           <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl">
              <div className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-1">VRAM</div>
              <div className="text-3xl font-black italic text-purple-400">8GB</div>
           </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onExit}
            className="bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-3 rounded-2xl font-black italic text-xs tracking-widest uppercase transition-all"
          >
            Close Session
          </button>
          <div className="px-8 py-3 rounded-2xl bg-emerald-600 font-black italic text-xs tracking-widest uppercase animate-pulse shadow-lg shadow-emerald-500/20">
            Gameplay Active
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-black text-white/10 uppercase tracking-[0.5em]">
        Nexus Virtualized Gaming Environment v4.0.2
      </div>
    </div>
  );
}
