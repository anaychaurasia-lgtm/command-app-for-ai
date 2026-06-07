import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { VibeInput } from './components/VibeInput';
import { PreviewEditor } from './components/PreviewEditor';
import { InspirationPanel } from './components/InspirationPanel';
import { supabase } from './lib/supabase';
import type { Snippet } from './lib/supabase';
import { Terminal, Code2, Settings, History, Sparkles } from 'lucide-react';
import { generateComponent, refineVibe, suggestImprovements, VIBE_THEMES } from './lib/ai';
import { motion, AnimatePresence } from 'framer-motion';

const defaultCode = `
function GeneratedComponent() {
  return (
    <div className="p-8 bg-slate-800 rounded-xl shadow-2xl border border-slate-700 text-center">
      <h1 className="text-3xl font-bold text-emerald-400 mb-4">Hello Vibe</h1>
      <p className="text-slate-300">Describe your vibe to generate components.</p>
    </div>
  );
}
`.trim();

function App() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [currentCode, setCurrentCode] = useState(defaultCode);
  const [history, setHistory] = useState<string[]>([defaultCode]);
  const [vibe, setVibe] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isRefreshingSuggestions, setIsRefreshingSuggestions] = useState(false);
  const [currentSnippetName, setCurrentSnippetName] = useState('New Component');
  const [currentTags, setCurrentTags] = useState<string[]>(['ui', 'react']);
  const [theme, setTheme] = useState<keyof typeof VIBE_THEMES>('modern');
  const [showInspiration, setShowInspiration] = useState(true);

  useEffect(() => {
    fetchSnippets();
  }, []);

  const handleUndo = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      const previousCode = newHistory[newHistory.length - 1];
      setHistory(newHistory);
      setCurrentCode(previousCode);
    }
  };

  const fetchSnippets = async () => {
    try {
      const { data } = await supabase.from('snippets').select('*').order('created_at', { ascending: false });
      if (data) setSnippets(data);
    } catch (e) {
      console.error('Supabase fetch failed, probably missing credentials', e);
    }
  };

  const handleRefreshSuggestions = async () => {
    if (!currentCode) return;
    setIsRefreshingSuggestions(true);
    try {
      const newSuggestions = await suggestImprovements(currentCode, '');
      setSuggestions(newSuggestions);
    } catch (e: any) {
      console.error('Failed to get suggestions:', e);
    } finally {
      setIsRefreshingSuggestions(false);
    }
  };

  const handleGenerate = async () => {
    if (!vibe.trim()) return;

    setIsGenerating(true);
    try {
      const { code, name, tags } = await generateComponent(vibe, '', theme);
      setCurrentCode(code);
      setHistory(prev => [...prev, code]);
      setCurrentSnippetName(name);
      setCurrentTags(tags);
    } catch (e: any) {
      console.error('AI Generation failed:', e);
      alert('Generation failed: ' + e.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefine = async () => {
    if (!vibe.trim()) return;
    setIsRefining(true);
    try {
      const refined = await refineVibe(vibe, '');
      setVibe(refined);
    } catch (e: any) {
      console.error('AI Refinement failed:', e);
    } finally {
      setIsRefining(false);
    }
  };


  const handleSave = async () => {
    const newSnippet = {
      name: currentSnippetName,
      code: currentCode,
      tags: currentTags,
    };
    try {
      const { error } = await supabase.from('snippets').insert([newSnippet]);
      if (error) throw error;
      fetchSnippets();
    } catch (e) {
      console.error('Failed to save to Supabase:', e);
      const fakeSaved: Snippet = {
        ...newSnippet,
        id: Math.random().toString(),
        created_at: new Date().toISOString()
      };
      setSnippets([fakeSaved, ...snippets]);
    }
  };

  const handleExportCommand = () => {
    const prompt = `Antigravity, please add this component to my current project:\n\nName: ${currentSnippetName}\n\nCode:\n\`\`\`tsx\n${currentCode}\n\`\`\`\n\nPlease create the file and integrate it into the appropriate location.`;
    navigator.clipboard.writeText(prompt);
    alert('Prompt copied to clipboard! Paste it to Antigravity.');
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-200 overflow-hidden font-sans selection:bg-emerald-500/30 selection:text-emerald-200 relative">
      <div className="absolute inset-0 bg-grid-white pointer-events-none"></div>
      
      <Sidebar snippets={snippets} onLoadSnippet={(s) => { setCurrentCode(s.code); setCurrentSnippetName(s.name); setCurrentTags(s.tags); }} />
      
      <div className="flex flex-col flex-1 h-full overflow-hidden relative z-10">
        {/* Header */}
        <header className="h-16 border-b border-slate-800/80 bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center gap-3 text-emerald-500">
            <div className="p-1.5 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <Code2 size={20} />
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight">Vibe<span className="text-emerald-500">2</span>Code</h1>
          </div>
          <div className="flex items-center gap-3">
            <input 
              type="text" 
              value={currentSnippetName}
              onChange={(e) => setCurrentSnippetName(e.target.value)}
              className="bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all placeholder-slate-500"
              placeholder="Snippet Name"
            />
            <button 
              onClick={() => setShowInspiration(!showInspiration)}
              className={clsx("p-2 rounded-lg border transition-all", showInspiration ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400" : "bg-slate-800 border-slate-700 text-slate-400")}
              title="Inspiration"
            >
              <Sparkles size={20} />
            </button>
            <button 
              onClick={handleUndo}
              disabled={history.length <= 1}
              className={clsx("p-2 rounded-lg border transition-all", history.length > 1 ? "bg-slate-800 border-slate-700 text-slate-400 hover:text-white" : "bg-slate-800/50 border-slate-700/30 text-slate-600 cursor-not-allowed")}
              title="Undo Last Generation"
            >
              <History size={20} />
            </button>
            <button 
              onClick={handleSave}
              className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-medium rounded-lg shadow-sm transition-all flex items-center gap-2"
            >
              Save
            </button>
            <button 
              onClick={() => {
                if (confirm('Are you sure you want to reset your workspace?')) {
                  setCurrentCode(defaultCode);
                  setVibe('');
                  setHistory([defaultCode]);
                }
              }}
              className="p-2 bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-slate-700 rounded-lg transition-all"
              title="Reset Workspace"
            >
              <Zap size={20} />
            </button>
            <button 
              onClick={handleExportCommand}
              className="flex items-center gap-2 px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-900 text-sm font-semibold rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all"
            >
              <Terminal size={16} strokeWidth={2.5} />
              Export
            </button>
          </div>
        </header>

        <AnimatePresence>
        </AnimatePresence>


        <div className="flex flex-1 overflow-hidden">
          {/* Main Content Area */}
          <div className="flex flex-col flex-1 p-6 gap-6 overflow-hidden bg-slate-950/50">
            <div className="shrink-0">
              <VibeInput 
                vibe={vibe} 
                setVibe={setVibe} 
                onGenerate={handleGenerate} 
                onRefine={handleRefine}
                isGenerating={isGenerating} 
                isRefining={isRefining}
              />
            </div>

            <div className="flex-1 min-h-0 bg-slate-900 rounded-xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col">
              <PreviewEditor 
                code={currentCode} 
                onChangeCode={setCurrentCode} 
                suggestions={suggestions}
                onRefreshSuggestions={handleRefreshSuggestions}
                isRefreshingSuggestions={isRefreshingSuggestions}
              />
            </div>
          </div>

          {/* Inspiration Panel (Collapsible) */}
          <AnimatePresence>
            {showInspiration && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 320, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                className="h-full overflow-hidden"
              >
                <InspirationPanel 
                  onSelectVibe={setVibe} 
                  currentTheme={theme} 
                  onSelectTheme={(t) => setTheme(t as any)} 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default App;
