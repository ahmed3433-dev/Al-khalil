import React from 'react';
import { Tafila } from '../types';

interface TafilaBreakdownProps {
  tafilat: Tafila[];
}

const TafilaBreakdown: React.FC<TafilaBreakdownProps> = ({ tafilat }) => {
  return (
    <div className="flex flex-wrap gap-2 justify-start" dir="rtl">
      {tafilat.map((t, idx) => (
        <div key={idx} className="flex-1 min-w-[110px] max-w-[160px] flex flex-col bg-white border border-stone-200 rounded-lg shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          
          {/* Header: Original Text Segment */}
          <div className="bg-stone-50 px-2 py-2 border-b border-stone-100 text-center">
             <span className="text-sm text-stone-500 font-serif block truncate" title={t.original}>
               {t.original}
             </span>
          </div>
          
          <div className="p-3 flex flex-col items-center justify-center flex-grow bg-gradient-to-b from-white to-stone-50/50">
            {/* Main: Phonetic Part (The requested feature) */}
            <span className="text-2xl font-bold font-serif text-amber-800 mb-2 leading-relaxed text-center" style={{ wordSpacing: '0.1em' }}>
                {t.phoneticPart}
            </span>
            
            {/* Symbol */}
            <span className="text-xs font-bold text-stone-400 dir-ltr font-mono tracking-[0.3em] mb-1">
                {t.symbol}
            </span>
          </div>

          {/* Footer: Tafila Name */}
          <div className="bg-indigo-50/50 px-2 py-1.5 text-center border-t border-indigo-50">
            <span className="text-xs text-indigo-700 font-bold">
                {t.name}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TafilaBreakdown;