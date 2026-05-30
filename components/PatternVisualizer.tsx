import React from 'react';

interface PatternVisualizerProps {
  pattern: string;
}

const PatternVisualizer: React.FC<PatternVisualizerProps> = ({ pattern }) => {
  return (
    <div className="flex flex-row-reverse items-center gap-0.5 mt-1 overflow-x-auto py-1" dir="ltr">
      {pattern.split('').map((char, index) => {
        const isSukun = char === '0' || char === 'o' || char === 'O';
        return (
          <div
            key={index}
            className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold shadow-sm
              ${isSukun 
                ? 'bg-rose-100 text-rose-700 border border-rose-200' 
                : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
              }`}
            title={isSukun ? 'ساكن' : 'متحرك'}
          >
            {isSukun ? 'ْ' : '/'}
          </div>
        );
      })}
    </div>
  );
};

export default PatternVisualizer;
