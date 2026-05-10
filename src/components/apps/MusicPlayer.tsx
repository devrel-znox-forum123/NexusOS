import React, { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music, Heart, ListMusic } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);

  const tracks = [
    { title: 'Nexus Horizons', artist: 'Nexus OS', duration: '3:45', cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop' },
    { title: 'Cyber Drift', artist: 'Syntho', duration: '4:12', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop' },
    { title: 'Midnight City', artist: 'The M83', duration: '3:58', cover: 'https://images.unsplash.com/photo-1514525253361-bee87184f473?w=400&h=400&fit=crop' },
  ];

  const track = tracks[currentTrack];

  return (
    <div className="h-full bg-gradient-to-b from-[#1a1a1a] to-[#000] text-white flex flex-col p-8 select-none">
      <div className="flex-1 flex flex-col items-center justify-center gap-8">
        <div className="relative group">
          <img 
            src={track.cover} 
            alt="Track Cover" 
            className={`w-64 h-64 rounded-2xl shadow-2xl transition-transform duration-700 ${isPlaying ? 'scale-105' : 'scale-100'}`}
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-2xl">
              <Heart className="w-10 h-10 text-white cursor-pointer hover:scale-110 active:scale-90 transition-transform" />
          </div>
        </div>
        
        <div className="text-center">
          <h2 className="text-2xl font-bold">{track.title}</h2>
          <p className="text-white/40">{track.artist}</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Progress Bar Mock */}
        <div className="space-y-2">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-1/3" />
          </div>
          <div className="flex justify-between text-[10px] text-white/40 uppercase tracking-widest">
            <span>1:12</span>
            <span>{track.duration}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-8">
          <SkipBack className="w-6 h-6 text-white/60 hover:text-white cursor-pointer transition-colors" onClick={() => setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length)} />
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-black" /> : <Play className="w-8 h-8 fill-black ml-1" />}
          </button>
          <SkipForward className="w-6 h-6 text-white/60 hover:text-white cursor-pointer transition-colors" onClick={() => setCurrentTrack((prev) => (prev + 1) % tracks.length)} />
        </div>

        <div className="flex items-center justify-between">
           <ListMusic className="w-5 h-5 text-white/40 cursor-pointer hover:text-white" />
           <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-white/40" />
              <div className="w-24 h-1 bg-white/10 rounded-full overlow-hidden">
                <div className="h-full bg-white/40 w-4/5" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
