import { VIBE_CATEGORIES, VIBE_THEMES } from '../lib/ai';
import { motion } from 'framer-motion';
import { Sparkles, Palette, ChevronRight, Zap, Paintbrush, Layers } from 'lucide-react';
import { clsx } from 'clsx';

interface InspirationPanelProps {
  onSelectVibe: (vibe: string) => void;
  currentTheme: string;
  onSelectTheme: (theme: string) => void;
}

export function InspirationPanel({ onSelectVibe, currentTheme, onSelectTheme }: InspirationPanelProps) {
  return (
    <div className="flex flex-col h-full bg-slate-900/50 backdrop-blur-sm border-l border-slate-800 w-80 shrink-0 overflow-hidden">
      <div className="p-4 border-b border-slate-800">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400" />
          Creative Studio
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
        {/* Fun Stuff - NEW */}
        <section>
          <h3 className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-3 flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-pink-500" />
            Fun Stuff
          </h3>
          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => onSelectVibe("Random Mix")}
              className="w-full py-2 bg-gradient-to-r from-pink-500/10 to-violet-500/10 hover:from-pink-500/20 hover:to-violet-500/20 border border-pink-500/20 text-[11px] text-pink-400 font-bold rounded-xl transition-all"
            >
              Surprise Me (Random Mix)
            </button>
            <button
              onClick={() => onSelectVibe("Mix current with glass")}
              className="w-full py-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-[10px] text-slate-400 hover:text-white rounded-xl transition-all"
            >
              Glassify Current Vibe
            </button>
          </div>
        </section>

        {/* Quick Stylers */}
        <section>
          <h3 className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-3 flex items-center gap-2">
            <Paintbrush className="w-3 h-3" />
            Quick Stylers
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {["Make it Glassy", "Neon Glow", "Ultra Rounded", "Flat Design"].map((style) => (
              <button
                key={style}
                onClick={() => onSelectVibe(style)}
                className="px-2 py-1.5 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 text-[10px] text-slate-400 hover:text-white rounded-lg transition-all"
              >
                {style}
              </button>
            ))}
          </div>
        </section>

        {/* Asset Library */}
        <section>
          <h3 className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-3 flex items-center gap-2">
            <Zap className="w-3 h-3 text-amber-500" />
            Asset Library
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-[9px] text-slate-600 uppercase font-bold mb-2">Vibrant Palettes</p>
              <div className="flex gap-2">
                {['#10b981', '#f43f5e', '#3b82f6', '#8b5cf6', '#f59e0b'].map(color => (
                  <button 
                    key={color} 
                    onClick={() => { navigator.clipboard.writeText(color); alert('Color copied!'); }}
                    className="w-6 h-6 rounded-md border border-slate-700 hover:scale-110 transition-transform shadow-lg" 
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="text-[9px] text-slate-600 uppercase font-bold mb-2">Common Utilities</p>
              <div className="flex flex-wrap gap-1.5">
                {['backdrop-blur-xl', 'shadow-2xl', 'rounded-3xl', 'animate-pulse', 'bg-grid-white'].map(util => (
                  <button 
                    key={util}
                    onClick={() => { navigator.clipboard.writeText(util); alert('Utility copied!'); }}
                    className="text-[9px] px-2 py-1 bg-slate-800 border border-slate-700 rounded-md text-slate-400 hover:text-white transition-all"
                  >
                    {util}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Layout Helpers - NEW */}
        <section>
          <h3 className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-3 flex items-center gap-2">
            <Layers className="w-3 h-3" />
            Layout Helpers
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {[
              { name: "3-Column Grid", vibe: "grid grid-cols-3 gap-4" },
              { name: "Sticky Header", vibe: "sticky top-0 z-50 backdrop-blur" },
              { name: "Centered Modal", vibe: "fixed inset-0 flex items-center justify-center" }
            ].map(helper => (
              <button
                key={helper.name}
                onClick={() => onSelectVibe(helper.vibe)}
                className="w-full text-left px-3 py-2 bg-slate-800/30 hover:bg-slate-800 border border-slate-700/50 rounded-xl flex items-center justify-between group transition-all"
              >
                <span className="text-[11px] text-slate-300 group-hover:text-emerald-400">{helper.name}</span>
                <ChevronRight className="w-3 h-3 text-slate-700 group-hover:text-emerald-400" />
              </button>
            ))}
          </div>
        </section>

        {/* Vibe Themes */}
        <section>
          <h3 className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-3 flex items-center gap-2">
            <Palette className="w-3 h-3" />
            Vibe Presets
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {Object.keys(VIBE_THEMES).map((theme) => (
              <button
                key={theme}
                onClick={() => onSelectTheme(theme)}
                className={clsx(
                  "px-3 py-2 rounded-lg text-xs font-medium border transition-all capitalize",
                  currentTheme === theme 
                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                    : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
                )}
              >
                {theme}
              </button>
            ))}
          </div>
        </section>

        {/* Component Templates */}
        {VIBE_CATEGORIES.map((cat) => (
          <section key={cat.name}>
            <h3 className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-2 flex items-center gap-2">
              <Layers className="w-3 h-3" />
              {cat.name}
            </h3>
            <div className="space-y-1.5">
              {cat.suggestions.map((suggestion) => (
                <motion.button
                  key={suggestion}
                  whileHover={{ x: 4 }}
                  onClick={() => onSelectVibe(suggestion)}
                  className="w-full text-left p-2 rounded-lg bg-slate-800/30 hover:bg-slate-800 border border-slate-700/50 hover:border-emerald-500/30 transition-all group flex items-center justify-between"
                >
                  <span className="text-xs text-slate-300 group-hover:text-white transition-colors">{suggestion}</span>
                  <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-emerald-400 transition-all opacity-0 group-hover:opacity-100" />
                </motion.button>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="p-4 bg-emerald-500/5 border-t border-slate-800">
        <p className="text-[10px] text-slate-400 leading-relaxed">
          The Creative Studio runs locally on your machine. No API keys required.
        </p>
      </div>
    </div>
  );
}
