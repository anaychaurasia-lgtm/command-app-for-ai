import { Sparkles, Wand2, Lightbulb, Zap } from 'lucide-react';
import { clsx } from 'clsx';

const SUGGESTIONS = [
  "Glassmorphism Credit Card",
  "Neumorphic Toggle Switch",
  "Glowing Dashboard Header",
  "Animated Stats Grid",
  "Sleek Authentication Form"
];

export function VibeInput({ vibe, setVibe, onGenerate, onRefine, isGenerating, isRefining }: any) {
  const maxLength = 500;
  const progress = (vibe.length / maxLength) * 100;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-2xl flex flex-col gap-4 relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-1 bg-slate-800">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(progress, 100)}%` }}
          className={clsx("h-full transition-colors duration-500", progress > 90 ? "bg-amber-500" : "bg-emerald-500")}
        />
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
          <Sparkles className="w-4 h-4" />
          <span className="uppercase tracking-widest text-[10px]">Command Vibe</span>
        </div>
        <span className={clsx("text-[10px] font-mono", progress > 90 ? "text-amber-500" : "text-slate-500")}>
          {vibe.length} / {maxLength}
        </span>
      </div>
      
      <div className="flex gap-4 items-stretch h-36">
        <div className="flex-1 relative">
          <textarea
            value={vibe}
            onChange={(e) => setVibe(e.target.value.slice(0, maxLength))}
            placeholder="e.g., A minimalist pricing card with a glowing primary button, dark theme, glassy effect..."
            className="w-full bg-slate-950/50 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 resize-none placeholder-slate-700 transition-all h-full custom-scrollbar"
          />
          {vibe && (
            <button 
              onClick={() => setVibe('')}
              className="absolute top-2 right-2 p-1.5 bg-slate-800/80 hover:bg-slate-700 text-slate-500 hover:text-white rounded-md transition-all opacity-0 group-hover:opacity-100"
            >
              <Zap size={12} className="rotate-12" />
            </button>
          )}
        </div>

        <div className="flex flex-col gap-3 shrink-0 w-48">
          <button
            onClick={onGenerate}
            disabled={!vibe.trim() || isGenerating || isRefining}
            className={clsx(
              "flex-1 rounded-xl font-bold text-sm flex flex-col justify-center items-center gap-1 transition-all shadow-[0_0_20px_rgba(0,0,0,0.3)]",
              vibe.trim() && !isGenerating && !isRefining
                ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] hover:-translate-y-0.5 active:translate-y-0" 
                : "bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700/50"
            )}
          >
            {isGenerating ? (
              <Wand2 className="w-6 h-6 animate-spin text-slate-900" />
            ) : (
              <Wand2 className="w-6 h-6" />
            )}
            <span className="text-[10px] uppercase tracking-tighter font-black">
              {isGenerating ? "Casting Spell..." : "Generate Magic"}
            </span>
          </button>
          
          <button
            onClick={onRefine}
            disabled={!vibe.trim() || isGenerating || isRefining}
            className={clsx(
              "h-14 rounded-xl font-bold text-[10px] flex items-center justify-center gap-2 transition-all border uppercase tracking-wider",
              vibe.trim() && !isGenerating && !isRefining
                ? "bg-slate-800 text-emerald-400 border-emerald-500/20 hover:bg-slate-750 hover:border-emerald-500/40" 
                : "bg-slate-800 text-slate-600 cursor-not-allowed border-slate-700"
            )}
          >
            {isRefining ? (
              <Zap className="w-4 h-4 animate-pulse text-amber-400" />
            ) : (
              <Lightbulb className="w-4 h-4" />
            )}
            {isRefining ? "Refining..." : "Enhance Vibe"}
          </button>
        </div>
      </div>
    </div>
  );
}
