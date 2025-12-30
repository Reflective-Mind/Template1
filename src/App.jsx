import React, { useState, useEffect, useRef } from 'react';
import * as lucide from 'lucide-react';
import * as framerMotion from 'framer-motion';
import ReactDOM from 'react-dom/client';

/**
 * LUXURY REACT ENGINE - v4.7 (Stable Architect Edition)
 * * 🛠️ CONTROLS: 
 * - Press F8 to Toggle Workshop UI (Import/Copy buttons)
 * - Press Ctrl+Enter inside Modal to Render
 */

const ENV = {
  isLocal: typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'),
  isTauri: typeof window !== 'undefined' && (window.__TAURI__ !== undefined || window.navigator.userAgent.toLowerCase().includes('tauri')),
  isWebProd: typeof window !== 'undefined' && window.location.hostname !== 'localhost' && !window.navigator.userAgent.toLowerCase().includes('tauri')
};

// --- PRODUCTION AREA (Aurelian Final Build) ---
const FinalProject = () => {
  const { motion, AnimatePresence } = framerMotion;
  const { X, User, ShoppingBag, MessageSquare, ArrowRight } = lucide;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] font-sans selection:bg-[#C5A059] selection:text-black overflow-x-hidden">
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
        </div>
      </nav>

      <main>
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" className="absolute inset-0 w-full h-full object-cover scale-105 animate-[slowZoom_20s_infinite_alternate]" alt="Hero" />
          <div className="relative z-20 text-center max-w-4xl px-6">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-block mb-4 text-[11px] tracking-[0.4em] uppercase text-[#C5A059]">Private Client Portal</motion.span>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-8xl font-serif leading-[1.1] mb-8 text-white text-shadow-xl">The Architecture <br /> <span className="italic">of Ambition</span></motion.h2>
            <button className="px-12 py-5 bg-[#C5A059] text-black text-[10px] uppercase font-black tracking-widest hover:bg-white transition-all shadow-2xl">Request Entry</button>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-center p-12 backdrop-blur-3xl">
            <X onClick={() => setIsMenuOpen(false)} className="absolute top-12 right-12 w-8 h-8 cursor-pointer text-white/20 hover:text-white" />
            <div className="space-y-8 text-center text-white text-4xl md:text-7xl font-serif">
              {['Collections', 'Marketplace', 'Concierge'].map((item) => (
                <button key={item} onClick={() => setIsMenuOpen(false)} className="block hover:italic hover:text-[#C5A059] transition-all">{item}</button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;700&display=swap');
        body { font-family: 'Inter', sans-serif; background: #0A0A0A; }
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
  const [showWorkshopUI, setShowWorkshopUI] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);
  
  const previewRef = useRef(null);
  const rootInstance = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'F8') {
        e.preventDefault();
        setShowWorkshopUI(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    
    setCode(`export default function App() {
  const { motion } = framerMotion;
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-center p-12">
      <motion.div 
        animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }} 
        transition={{ duration: 6, repeat: Infinity }}
        className="w-20 h-20 border border-amber-500/20 rounded-full flex items-center justify-center mb-10 shadow-[0_0_50px_rgba(212,175,55,0.05)]"
      >
         <lucide.Diamond size={32} className="text-amber-500" />
      </motion.div>
      <h2 className="text-4xl font-serif text-white italic tracking-tighter">Architecture Lab v4.7</h2>
      <p className="text-amber-500/40 uppercase tracking-[0.5em] text-[8px] mt-4 font-black">Press F8 to Toggle Controls</p>
    </div>
  );
}`);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      rootInstance.current?.unmount();
    };
  }, []);

  const executeCode = () => {
    if (!previewRef.current || typeof window.Babel === 'undefined') return;
    setError(null);
    try {
      if (!rootInstance.current) rootInstance.current = ReactDOM.createRoot(previewRef.current);
      
      // Ensure we are working with a string
      const codeString = typeof code === 'string' ? code : '';
      
      let processedCode = codeString
        .replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '')
        .replace(/export\s+default\s+/, 'const __USER_APP__ = ');
      
      const transpiled = window.Babel.transform(processedCode, { presets: ['react'] }).code;
      const mountKey = Date.now();
      const scope = { React, useState, useEffect, useRef, framerMotion, lucide, ...lucide,
        render: (comp) => rootInstance.current.render(<React.Fragment key={mountKey}>{comp}</React.Fragment>),
        exports: {}
      };

      const body = `try { 
        ${transpiled}
        const target = (typeof __USER_APP__ !== 'undefined' ? __USER_APP__ : null) || (typeof App !== 'undefined' ? App : null);
        if (target) render(React.createElement(target));
      } catch(e) { throw e; }`;
      
      new Function(...Object.keys(scope), body)(...Object.values(scope));
      setIsEditorOpen(false);
    } catch (err) { 
      console.error(err);
      setError(err.message); 
    }
  };

  const copyForRelease = () => {
    const rawContent = code.replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '').replace(/export\s+default\s+function\s+App\s*\(\)\s*\{/g, 'const FinalProject = () => {').replace(/export\s+default\s+App;?/g, '').trim();
    const fullFile = `import React, { useState, useEffect, useRef } from 'react';
import * as lucide from 'lucide-react';
import * as framerMotion from 'framer-motion';
import ReactDOM from 'react-dom/client';

const ENV = { 
  isLocal: typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'), 
  isTauri: typeof window !== 'undefined' && (window.__TAURI__ !== undefined || window.navigator.userAgent.toLowerCase().includes('tauri')), 
  isProd: typeof window !== 'undefined' && window.location.hostname !== 'localhost' 
};

// --- PRODUCTION COMPONENT ---
${rawContent}

export default function App() {
  const [code, setCode] = useState(${JSON.stringify(code)});
  const [showUI, setShowUI] = useState(false);
  const previewRef = useRef(null);
  const rootInstance = useRef(null);
  
  useEffect(() => {
    const h = (e) => { if(e.key === 'F8') setShowUI(p => !p); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  const executeCode = () => {
    if (!previewRef.current) return;
    try {
      if (!rootInstance.current) rootInstance.current = ReactDOM.createRoot(previewRef.current);
      const clean = code.replace(/import\\\\s+[\\\\s\\\\S]*?from\\\\s+['"].*?['"];?/g, '').replace(/export\\\\s+default\\\\s+/, 'const __UA__ = ');
      const transpiled = window.Babel.transform(clean, { presets: ['react'] }).code;
      const scope = { React, useState, useEffect, useRef, framerMotion, lucide, ...lucide };
      const body = transpiled + "\\\\n const target = (typeof __UA__ !== 'undefined' ? __UA__ : App); rootInstance.current.render(<React.Fragment key={Date.now()}>{React.createElement(target)}</React.Fragment>);";
      new Function('rootInstance', 'exports', ...Object.keys(scope), body)(rootInstance, {}, ...Object.values(scope));
    } catch (err) { console.error(err); }
  };
  
  return (
    <div className="relative h-screen w-screen bg-black overflow-hidden font-sans">
      <div ref={previewRef} className="h-full w-full" />
      {showUI && (
        <div className="fixed top-4 right-4 z-[999] flex gap-2">
           <button onClick={executeCode} className="p-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full text-white/40 hover:text-white transition-all shadow-xl"><lucide.Play size={16}/></button>
        </div>
      )}
    </div>
  );
}`;

    const dummy = document.createElement("textarea"); 
    document.body.appendChild(dummy); 
    dummy.value = fullFile; 
    dummy.select(); 
    document.execCommand("copy"); 
    document.body.removeChild(dummy);
    setCopyFeedback(true); 
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  return (
    <div className="relative h-screen w-screen bg-black font-sans overflow-hidden">
      <div ref={previewRef} className="h-full w-full" />

      {/* STEALTH TOGGLE CONTROLS (F8) */}
      <framerMotion.AnimatePresence>
        {showWorkshopUI && (
          <framerMotion.motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="fixed top-6 right-6 flex items-center gap-2 z-[500]"
          >
            <button onClick={() => setIsEditorOpen(true)} className="p-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full text-white/40 hover:text-amber-500 transition-all shadow-2xl active:scale-95"><lucide.Code2 size={16} /></button>
            <button onClick={copyForRelease} className="p-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full text-white/40 hover:text-green-500 transition-all shadow-2xl active:scale-95">{copyFeedback ? <lucide.Check size={16} className="text-green-500" /> : <lucide.FileJson size={16} />}</button>
          </framerMotion.motion.div>
        )}
      </framerMotion.AnimatePresence>

      {/* CODE MODAL */}
      <framerMotion.AnimatePresence>
        {isEditorOpen && (
          <framerMotion.motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[600] bg-black/80 backdrop-blur-3xl flex items-center justify-center p-8 lg:p-20">
            <framerMotion.motion.div initial={{ scale: 0.95, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 30 }} className="w-full max-w-5xl h-full flex flex-col bg-[#080808] border border-white/5 rounded-[3rem] p-10 shadow-2xl relative">
              <button onClick={() => setIsEditorOpen(false)} className="absolute top-10 right-10 text-white/10 hover:text-white transition-colors"><lucide.X size={20} /></button>
              <div className="mb-8 flex justify-between items-end text-white">
                 <div><h3 className="font-serif italic text-2xl">Source Integration</h3><p className="text-[8px] text-amber-500 uppercase tracking-[0.5em] mt-1 font-bold">Press Ctrl + Enter to Commit</p></div>
                 <p className="text-[10px] text-white/20 uppercase tracking-widest font-bold">F8 Stealth Mode Active</p>
              </div>
              <textarea value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => { if((e.metaKey || e.ctrlKey) && e.key === 'Enter') executeCode(); }} spellCheck="false" className="flex-1 bg-black border border-white/5 rounded-[2rem] p-8 font-mono text-xs text-neutral-400 focus:outline-none leading-relaxed no-scrollbar" placeholder="// Paste logic..." />
              <div className="mt-8 flex justify-between items-center"><button onClick={executeCode} className="px-10 py-3 bg-white text-black rounded-full text-[10px] uppercase tracking-widest font-black hover:bg-amber-500 transition-all active:scale-95 shadow-xl">Apply Changes</button></div>
              {error && <div className="mt-4 p-4 bg-rose-500/5 border border-rose-500/10 rounded-2xl text-[10px] text-rose-400 font-mono break-all animate-pulse">{error}</div>}
            </framerMotion.motion.div>
          </framerMotion.motion.div>
        )}
      </framerMotion.AnimatePresence>
    </div>
  );
}