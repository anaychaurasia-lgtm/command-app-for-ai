export interface Template {
  id: string;
  name: string;
  vibe: string;
  code: string;
  tags: string[];
  category: 'Cards' | 'Forms' | 'Stats' | 'Navigation' | 'Creative';
}

export const TEMPLATES: Template[] = [
  {
    id: 'glass-card',
    name: 'Emerald Glass Card',
    vibe: 'glassy minimalist emerald card',
    tags: ['ui', 'glassmorphism'],
    category: 'Cards',
    code: `function GeneratedComponent() {
  return (
    <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl text-center">
      <div className="w-16 h-16 bg-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)]">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Success!</h2>
      <p className="text-emerald-100/70">Your component has been generated with a premium glassy vibe.</p>
    </div>
  );
}`
  },
  {
    id: 'cyber-stats',
    name: 'Cyberpunk Stats',
    vibe: 'neon cyberpunk stats dashboard',
    tags: ['ui', 'cyberpunk', 'dashboard'],
    category: 'Stats',
    code: `function GeneratedComponent() {
  return (
    <div className="p-6 bg-slate-900 border-2 border-pink-500 rounded-none shadow-[0_0_15px_rgba(236,72,153,0.3)] font-mono">
      <div className="flex items-center gap-3 mb-6 border-b border-pink-500/30 pb-3">
        <div className="w-3 h-3 bg-pink-500 animate-pulse" />
        <h3 className="text-pink-500 font-bold uppercase tracking-[0.2em]">System Status</h3>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-pink-500/5 border border-pink-500/20">
          <div className="text-[10px] text-pink-500/50 uppercase">CPU LOAD</div>
          <div className="text-2xl text-pink-400 font-black">84.2%</div>
        </div>
        <div className="p-4 bg-cyan-500/5 border border-cyan-500/20">
          <div className="text-[10px] text-cyan-500/50 uppercase">MEMORY</div>
          <div className="text-2xl text-cyan-400 font-black">12.4GB</div>
        </div>
      </div>
    </div>
  );
}`
  },
  {
    id: 'minimal-login',
    name: 'Sleek Login',
    vibe: 'minimalist clean login form white',
    tags: ['form', 'auth'],
    category: 'Forms',
    code: `function GeneratedComponent() {
  return (
    <div className="w-full max-w-sm bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-6">Welcome back</h2>
      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Email</label>
          <input className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none transition-all" placeholder="name@company.com" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Password</label>
          <input className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none transition-all" type="password" />
        </div>
        <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold py-3 rounded-xl shadow-lg shadow-emerald-500/20 transition-all mt-4">
          Sign In
        </button>
      </div>
    </div>
  );
}`
  },
  {
    id: 'floating-nav',
    name: 'Floating Navbar',
    vibe: 'floating navigation menu dark',
    tags: ['nav', 'ui'],
    category: 'Navigation',
    code: `function GeneratedComponent() {
  return (
    <nav className="flex items-center gap-2 p-2 bg-slate-800/80 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl">
      <button className="px-4 py-2 bg-emerald-500 text-slate-900 font-bold text-sm rounded-xl">Home</button>
      <button className="px-4 py-2 text-slate-400 hover:text-white font-bold text-sm rounded-xl transition-all">Projects</button>
      <button className="px-4 py-2 text-slate-400 hover:text-white font-bold text-sm rounded-xl transition-all">Analytics</button>
      <div className="w-px h-4 bg-slate-700 mx-2" />
      <button className="w-10 h-10 flex items-center justify-center bg-slate-700 rounded-xl hover:bg-slate-600 transition-all">
         <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      </button>
    </nav>
  );
}`
  },
  {
    id: 'fun-pulse',
    name: 'Creative Pulse',
    vibe: 'fun interactive animated creative',
    tags: ['creative', 'animation'],
    category: 'Creative',
    code: `function GeneratedComponent() {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center group cursor-pointer">
      <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-20 group-hover:opacity-40 transition-opacity" />
      <div className="absolute inset-4 bg-emerald-500/20 rounded-full blur-xl" />
      <div className="relative z-10 w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl transform transition-transform group-hover:scale-110">
        <span className="text-slate-900 font-black text-xl">VIBE</span>
      </div>
    </div>
  );
}`
  },
  {
    id: 'data-grid',
    name: 'Modern Data Grid',
    vibe: 'table data grid useful analytics',
    tags: ['useful', 'data'],
    category: 'Stats',
    code: `function GeneratedComponent() {
  const data = [
    { id: 1, name: 'Analytics Pro', status: 'Active', usage: '84%' },
    { id: 2, name: 'Cloud Sync', status: 'Pending', usage: '12%' },
    { id: 3, name: 'Security Core', status: 'Active', usage: '95%' },
  ];
  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="px-6 py-4 border-b border-slate-800 bg-slate-800/30 flex justify-between items-center">
        <h3 className="font-bold text-white">Project Assets</h3>
        <button className="text-xs bg-emerald-500 text-slate-900 px-3 py-1 rounded-lg font-bold">New Item</button>
      </div>
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-950/50 text-slate-500 uppercase text-[10px] font-bold">
          <tr>
            <th className="px-6 py-3">Service</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3">Efficiency</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {data.map(item => (
            <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
              <td className="px-6 py-4 font-medium text-slate-200">{item.name}</td>
              <td className="px-6 py-4">
                <span className={\`px-2 py-0.5 rounded-full text-[10px] \${item.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}\`}>
                  {item.status}
                </span>
              </td>
              <td className="px-6 py-4 font-mono text-slate-400">{item.usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`
  },
  {
    id: 'feature-showcase',
    name: 'Feature Bento',
    vibe: 'bento grid showcase useful',
    tags: ['useful', 'layout'],
    category: 'Creative',
    code: `function GeneratedComponent() {
  return (
    <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[400px] w-full max-w-4xl">
      <div className="col-span-2 row-span-2 bg-emerald-500 rounded-3xl p-8 flex flex-col justify-end group cursor-pointer overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 transform group-hover:scale-110 transition-transform">
          <svg className="w-32 h-32 text-slate-900/10" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        </div>
        <h3 className="text-3xl font-black text-slate-900 leading-tight">Mastering<br/>Modern Design</h3>
        <p className="text-slate-900/60 mt-4 font-medium">Bento grids are the new standard for showcases.</p>
      </div>
      <div className="col-span-2 bg-slate-800 rounded-3xl p-6 border border-slate-700 hover:border-emerald-500/50 transition-all">
        <div className="w-10 h-10 bg-slate-700 rounded-xl mb-4" />
        <h4 className="font-bold text-white">Fast Execution</h4>
        <p className="text-slate-400 text-xs mt-1">Optimized for speed and performance across all platforms.</p>
      </div>
      <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700">
        <div className="text-2xl font-black text-emerald-500">99%</div>
        <div className="text-[10px] text-slate-500 uppercase mt-1">Uptime</div>
      </div>
      <div className="bg-slate-900 rounded-3xl p-6 border-2 border-dashed border-slate-800 flex items-center justify-center">
        <button className="text-slate-600 hover:text-emerald-500 transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
        </button>
      </div>
    </div>
  );
}`
  }
];
