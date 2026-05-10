import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { motion } from 'motion/react';
import { chatWithAI } from '../../services/gemini';

export default function Terminal() {
  const [history, setHistory] = useState<{ role: 'user' | 'model' | 'system', text: string }[]>([
    { role: 'system', text: 'NexusOS Terminal v1.0.0' },
    { role: 'system', text: 'Type "help" for a list of commands, or just chat with NexusAI.' },
    { role: 'system', text: '---' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');

    if (userMsg.toLowerCase() === 'help') {
      setHistory(prev => [...prev, { role: 'system', text: 'Commands: help, clear, exit, whoami, sysinfo' }]);
      return;
    }

    if (userMsg.toLowerCase() === 'clear') {
      setHistory([{ role: 'system', text: 'Terminal cleared.' }]);
      return;
    }

    if (userMsg.toLowerCase() === 'sysinfo') {
      setHistory(prev => [...prev, { role: 'system', text: 'NexusOS - Web Edition. Storage: Unlimited (Simulated). Status: 100% Operational.' }]);
      return;
    }

    setIsTyping(true);
    // Convert history for Gemini
    const chatHistory = history
      .filter(h => h.role !== 'system')
      .map(h => ({ role: h.role as 'user' | 'model', text: h.text }));

    const aiResponse = await chatWithAI(userMsg, chatHistory);
    setHistory(prev => [...prev, { role: 'model', text: aiResponse || 'No response from NexusAI.' }]);
    setIsTyping(false);
  };

  return (
    <div className="flex flex-col h-full bg-black text-green-500 font-mono p-4 text-sm">
      <div ref={scrollRef} className="flex-1 overflow-auto space-y-1 mb-4 no-scrollbar">
        {history.map((msg, i) => (
          <div key={i} className={msg.role === 'user' ? 'text-blue-400' : msg.role === 'model' ? 'text-green-400' : 'text-gray-500 italic'}>
            {msg.role === 'user' && <span className="mr-2">ivan@NexusOS:~$</span>}
            {msg.role === 'model' && <span className="mr-2">NexusAI:</span>}
            {msg.text}
          </div>
        ))}
        {isTyping && <div className="text-gray-500 animate-pulse">NexusAI is thinking...</div>}
      </div>
      
      <form onSubmit={handleCommand} className="flex items-center gap-2 border-t border-white/10 pt-4">
        <span className="text-blue-400">ivan@NexusOS:~$</span>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-green-500"
          autoFocus
          disabled={isTyping}
        />
        <motion.button 
          type="submit" 
          disabled={isTyping}
          whileHover={{ scale: 1.1, color: '#4ade80' }}
          whileTap={{ scale: 0.9 }}
          className="disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </motion.button>
      </form>
    </div>
  );
}
