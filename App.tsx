import React, { useState, useEffect } from 'react';
import { analyzePoetry, generatePoem } from './services/geminiService';
import { AnalysisResult as ResultType, GeneratedPoem, GenerateOptions } from './types';
import AnalysisResult from './components/AnalysisResult';
import { Sparkles, Feather, AlertCircle, PenTool, Search, ArrowLeft, Key, ExternalLink } from 'lucide-react';

const DEFAULT_POEM = `ألا ليت شعري هل أبيتنّ ليلةً
بوادي القرى إني إذن لسعيد`;

const METERS = ["الطويل", "البسيط", "الكامل", "الوافر", "الخفيف", "المتقارب", "الرمل", "الرجز"];
const MOODS = ["فصيح كلاسيكي", "رومانسي", "حماسي وفخر", "حزين ورثاء", "حكم ومواعظ"];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'analyze' | 'generate'>('analyze');
  const [hasUserKey, setHasUserKey] = useState<boolean>(false);
  
  const [inputText, setInputText] = useState<string>(DEFAULT_POEM);
  const [analysisResult, setAnalysisResult] = useState<ResultType | null>(null);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);

  const [topic, setTopic] = useState<string>('');
  const [selectedMeter, setSelectedMeter] = useState<string>('');
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [generatedPoem, setGeneratedPoem] = useState<GeneratedPoem | null>(null);
  const [generating, setGenerating] = useState<boolean>(false);
  const [generateError, setGenerateError] = useState<string | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      const aistudio = (window as any).aistudio;
      if (aistudio && typeof aistudio.hasSelectedApiKey === 'function') {
        const hasKey = await aistudio.hasSelectedApiKey();
        setHasUserKey(hasKey);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio && typeof aistudio.openSelectKey === 'function') {
      await aistudio.openSelectKey();
      setHasUserKey(true);
    }
  };

  const performAnalysis = async (text: string) => {
    if (!text.trim()) return;
    setAnalyzing(true);
    setAnalyzeError(null);
    setAnalysisResult(null);
    try {
      const data = await analyzePoetry(text);
      setAnalysisResult(data);
    } catch (err: any) {
      setAnalyzeError(err.message);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setGenerating(true);
    setGenerateError(null);
    setGeneratedPoem(null);
    try {
      const data = await generatePoem({ topic, meter: selectedMeter || undefined, mood: selectedMood || undefined });
      setGeneratedPoem(data);
    } catch (err: any) {
      setGenerateError(err.message);
    } finally {
      setGenerating(false);
    }
  };

  const handleTransfer = () => {
    if (generatedPoem) {
      const text = generatedPoem.verses.join('\n');
      setInputText(text);
      setActiveTab('analyze');
      performAnalysis(text);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-stone-800 pb-20 font-sans">
      {!hasUserKey && (
        <div className="bg-amber-50 border-b border-amber-200 py-2 px-4 flex items-center justify-center gap-4 text-xs">
          <span className="text-amber-800 font-medium">يفضل استخدام مفتاح API خاص بك لتجنب حدود الاستخدام.</span>
          <button onClick={handleSelectKey} className="bg-amber-600 text-white px-3 py-1 rounded font-bold flex items-center gap-1 hover:bg-amber-700">
            <Key className="w-3 h-3" /> اختيار مفتاح
          </button>
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-amber-600 hover:underline flex items-center gap-1">
            الفوترة <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      <header className="bg-stone-900 text-stone-100 pt-10 pb-20 px-4 shadow-xl border-b-4 border-amber-600 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
        <div className="relative z-10">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-stone-800 rounded-full flex items-center justify-center border-2 border-amber-500 shadow-lg">
              <Feather className="w-8 h-8 text-amber-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-amber-50 mb-3">الخليل للأدب العربي</h1>
          <p className="text-stone-400 text-lg font-light">تحليل عروضي دقيق & تأليف شعري بليغ</p>
        </div>
      </header>

      <main className="container mx-auto px-4 -mt-12 relative z-20">
        <div className="max-w-3xl mx-auto mb-8 flex justify-center">
          <div className="bg-white p-1.5 rounded-full shadow-lg border border-stone-200 inline-flex gap-2">
            <button onClick={() => setActiveTab('analyze')} className={`px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 ${activeTab === 'analyze' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-500 hover:bg-stone-100'}`}>
              <Search className="w-4 h-4" /> المحلل العروضي
            </button>
            <button onClick={() => setActiveTab('generate')} className={`px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 ${activeTab === 'generate' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-500 hover:bg-stone-100'}`}>
              <PenTool className="w-4 h-4" /> الشاعر الآلي
            </button>
          </div>
        </div>

        {activeTab === 'analyze' ? (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 border border-stone-100">
              <label className="block text-stone-600 font-bold mb-3 text-lg">أدخل الأبيات الشعرية:</label>
              <textarea className="w-full h-40 p-4 bg-stone-50 border-2 border-stone-200 rounded-lg text-xl font-poetry focus:border-amber-500 outline-none" value={inputText} onChange={(e) => setInputText(e.target.value)} dir="rtl" />
              <div className="mt-6 flex justify-center">
                <button onClick={() => performAnalysis(inputText)} disabled={analyzing} className="bg-stone-800 text-amber-400 px-8 py-3 rounded-full font-bold flex items-center gap-3 disabled:opacity-50">
                  {analyzing ? <div className="animate-spin h-5 w-5 border-2 border-amber-400 border-t-transparent rounded-full" /> : <Search className="w-5 h-5" />}
                  تحليل القصيدة
                </button>
              </div>
            </div>
            {analyzeError && <div className="mt-6 bg-red-50 border-r-4 border-red-500 p-4 rounded text-red-700 flex items-start gap-2"><AlertCircle className="w-5 h-5 mt-0.5" /> {analyzeError}</div>}
            {analysisResult && <div className="mt-10"><AnalysisResult result={analysisResult} /></div>}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 border border-stone-100">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="col-span-2">
                  <label className="block text-stone-600 font-bold mb-2">موضوع القصيدة</label>
                  <textarea className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:border-amber-500 outline-none h-24" placeholder="عن ماذا تريد القصيدة؟" value={topic} onChange={(e) => setTopic(e.target.value)} />
                </div>
                <div>
                  <label className="block text-stone-600 font-bold mb-2">البحر</label>
                  <select className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg" value={selectedMeter} onChange={(e) => setSelectedMeter(e.target.value)}>
                    <option value="">تلقائي</option>
                    {METERS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-stone-600 font-bold mb-2">الأسلوب</label>
                  <select className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg" value={selectedMood} onChange={(e) => setSelectedMood(e.target.value)}>
                    <option value="">تلقائي</option>
                    {MOODS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex justify-center">
                <button onClick={handleGenerate} disabled={generating} className="bg-amber-600 text-white px-8 py-3 rounded-full font-bold flex items-center gap-3 disabled:opacity-50">
                  {generating ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Sparkles className="w-5 h-5" />}
                  نظم القصيدة
                </button>
              </div>
            </div>
            {generateError && <div className="mt-6 bg-red-50 border-r-4 border-red-500 p-4 rounded text-red-700 flex items-start gap-2"><AlertCircle className="w-5 h-5 mt-0.5" /> {generateError}</div>}
            {generatedPoem && (
              <div className="mt-8 bg-[#fffcf5] border border-stone-200 rounded-xl shadow-xl p-8 text-center relative overflow-hidden">
                <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block">{generatedPoem.meter}</span>
                <h2 className="text-3xl font-bold font-serif text-stone-900 mb-8">{generatedPoem.title}</h2>
                <div className="space-y-6 mb-8">
                  {generatedPoem.verses.map((v, i) => <p key={i} className="text-2xl font-poetry text-stone-800">{v}</p>)}
                </div>
                <p className="text-stone-500 italic text-sm mb-6">{generatedPoem.explanation}</p>
                <button onClick={handleTransfer} className="text-amber-600 font-bold flex items-center gap-2 mx-auto hover:text-amber-700">
                  <span>تحليل الوزن</span> <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </main>
      <footer className="mt-20 py-6 text-center text-stone-400 text-sm">
        <p>&copy; {new Date().getFullYear()} الخليل لتحليل ونظم الشعر العربي</p>
      </footer>
    </div>
  );
};

export default App;