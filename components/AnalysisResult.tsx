import React from 'react';
import { AnalysisResult as ResultType, Hemistich } from '../types';
import PatternVisualizer from './PatternVisualizer';
import TafilaBreakdown from './TafilaBreakdown';
import { BookOpen, Layers, PenTool, Music } from 'lucide-react';

interface AnalysisResultProps {
  result: ResultType;
}

const HemistichDisplay: React.FC<{ data: Hemistich, label: string }> = ({ data, label }) => (
  <div className="bg-white rounded-xl p-5 border border-stone-200 shadow-sm mb-6 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-2 h-full bg-amber-500/20"></div>
    
    <div className="flex justify-between items-center mb-4 border-b border-stone-100 pb-2">
       <span className="text-sm font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full">{label}</span>
    </div>
    
    {/* Original Text */}
    <h3 className="text-2xl md:text-3xl font-poetry text-stone-900 mb-6 leading-loose text-center">
      {data.text}
    </h3>

    {/* Stage 1: Phonetic Writing */}
    <div className="mb-6 bg-stone-50 p-4 rounded-lg border border-stone-100">
        <div className="flex items-center gap-2 mb-2">
            <div className="bg-blue-100 p-1 rounded">
                <PenTool className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-sm font-bold text-stone-600">المرحلة الأولى: الكتابة العروضية (ما يُنطق يكتب)</span>
        </div>
        <p className="text-lg font-serif text-blue-800 tracking-wide leading-relaxed px-2">
            {data.phonetic}
        </p>
        <p className="text-[10px] text-stone-400 mt-1 mr-2">
            * تم فك التشديد وحذف الحروف الصامتة
        </p>
    </div>

    {/* Stage 2: Scansion */}
    <div className="space-y-4">
        <div>
            <div className="flex items-center gap-2 mb-2">
                <div className="bg-emerald-100 p-1 rounded">
                    <Music className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="text-sm font-bold text-stone-600">المرحلة الثانية: التقطيع والتفاعيل</span>
            </div>
            
            <div className="bg-stone-50 p-4 rounded-lg border border-stone-100 overflow-x-auto">
                {/* Visual Pattern */}
                <div className="mb-4 flex justify-end">
                     <PatternVisualizer pattern={data.pattern} />
                </div>
                
                {/* Tafila Cards */}
                <TafilaBreakdown tafilat={data.tafilat} />
            </div>
        </div>
    </div>
  </div>
);

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result }) => {
  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      
      {/* Header Card */}
      <div className="bg-gradient-to-br from-stone-800 to-stone-900 text-white p-6 rounded-xl shadow-lg mb-8 relative overflow-hidden border-b-4 border-amber-500">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 pointer-events-none blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
                <div className="flex items-center gap-2 mb-2 text-amber-400">
                    <Layers className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-widest">نتيجة التحليل</span>
                </div>
                <h2 className="text-4xl font-bold font-sans mb-3">{result.meter}</h2>
                <p className="text-stone-300 text-base font-light max-w-2xl leading-relaxed">{result.summary}</p>
            </div>
        </div>
      </div>

      {/* Verses List */}
      <div className="space-y-12">
        {result.verses.map((verse, index) => (
          <div key={index} className="relative">
             <div className="flex items-center gap-4 mb-4">
                 <div className="w-8 h-8 flex items-center justify-center bg-stone-800 text-amber-400 rounded-full font-bold font-serif shadow-md border-2 border-stone-700">
                    {index + 1}
                 </div>
                 <div className="h-px bg-stone-300 flex-grow"></div>
                 <span className="text-stone-400 text-xs font-medium">البيت {index + 1}</span>
             </div>

             <div className="grid lg:grid-cols-2 gap-6">
                <HemistichDisplay data={verse.first} label="الصدر" />
                {verse.second && <HemistichDisplay data={verse.second} label="العجز" />}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnalysisResult;