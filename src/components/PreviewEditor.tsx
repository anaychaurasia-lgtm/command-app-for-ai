import { useState } from 'react';
import { LiveProvider, LiveEditor, LiveError, LivePreview } from 'react-live';
import { TerminalSquare, LayoutTemplate, Monitor, Tablet, Smartphone, Copy, Check } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

export function PreviewEditor({ code, onChangeCode, suggestions, onRefreshSuggestions, isRefreshingSuggestions }: any) {
  const [activeTab, setActiveTab] = useState<'split' | 'editor' | 'preview'>('split');
  const [previewSize, setPreviewSize] = useState<'sm' | 'md' | 'lg'>('lg');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sizes = {
    sm: 'max-w-[375px]',
    md: 'max-w-[768px]',
    lg: 'max-w-full'
  };

  return (
    <LiveProvider code={code} enableTypeScript={false}>
      <div className="flex flex-col h-full w-full bg-[#0d1117]">
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/50 p-2 shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex bg-slate-800/50 p-1 rounded-lg">
              <button 
                onClick={() => setActiveTab('editor')}
                className={clsx("px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-2 transition-all", activeTab === 'editor' ? "bg-slate-700 text-white shadow" : "text-slate-400 hover:text-slate-200")}
              >
                <TerminalSquare className="w-3.5 h-3.5" /> Editor
              </button>
              <button 
                onClick={() => setActiveTab('preview')}
                className={clsx("px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-2 transition-all", activeTab === 'preview' ? "bg-slate-700 text-white shadow" : "text-slate-400 hover:text-slate-200")}
              >
                <LayoutTemplate className="w-3.5 h-3.5" /> Preview
              </button>
              <button 
                onClick={() => setActiveTab('split')}
                className={clsx("px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-2 transition-all", activeTab === 'split' ? "bg-slate-700 text-white shadow" : "text-slate-400 hover:text-slate-200")}
              >
                Split View
              </button>
            </div>

            {(activeTab === 'preview' || activeTab === 'split') && (
              <div className="flex items-center gap-1 bg-slate-800/30 p-1 rounded-lg border border-slate-700/30">
                <button onClick={() => setPreviewSize('sm')} className={clsx("p-1.5 rounded-md transition-all", previewSize === 'sm' ? "bg-slate-700 text-emerald-400 shadow" : "text-slate-500 hover:text-slate-300")}><Smartphone size={14} /></button>
                <button onClick={() => setPreviewSize('md')} className={clsx("p-1.5 rounded-md transition-all", previewSize === 'md' ? "bg-slate-700 text-emerald-400 shadow" : "text-slate-500 hover:text-slate-300")}><Tablet size={14} /></button>
                <button onClick={() => setPreviewSize('lg')} className={clsx("p-1.5 rounded-md transition-all", previewSize === 'lg' ? "bg-slate-700 text-emerald-400 shadow" : "text-slate-500 hover:text-slate-300")}><Monitor size={14} /></button>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-3">
            <AnimatePresence mode="wait">
              {suggestions && suggestions.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 hidden lg:flex"
                >
                  <span className="text-[10px] text-emerald-500/50 uppercase font-bold tracking-widest">Feedback:</span>
                  <div className="flex gap-2">
                    {suggestions.map((s: string, i: number) => (
                      <span key={i} className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20 whitespace-nowrap">
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              onClick={onRefreshSuggestions}
              disabled={isRefreshingSuggestions}
              className="p-1.5 hover:bg-slate-800 rounded-md text-slate-500 hover:text-emerald-400 transition-all"
              title="Get Smart Feedback"
            >
              <LayoutTemplate className={clsx("w-4 h-4", isRefreshingSuggestions && "animate-spin")} />
            </button>

            <button 
              onClick={handleCopy}
              className={clsx(
                "px-3 py-1.5 text-[10px] font-bold rounded-lg border transition-all uppercase tracking-wider flex items-center gap-2",
                copied ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
              )}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? 'Copied' : 'Copy Code'}
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {(activeTab === 'split' || activeTab === 'editor') && (
            <div className={clsx("h-full border-slate-800 flex flex-col bg-[#0d1117] overflow-hidden", activeTab === 'split' ? "w-1/2 border-r" : "w-full")}>
              <div className="flex-1 overflow-auto p-4 custom-scrollbar">
                <LiveEditor onChange={onChangeCode} className="font-mono text-sm leading-relaxed" />
              </div>
            </div>
          )}
          
          {(activeTab === 'split' || activeTab === 'preview') && (
            <div className={clsx("h-full flex flex-col relative bg-slate-900 overflow-hidden", activeTab === 'split' ? "w-1/2" : "w-full")}>
              <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
              <div className="flex-1 overflow-auto p-8 flex flex-col items-center relative z-10 custom-scrollbar">
                <div className={clsx("w-full transition-all duration-300 ease-in-out border border-slate-800/50 rounded-xl bg-slate-950/50 shadow-2xl p-4", sizes[previewSize])}>
                  <LivePreview className="w-full" />
                </div>
              </div>
              <LiveError className="bg-red-900/20 text-red-400 text-xs p-4 font-mono border-t border-red-900/30 overflow-auto max-h-40 shrink-0" />
            </div>
          )}
        </div>
      </div>
    </LiveProvider>
  );
}
