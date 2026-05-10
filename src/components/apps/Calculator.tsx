import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handleNumber = (n: string) => {
    setDisplay(prev => prev === '0' ? n : prev + n);
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      // Basic math evaluation - safe for a calc app
      // Use Function constructor for a bit safer eval if needed, but in this context eval is fine for a simple toy app
      const result = new Function(`return ${equation + display}`)();
      setDisplay(String(result));
      setEquation('');
    } catch {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  return (
    <div className="h-full bg-black flex flex-col p-4 select-none">
      <div className="flex-1 flex flex-col justify-end items-end p-4 mb-4">
        <div className="text-white/40 text-sm mb-1">{equation}</div>
        <div className="text-white text-5xl font-light tracking-tight">{display}</div>
      </div>
      
      <div className="grid grid-cols-4 gap-2">
        <CalcButton label="C" onClick={clear} className="bg-gray-400/20 text-white" />
        <CalcButton label="±" onClick={() => {}} className="bg-gray-400/20 text-white" />
        <CalcButton label="%" onClick={() => {}} className="bg-gray-400/20 text-white" />
        <CalcButton label="÷" onClick={() => handleOperator('/')} className="bg-orange-500 text-white" />
        
        <CalcButton label="7" onClick={() => handleNumber('7')} />
        <CalcButton label="8" onClick={() => handleNumber('8')} />
        <CalcButton label="9" onClick={() => handleNumber('9')} />
        <CalcButton label="×" onClick={() => handleOperator('*')} className="bg-orange-500 text-white" />
        
        <CalcButton label="4" onClick={() => handleNumber('4')} />
        <CalcButton label="5" onClick={() => handleNumber('5')} />
        <CalcButton label="6" onClick={() => handleNumber('6')} />
        <CalcButton label="-" onClick={() => handleOperator('-')} className="bg-orange-500 text-white" />
        
        <CalcButton label="1" onClick={() => handleNumber('1')} />
        <CalcButton label="2" onClick={() => handleNumber('2')} />
        <CalcButton label="3" onClick={() => handleNumber('3')} />
        <CalcButton label="+" onClick={() => handleOperator('+')} className="bg-orange-500 text-white" />
        
        <CalcButton label="0" onClick={() => handleNumber('0')} className="col-span-2 text-left px-8" />
        <CalcButton label="." onClick={() => handleNumber('.')} />
        <CalcButton label="=" onClick={calculate} className="bg-orange-500 text-white" />
      </div>
    </div>
  );
}

function CalcButton({ label, onClick, className = '' }: { label: string, onClick: () => void, className?: string }) {
  return (
    <motion.button 
      onClick={onClick}
      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
      whileTap={{ scale: 0.9 }}
      className={`h-16 flex items-center justify-center rounded-full text-xl font-medium transition-all bg-gray-800/80 text-white ${className}`}
    >
      {label}
    </motion.button>
  );
}
