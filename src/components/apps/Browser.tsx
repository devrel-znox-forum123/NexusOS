import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, RotateCw, Home, Globe, Youtube, Facebook, MessageSquare, Tv, Music, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const FAVORITES = [
  { name: 'YouTube', icon: <Youtube className="w-8 h-8 text-[#FF0000]" />, url: 'https://www.youtube.com' },
  { name: 'TikTok', icon: <Music className="w-8 h-8 text-black" />, url: 'https://www.tiktok.com' },
  { name: 'Facebook', icon: <Facebook className="w-8 h-8 text-[#1877F2]" />, url: 'https://www.facebook.com' },
  { name: 'Twitch', icon: <Tv className="w-8 h-8 text-[#9146FF]" />, url: 'https://www.twitch.tv' },
  { name: 'Discord', icon: <MessageSquare className="w-8 h-8 text-[#5865F2]" />, url: 'https://www.discord.com' },
];

export default function Browser() {
  const [url, setUrl] = useState('');
  const [inputUrl, setInputUrl] = useState('');
  const [isNewTab, setIsNewTab] = useState(true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = inputUrl.trim();
    if (!query) return;

    let targetUrl = query;
    // Improved URL pattern check
    const isUrl = query.match(/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,6}(\/.*)?$/i);
    
    // List of sites known to block iframes (Nexus Security Policy)
    const blockedSites = ['google.com', 'facebook.com', 'youtube.com', 'github.com', 'roblox.com', 'twitter.com', 'x.com', 'instagram.com', 'discord.com', 'tiktok.com'];
    const isBlocked = blockedSites.some(site => query.toLowerCase().includes(site));

    if (isUrl && !isBlocked) {
      if (!query.startsWith('http')) {
        targetUrl = `https://${query}`;
      }
    } else {
      // If it's a blocked site or not a URL, we use Google Search via a proxy-friendly URL
      targetUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}&igu=1`;
    }
    
    setUrl(targetUrl);
    setIsNewTab(false);
  };

  const openFavorite = (favUrl: string) => {
    setInputUrl(favUrl);
    // For favorites (which are likely blocked sites), search them on Google instead
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(favUrl)}&igu=1`;
    setUrl(searchUrl);
    setIsNewTab(false);
  };

  const goHome = () => {
    setIsNewTab(true);
    setUrl('');
    setInputUrl('');
  };

  return (
    <div className="flex flex-col h-full bg-[#f0f0f0] text-gray-800 font-sans">
      {/* Search Bar */}
      <div className="flex items-center gap-2 p-3 bg-white border-b border-gray-300 shadow-sm z-10">
        <div className="flex items-center gap-1">
          <button onClick={() => setIsNewTab(true)} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-900 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full text-gray-400">
            <ChevronRight className="w-4 h-4" />
          </button>
          <button onClick={() => setIsNewTab(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-400">
            <RotateCw className="w-4 h-4" />
          </button>
          <button onClick={goHome} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-blue-500">
            <Home className="w-4 h-4" />
          </button>
        </div>
        
        <form onSubmit={handleSearch} className="flex-1 flex items-center bg-gray-100 rounded-xl px-4 py-2 border border-transparent focus-within:border-blue-500 focus-within:bg-white transition-all shadow-inner">
          <Globe className="w-4 h-4 text-blue-500 mr-3" />
          <input 
            type="text" 
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            className="bg-transparent border-none outline-none text-sm w-full text-gray-700 font-medium"
            placeholder="Search or enter address..."
          />
          <div className="flex items-center gap-1">
            <button type="submit" className="hover:bg-blue-500 hover:text-white p-1 rounded transition-colors" title="Search">
              <Search className="w-3.5 h-3.5" />
            </button>
            {!isNewTab && (
              <button 
                type="button" 
                onClick={() => window.open(url, '_blank')}
                className="hover:bg-emerald-500 hover:text-white p-1 rounded transition-colors"
                title="Open in new tab (Fixes display issues)"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </form>
        
        <div className="flex items-center gap-2 ml-2">
            <div className="flex items-center gap-1 bg-green-50 text-green-600 px-2 py-1 rounded-lg border border-green-200">
                <ShieldCheck className="w-3 h-3" />
                <span className="text-[10px] font-bold uppercase">Secure</span>
            </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-white relative overflow-hidden">
        <AnimatePresence mode="wait">
          {isNewTab ? (
            <motion.div 
              key="newtab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-gradient-to-b from-white to-gray-50"
            >
              <div className="flex flex-col items-center max-w-xl w-full">
                <div className="flex items-center gap-3 mb-1">
                  <div className="bg-blue-600 p-2 rounded-2xl shadow-xl shadow-blue-600/20">
                    <Globe className="w-8 h-8 text-white" />
                  </div>
                  <h1 className="text-2xl font-black text-gray-900 tracking-tighter italic uppercase">Nexus Search</h1>
                </div>
                <p className="text-gray-400 text-[10px] mb-8 font-medium italic">Powered by Nexus Global Indexing</p>

                <div className="grid grid-cols-3 md:grid-cols-5 gap-6 w-full">
                  {FAVORITES.map((fav) => (
                    <motion.button
                      key={fav.name}
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openFavorite(fav.url)}
                      className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all group border border-transparent hover:border-gray-100"
                    >
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-blue-500/10 transition-shadow">
                        <div className="scale-75">{fav.icon}</div>
                      </div>
                      <span className="text-[10px] font-bold text-gray-600 group-hover:text-gray-900">{fav.name}</span>
                    </motion.button>
                  ))}
                </div>

                <div className="mt-10 w-full p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                            <ExternalLink className="w-4 h-4 text-blue-500" />
                        </div>
                        <div>
                            <div className="text-[10px] font-bold text-blue-900 leading-tight">Virtual Web Gateway Active</div>
                            <div className="text-[9px] text-blue-500 leading-tight">Global sync enabled</div>
                        </div>
                    </div>
                    <button className="bg-white px-3 py-1.5 rounded-lg text-[9px] font-bold text-blue-600 shadow-sm hover:shadow-md transition-shadow">Configure Proxy</button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="browser-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full"
            >
              <iframe 
                src={url}
                className="w-full h-full border-none"
                title="Browser View"
                sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
              />
              <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/90 backdrop-blur p-2 px-3 rounded-full shadow-2xl border border-gray-200">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Optimized Web View</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
