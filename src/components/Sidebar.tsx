import { useState } from 'react';
import type { Snippet } from '../lib/supabase';
import { Search, Hash, LayoutGrid, Clock } from 'lucide-react';

export function Sidebar({ snippets, onLoadSnippet }: { snippets: Snippet[], onLoadSnippet: (s: Snippet) => void }) {
  const [search, setSearch] = useState('');

  const filtered = snippets.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="w-80 border-r border-slate-800 bg-slate-900/90 flex flex-col h-full shrink-0">
      <div className="p-4 border-b border-slate-800/80">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search snippets or tags..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-slate-800/50 border border-slate-700/50 text-white text-sm rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all placeholder-slate-500"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        {filtered.length === 0 ? (
          <div className="text-center text-slate-500 text-sm mt-8 flex flex-col items-center gap-2">
            <LayoutGrid className="w-8 h-8 opacity-20" />
            <p>No snippets found.</p>
          </div>
        ) : (
          filtered.map(snippet => (
            <button
              key={snippet.id}
              onClick={() => onLoadSnippet(snippet)}
              className="w-full text-left p-4 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:border-emerald-500/50 hover:bg-slate-800/80 transition-all group flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors truncate">{snippet.name}</span>
                <Clock className="w-3 h-3 text-slate-600" />
              </div>
              {snippet.tags && snippet.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {snippet.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-slate-700/50 text-[10px] font-medium text-slate-300 border border-slate-600/50">
                      <Hash className="w-2.5 h-2.5 opacity-70" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
