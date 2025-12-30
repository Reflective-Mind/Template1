import React, { useState, useEffect, useRef } from 'react';
import * as lucide from 'lucide-react';
import * as framerMotion from 'framer-motion';
import ReactDOM from 'react-dom/client';

/**
 * LUXURY REACT ENGINE - v4.1 (Stable Architect Edition)
 * * 🛠️ PLATFORM SUPPORT: 
 * - Tauri (.EXE / STEAM)
 * - Vercel / Netlify (WEB BROWSER)
 * - Localhost (WORKSHOP MODE)
 */

// --- ENVIRONMENT DETECTION ---
const ENV = {
  isLocal: typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'),
  isTauri: typeof window !== 'undefined' && (window.__TAURI__ !== undefined || window.navigator.userAgent.toLowerCase().includes('tauri')),
  isWebProd: typeof window !== 'undefined' && window.location.hostname !== 'localhost' && !window.navigator.userAgent.toLowerCase().includes('tauri')
};

// --- PRODUCTION AREA (Aurelian Final Build) ---
const FinalProject = () => {
  const { motion, AnimatePresence } = framerMotion;
  const { X, User, ShoppingBag, ArrowRight, MessageSquare } = lucide;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: 'system', text: 'Welcome back, Mr. Sterling. How may I assist your lifestyle today?' }
  ]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleConciergeSubmit = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    const userMsg = chatMessage;
    setChatMessage("");
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setTimeout(() => {
        setChatHistory(prev => [...prev, { 
            role: 'system', 
            text: `Initiating request for "${userMsg}". Your private advisor in Geneve has been notified.` 
        }]);
    }, 1000);
  };

  const COLLECTIONS = [
    { id: 1, title: "Horology", tagline: "Timeless Precision", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1200" },
    { id: 2, title: "Aviation", tagline: "Unbound Horizons", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1200" },
    { id: 3, title: "Real Estate", tagline: "Architectural Legacy", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200" }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] font-sans overflow-x-hidden selection:bg-[#C5A059] selection:text-black">
      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 px-6 lg:px-12 py-6 flex items-center justify-between ${scrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent'}`}>
        <button onClick={() => setIsMenuOpen(true)} className="group flex items-center gap-3">
          <div className="w-8 h-[1px] bg-[#C5A059] group-hover:w-12 transition-all duration-300"></div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#C5A059]">Explore</span>
        </button>
        <div className="absolute left-1/2 -translate-x-1/2 text-center pointer-events-none">
          <h1 className="text-2xl lg:text-3xl font-serif tracking-[0.2em] italic text-[#C5A059]">AURELIAN</h1>
          <p className="text-[8px] tracking-[0.5em] text-white/40 -mt-1 uppercase">Bespoke Excellence</p>
        </div>
        <div className="flex items-center gap-6">
          <ShoppingBag className="w-5 h-5 text-white/80 hover:text-[#C5A059] cursor-pointer" strokeWidth={1.2} />
          <User onClick={() => setConciergeOpen(true)} className="w-5 h-5 text-[#C5A059] cursor-pointer" strokeWidth={1.5} />
          {ENV.isTauri && <button className="ml-4 px-4 py-1 border border-white/10 rounded-full text-[9px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">Close</button>}
        </div>
      </nav>

      <main>
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" className="absolute inset-0 w-full h-full object-cover scale-105 animate-[slowZoom_20s_infinite_alternate]" alt="Hero" />
          <div className="relative z-20 text-center max-w-4xl px-6">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-block mb-4 text-[11px] tracking-[0.4em] uppercase text-[#C5A059]">Private Client Portal</motion.span>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-8xl font-serif leading-[1.1] mb-8 text-white">The Architecture <br /> <span className="italic">of Ambition</span></motion.h2>
            <button className="px-12 py-5 bg-[#C5A059] text-black text-[10px] uppercase font-black tracking-widest hover:bg-white transition-all">Request Entry</button>
          </div>
        </section>

        <section className="py-32 px-6 lg:px-24 grid grid-cols-1 md:grid-cols-12 gap-12 bg-[#0A0A0A]">
          {COLLECTIONS.map((col, idx) => (
            <motion.div key={col.id} whileHover={{ y: -10 }} className={`group relative ${idx === 1 ? 'md:col-span-5 md:mt-24' : idx === 0 ? 'md:col-span-7' : 'md:col-span-8 md:-mt-12'}`}>
              <div className="aspect-[4/5] overflow-hidden bg-zinc-900 shadow-2xl">
                <img src={col.image} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-[1.5s]" alt={col.title} />
              </div>
              <div className="mt-8">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] mb-2">{col.tagline}</p>
                <h5 className="text-2xl font-serif mb-4 text-white">{col.title}</h5>
                <button className="text-[10px] tracking-[0.2em] uppercase border-b border-[#C5A059]/40 pb-1 hover:border-[#C5A059] transition-all">View Portfolio</button>
              </div>
            </motion.div>
          ))}
        </section>
      </main>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-center p-12 backdrop-blur-3xl">
            <X onClick={() => setIsMenuOpen(false)} className="absolute top-12 right-12 w-8 h-8 cursor-pointer text-white/20 hover:text-white" />
            <div className="space-y-8 text-center">
              {['Marketplace', 'Concierge', 'Aviation', 'Horology', 'Estate'].map((item) => (
                <button key={item} onClick={() => setIsMenuOpen(false)} className="block text-4xl md:text-7xl font-serif hover:italic hover:text-[#C5A059] transition-all text-white">{item}</button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`fixed right-0 top-0 h-full w-full md:w-[450px] bg-[#0F0F0F] z-[60] border-l border-white/10 shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${conciergeOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col p-8">
          <div className="flex justify-between items-center mb-12">
             <div className="flex items-center gap-4 text-white"><MessageSquare className="text-[#C5A059]" /> <h5 className="font-serif text-lg">Concierge</h5></div>
             <X onClick={() => setConciergeOpen(false)} className="cursor-pointer text-white/20 hover:text-white" />
          </div>
          <div className="flex-1 overflow-y-auto space-y-6 no-scrollbar">
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 text-xs leading-relaxed ${msg.role === 'user' ? 'bg-[#C5A059]/10 text-[#C5A059]' : 'bg-white/5 text-white/60 italic'}`}>{msg.text}</div>
              </div>
            ))}
          </div>
          <form onSubmit={handleConciergeSubmit} className="mt-8 relative">
            <input value={chatMessage} onChange={(e) => setChatMessage(e.target.value)} type="text" placeholder="Initiate request..." className="w-full bg-white/5 border border-white/10 p-4 text-xs focus:outline-none focus:border-[#C5A059]/50 transition-all text-white" />
            <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C5A059]"><ArrowRight size={16}/></button>
          </form>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;700&display=swap');
        body { font-family: 'Inter', sans-serif; background: #0A0A0A; color: #E5E5E5; }
        .font-serif { font-family: 'Playfair Display', serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes slowZoom { from { transform: scale(1); } to { transform: scale(1.1); } }
      `}} />
    </div>
  );
};

// --- WORKSHOP ENGINE ---
export default function App() {
  const [code, setCode] = useState("");
  const [error, setError] = useState(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);
  
  const previewRef = useRef(null);
  const rootInstance = useRef(null);

  if (ENV.isWebProd || ENV.isTauri) return <FinalProject />;

  useEffect(() => {
    setCode(`export default function App() {
  const { motion } = framerMotion;
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-center p-12">
      <motion.div 
        animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }} 
        transition={{ duration: 6, repeat: Infinity }}
        className="w-20 h-20 border border-amber-500/20 rounded-full flex items-center justify-center mb-10"
      >
         <lucide.Diamond size={32} className="text-amber-500" />
      </motion.div>
      <h2 className="text-4xl font-serif text-white italic tracking-tighter">Project Bridge</h2>
      <p className="text-amber-500/40 uppercase tracking-[0.5em] text-[8px] mt-4 font-black">Architecture Mode v4.1 Stable</p>
    </div>
  );
}`);
    return () => rootInstance.current?.unmount();
  }, []);

  const executeCode = () => {
    if (!previewRef.current || typeof window.Babel === 'undefined') return;
    setError(null);
    try {
      if (!rootInstance.current) rootInstance.current = ReactDOM.createRoot(previewRef.current);
      
      // Strict Sanitizer: Handle all import/export variations
      let processedCode = code
        .replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '') // Multi-line imports
        .replace(/import\s+['"].*?['"];?/g, '')              // Bare imports
        .replace(/export\s+default\s+/, 'const __USER_APP__ = ') // Default export
        .replace(/export\s+const\s+/, 'const ')               // Named exports
        .replace(/export\s+function\s+/, 'function ');

      const transpiled = window.Babel.transform(processedCode, { presets: ['react'] }).code;
      const mountKey = Date.now();
      const scope = { React, useState, useEffect, useRef, framerMotion, lucide, ...lucide,
        render: (comp) => rootInstance.current.render(<React.Fragment key={mountKey}>{comp}</React.Fragment>),
        exports: {}
      };

      // Wrap in block comment to prevent syntax collisions with transpiled code trailing lines
      const body = `/* Runtime Execution Block */\n${transpiled}\n\n/* Resolver */\nconst target = (typeof __USER_APP__ !== 'undefined' ? __USER_APP__ : null) || (typeof App !== 'undefined' ? App : null);\nif (target) { render(React.createElement(target)); }`;
      
      new Function(...Object.keys(scope), body)(...Object.values(scope));
      setIsEditorOpen(false);
    } catch (err) { setError(err.message); }
  };

  const copyForRelease = () => {
    const rawContent = code
      .replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '')
      .replace(/export\s+default\s+function\s+App\s*\(\)\s*\{/g, 'const FinalProject = () => {')
      .replace(/export\s+default\s+App;?/g, '')
      .trim();

    const fullFile = `import React, { useState, useEffect, useRef } from 'react';
import * as lucide from 'lucide-react';
import * as framerMotion from 'framer-motion';
import ReactDOM from 'react-dom/client';

const ENV = {
  isLocal: typeof window !== 'undefined' && window.location.hostname === 'localhost',
  isTauri: typeof window !== 'undefined' && (window.__TAURI__ !== undefined || window.navigator.userAgent.toLowerCase().includes('tauri')),
  isProd: typeof window !== 'undefined' && window.location.hostname !== 'localhost'
};

// --- PRODUCTION COMPONENT ---
${rawContent}

export default function App() {
  const [code, setCode] = useState(${JSON.stringify(code)});
  const previewRef = useRef(null);
  const rootInstance = useRef(null);
  if (ENV.isProd || ENV.isTauri) return <FinalProject />;
  
  const executeCode = () => {
    if (!previewRef.current) return;
    try {
      if (!rootInstance.current) rootInstance.current = ReactDOM.createRoot(previewRef.current);
      const clean = code.replace(/import\\s+[\\s\\S]*?from\\s+['"].*?['"];?/g, '').replace(/export\\s+default\\s+/, 'const __UA__ = ');
      const transpiled = window.Babel.transform(clean, { presets: ['react'] }).code;
      const scope = { React, useState, useEffect, useRef, framerMotion, lucide, ...lucide };
      const body = transpiled + "\\n const target = (typeof __UA__ !== 'undefined' ? __UA__ : App); rootInstance.current.render(<React.Fragment key={Date.now()}>{React.createElement(target)}</React.Fragment>);";
      new Function('rootInstance', 'exports', ...Object.keys(scope), body)(rootInstance, {}, ...Object.values(scope));
    } catch (err) { console.error(err); }
  };

  return (
    <div className="relative h-screen w-screen bg-black overflow-hidden">
      <div ref={previewRef} className="h-full w-full" />
      <div className="fixed top-4 right-4 z-[999] flex gap-2">
         <button onClick={executeCode} className="p-2 bg-white/5 border border-white/10 rounded-full text-white/40"><lucide.Play size={14}/></button>
      </div>
    </div>
  );
}`;
    const dummy = document.createElement("textarea"); document.body.appendChild(dummy);
    dummy.value = fullFile; dummy.select(); document.execCommand("copy");
    document.body.removeChild(dummy);
    setCopyFeedback(true); setTimeout(() => setCopyFeedback(false), 2000);
  };

  return (
    <div className="relative h-screen w-screen bg-black font-sans overflow-hidden">
      <div ref={previewRef} className="h-full w-full" />
      <div className="fixed top-6 right-6 flex items-center gap-2 z-[500]">
        <button onClick={() => setIsEditorOpen(true)} className="p-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full text-white/40 hover:text-amber-500 transition-all active:scale-90"><lucide.Code2 size={16} /></button>
        <button onClick={copyForRelease} className="p-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full text-white/40 hover:text-green-500 transition-all active:scale-90">{copyFeedback ? <lucide.Check size={16} className="text-green-500" /> : <lucide.FileJson size={16} />}</button>
      </div>
      <framerMotion.AnimatePresence>
        {isEditorOpen && (
          <framerMotion.motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[600] bg-black/80 backdrop-blur-3xl flex items-center justify-center p-8 lg:p-20">
            <framerMotion.motion.div initial={{ scale: 0.95, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 30 }} className="w-full max-w-5xl h-full flex flex-col bg-[#080808] border border-white/5 rounded-[3rem] p-10 shadow-2xl relative">
              <button onClick={() => setIsEditorOpen(false)} className="absolute top-10 right-10 text-white/10 hover:text-white"><lucide.X size={20} /></button>
              <div className="mb-8"><h3 className="font-serif italic text-2xl text-white text-white">Project Bridge</h3><p className="text-[8px] text-amber-500 uppercase tracking-[0.5em] mt-1 font-bold tracking-widest">Version 4.1 Stable</p></div>
              <textarea value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => { if((e.metaKey || e.ctrlKey) && e.key === 'Enter') executeCode(); }} spellCheck="false" className="flex-1 bg-black border border-white/5 rounded-[2rem] p-8 font-mono text-xs text-neutral-400 focus:outline-none leading-relaxed no-scrollbar" placeholder="// Paste logic to render..." />
              <div className="mt-8 flex justify-between items-center"><p className="text-white/20 text-[8px] uppercase tracking-widest flex items-center gap-2"><lucide.Zap size={12} />Press Ctrl + Enter to Commit</p><button onClick={executeCode} className="px-10 py-3 bg-white text-black rounded-full text-[10px] uppercase tracking-widest font-black hover:bg-amber-500 transition-all active:scale-95">Deploy to Canvas</button></div>
              {error && <div className="mt-4 p-4 bg-rose-500/5 border border-rose-500/10 rounded-2xl text-[10px] text-rose-400 font-mono break-all">{error}</div>}
            </framerMotion.motion.div>
          </framerMotion.motion.div>
        )}
      </framerMotion.AnimatePresence>
      <style>{` .no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; } @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;600;700&display=swap'); `}</style>
    </div>
  );
}