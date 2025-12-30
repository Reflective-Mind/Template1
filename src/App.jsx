import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import * as lucide from 'lucide-react';
import * as framerMotion from 'framer-motion';
import ReactDOM from 'react-dom/client';

const ENV = { 
  isLocal: typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'), 
  isProd: typeof window !== 'undefined' && window.location.hostname !== 'localhost' 
};

/**
 * --- THE FROZEN CORE (v18.0) ---
 * This string contains the Pure JavaScript source of the editor.
 * It is stored as text to ensure it never gets modified or corrupted by the browser.
 */
const ENGINE_SOURCE = "function ArchitectWorkshop({ initialCode, mode = 'edit' }) {\n  const [code, setCode] = useState(initialCode || \"\");\n  const [error, setError] = useState(null);\n  const [isEditorOpen, setIsEditorOpen] = useState(false);\n  const [showWorkshopUI, setShowWorkshopUI] = useState(false);\n  const [copyFeedback, setCopyFeedback] = useState(null);\n  const [babelReady, setBabelReady] = useState(false);\n  \n  const previewRef = useRef(null);\n  const rootInstance = useRef(null);\n  const isMounted = useRef(false);\n  \n  // Helper for Pure JS React\n  const h = React.createElement;\n\n  // 1. Lifecycle & Babel Loader\n  useEffect(() => {\n    isMounted.current = true;\n    if (typeof window !== 'undefined' && !window.Babel) {\n      const script = document.createElement('script');\n      script.src = 'https://unpkg.com/@babel/standalone/babel.min.js';\n      script.async = true;\n      script.onload = () => { if (isMounted.current) setBabelReady(true); };\n      document.head.appendChild(script);\n    } else {\n      setBabelReady(true);\n    }\n    return () => {\n      isMounted.current = false;\n      if (rootInstance.current) {\n         setTimeout(() => { rootInstance.current?.unmount(); rootInstance.current = null; }, 0);\n      }\n    };\n  }, []);\n\n  // 2. Auto-Run\n  useEffect(() => {\n    if (babelReady && code && isMounted.current) {\n      const timer = setTimeout(() => executeCode(code), 100);\n      return () => clearTimeout(timer);\n    }\n  }, [babelReady, code]);\n\n  // 3. Compiler\n  const executeCode = (inputCode = null) => {\n    if (!previewRef.current || !window.Babel || !isMounted.current) return;\n    setError(null);\n    const source = inputCode !== null ? String(inputCode) : String(code || \"\");\n    if (!source.trim()) return;\n\n    try {\n      if (!rootInstance.current && previewRef.current) {\n        rootInstance.current = ReactDOM.createRoot(previewRef.current);\n      }\n\n      let processed = source.replace(/import\\s+[\\s\\S]*?from\\s+['\"].*?['\"];?/g, \"\");\n\n      if (processed.match(/export\\s+default\\s+function/)) {\n        processed = processed.replace(/export\\s+default\\s+function\\s+(\\w+)/, \"const __UA__ = function $1\");\n        processed = processed.replace(/export\\s+default\\s+function/, \"const __UA__ = function\");\n      } else if (processed.match(/export\\s+default\\s+/)) {\n        processed = processed.replace(/export\\s+default\\s+/, \"const __UA__ = \");\n      } else {\n        processed += \"; const __UA__ = (typeof App !== 'undefined' ? App : (typeof Main !== 'undefined' ? Main : null));\";\n      }\n\n      const transpiled = window.Babel.transform(processed, { presets: [\"react\", [\"env\", { modules: false }]] }).code;\n      \n      const scope = {\n        React, useState, useEffect, useRef, useMemo, useCallback, framerMotion, lucide, ...lucide,\n        render: (c) => { if (isMounted.current && rootInstance.current) rootInstance.current.render(h(React.Fragment, { key: Date.now() }, c)); }\n      };\n\n      const body = \"try { \" + transpiled + \" const TargetComponent = typeof __UA__ !== 'undefined' ? __UA__ : null; if (TargetComponent) { render(React.createElement(TargetComponent)); } } catch (e) { throw e; }\";\n      \n      new Function(...Object.keys(scope), body)(...Object.values(scope));\n    } catch (err) {\n      if (isMounted.current) setError(err.message);\n    }\n  };\n\n  // 4. Hotkeys\n  useEffect(() => {\n    if (mode !== 'edit') return;\n    const handleKeys = (e) => {\n      if (e.key === \"F8\") { e.preventDefault(); setShowWorkshopUI((prev) => !prev); }\n      if ((e.metaKey || e.ctrlKey) && e.key === \"Enter\" && isEditorOpen) executeCode();\n    };\n    window.addEventListener(\"keydown\", handleKeys);\n    return () => window.removeEventListener(\"keydown\", handleKeys);\n  }, [isEditorOpen, mode]);\n\n  // 5. THE PERFECT SAVE\n  const saveAsDefault = () => {\n    // Use current code state, or fall back to initialCode if code is empty\n    const input = String(code || initialCode || \"\");\n    // Escape the code for embedding in template literal\n    // We need to preserve EXACT formatting including newlines\n    // Only escape what's necessary for template literals: backslashes, backticks, and dollar-brace\n    // Use character codes to avoid template literal parsing issues\n    const backslash = String.fromCharCode(92);\n    const backtick = String.fromCharCode(96);\n    const dollar = String.fromCharCode(36);\n    const brace = String.fromCharCode(123);\n    \n    let escapedCode = input;\n    // First escape backslashes (must be first to avoid double-escaping!)\n    // Build replacement strings using character codes\n    const bsChar = String.fromCharCode(92);\n    const doubleBs = bsChar + bsChar;\n    escapedCode = escapedCode.split(backslash).join(doubleBs);\n    // Then escape backticks - backslash + backtick\n    const escBt = bsChar + backtick;\n    escapedCode = escapedCode.split(backtick).join(escBt);\n    // Finally escape template expressions - backslash + dollar + brace\n    const escDb = bsChar + dollar + brace;\n    escapedCode = escapedCode.split(dollar + brace).join(escDb);\n    \n    // Build full file using string concatenation with proper escaping\n    // Use String.fromCharCode for quotes to avoid escaping issues in template literal\n    const q = String.fromCharCode(39); // single quote\n    const nl = String.fromCharCode(10); // newline\n    const fullFile = \n      'import React, { useState, useEffect, useRef, useMemo, useCallback } from ' + q + 'react' + q + ';' + nl +\n      'import * as lucide from ' + q + 'lucide-react' + q + ';' + nl +\n      'import * as framerMotion from ' + q + 'framer-motion' + q + ';' + nl +\n      'import ReactDOM from ' + q + 'react-dom/client' + q + ';' + nl + nl +\n      'const ENV = { ' + nl +\n      '  isLocal: typeof window !== ' + q + 'undefined' + q + ' && (window.location.hostname === ' + q + 'localhost' + q + ' || window.location.hostname === ' + q + '127.0.0.1' + q + '), ' + nl +\n      '  isProd: typeof window !== ' + q + 'undefined' + q + ' && window.location.hostname !== ' + q + 'localhost' + q + ' ' + nl +\n      '};' + nl + nl +\n      '/**' + nl +\n      ' * --- THE FROZEN CORE (v18.0) ---' + nl +\n      ' * This string contains the Pure JavaScript source of the editor.' + nl +\n      ' * It is stored as text to ensure it never gets modified or corrupted by the browser.' + nl +\n      ' */' + nl +\n      'const ENGINE_SOURCE = ' + JSON.stringify(ENGINE_SOURCE) + ';' + nl + nl +\n      '// --- HYDRATE ENGINE ---' + nl +\n      'const ArchitectWorkshop = new Function(' + q + 'React' + q + ', ' + q + 'useState' + q + ', ' + q + 'useEffect' + q + ', ' + q + 'useRef' + q + ', ' + q + 'useMemo' + q + ', ' + q + 'useCallback' + q + ', ' + q + 'framerMotion' + q + ', ' + q + 'lucide' + q + ', ' + q + 'ReactDOM' + q + ', ' + q + 'ENGINE_SOURCE' + q + ', ' + q + 'return ' + q + ' + ENGINE_SOURCE)(React, useState, useEffect, useRef, useMemo, useCallback, framerMotion, lucide, ReactDOM, ENGINE_SOURCE);' + nl + nl +\n      '// --- ROOT ENTRY ---' + nl +\n      'export default function RootApp() {' + nl +\n      '  const masterCode = ' + String.fromCharCode(96) + escapedCode + String.fromCharCode(96) + ';' + nl +\n      '  return React.createElement(ArchitectWorkshop, { initialCode: masterCode, mode: ENV.isLocal ? ' + q + 'edit' + q + ' : ' + q + 'view' + q + ' });' + nl +\n      '}';\n\n    const el = document.createElement('textarea');\n    el.value = fullFile;\n    document.body.appendChild(el);\n    el.select();\n    document.execCommand('copy');\n    document.body.removeChild(el);\n    \n    setCopyFeedback(\"save\");\n    setTimeout(() => setCopyFeedback(null), 2000);\n  };\n\n  const copyInner = () => {\n    navigator.clipboard.writeText(code); \n    setCopyFeedback(\"copy\"); \n    setTimeout(() => setCopyFeedback(null), 2000); \n  };\n\n  const { Code2, Save, Copy, Check, X } = lucide;\n  const { AnimatePresence, motion } = framerMotion;\n\n  // Pure JS Render (No JSX means no compilation errors on save)\n  return h('div', { className: \"relative h-screen w-screen bg-[#020202] font-sans overflow-hidden text-white\" },\n    h('div', { ref: previewRef, className: \"h-full w-full\" }),\n    !babelReady && h('div', { className: \"fixed top-6 left-6 text-[9px] uppercase tracking-widest text-amber-500 animate-pulse font-mono\" }, \"Initializing Neural Compiler...\"),\n    \n    mode === 'edit' && h(React.Fragment, null,\n      h(AnimatePresence, null,\n        showWorkshopUI && h(motion.div, { \n          initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 20 },\n          className: \"fixed top-6 right-6 flex items-center gap-2 z-[500]\" \n        },\n          h('button', { onClick: () => setIsEditorOpen(true), className: \"p-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full text-white/40 hover:text-amber-500 transition-all active:scale-95 shadow-xl\", title: \"Open Code\" }, h(Code2, { size: 16 })),\n          h('button', { onClick: saveAsDefault, className: \"p-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full text-white/40 hover:text-blue-500 transition-all active:scale-95 shadow-xl\", title: \"Save as Default\" }, copyFeedback === \"save\" ? h(Check, { size: 16, className: \"text-blue-500\" }) : h(Save, { size: 16 })),\n          h('button', { onClick: copyInner, className: \"p-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full text-white/40 hover:text-green-500 transition-all active:scale-95 shadow-xl\", title: \"Copy Inner Code\" }, copyFeedback === \"copy\" ? h(Check, { size: 16, className: \"text-green-500\" }) : h(Copy, { size: 16 }))\n        )\n      ),\n      h(AnimatePresence, null,\n        isEditorOpen && h(motion.div, {\n          initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 },\n          className: \"fixed inset-0 z-[600] bg-black/80 backdrop-blur-3xl flex items-center justify-center p-8 lg:p-20\"\n        },\n          h(motion.div, {\n            initial: { scale: 0.95, y: 30 }, animate: { scale: 1, y: 0 }, exit: { scale: 0.95, y: 30 },\n            className: \"w-full max-w-5xl h-full flex flex-col bg-[#080808] border border-white/5 rounded-[3rem] p-10 shadow-2xl relative\"\n          },\n            h('button', { onClick: () => setIsEditorOpen(false), className: \"absolute top-10 right-10 text-white/10 hover:text-white transition-colors\" }, h(X, { size: 20 })),\n            h('div', { className: \"mb-8\" },\n              h('h3', { className: \"font-serif italic text-2xl text-white tracking-tighter uppercase\" }, \"Origin Laboratory v18.0\"),\n              h('p', { className: \"text-[8px] text-[#C5A059] uppercase tracking-[0.5em] mt-1 font-bold font-sans\" }, babelReady ? \"System Online\" : \"Loading...\")\n            ),\n            h('textarea', {\n              value: code,\n              onChange: (e) => setCode(e.target.value),\n              spellCheck: \"false\",\n              className: \"flex-1 bg-black border border-white/5 rounded-[2rem] p-8 font-mono text-xs text-neutral-400 focus:outline-none no-scrollbar leading-relaxed\",\n              placeholder: \"// Paste React code here...\"\n            }),\n            h('div', { className: \"mt-8 flex justify-between items-center\" },\n              h('button', { \n                onClick: () => executeCode(), \n                disabled: !babelReady,\n                className: \"px-10 py-3 bg-white text-black rounded-full text-[10px] uppercase tracking-widest font-black hover:bg-amber-500 transition-all active:scale-95 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed\"\n              }, babelReady ? \"Apply Origin Logic\" : \"Initializing...\")\n            ),\n            error && h('div', { className: \"mt-4 p-4 bg-rose-500/5 border border-rose-500/10 rounded-2xl text-[10px] text-rose-400 font-mono break-all\" }, error)\n          )\n        )\n      )\n    )\n  );\n}";

// --- HYDRATE ENGINE ---
const ArchitectWorkshop = new Function('React', 'useState', 'useEffect', 'useRef', 'useMemo', 'useCallback', 'framerMotion', 'lucide', 'ReactDOM', 'ENGINE_SOURCE', 'return ' + ENGINE_SOURCE)(React, useState, useEffect, useRef, useMemo, useCallback, framerMotion, lucide, ReactDOM, ENGINE_SOURCE);

// --- ROOT ENTRY ---
export default function RootApp() {
  const masterCode = `/**
 * AURELIAN - V8: THE NEURAL VAULT
 * Focus: High-fidelity futuristic luxury, resolving SVG gradient errors, and structural depth.
 * Style: Deep obsidian interface, global liquid-gold definitions, and ambient HUD data.
 */

// --- Global Definitions: Ensuring gradients are always accessible to all components ---
const GlobalDefinitions = () => (
  <svg style={{ height: 0, width: 0, position: 'absolute', visibility: 'hidden' }}>
    <defs>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8E6E36" />
        <stop offset="20%" stopColor="#C5A059" />
        <stop offset="50%" stopColor="#F9F1D1" />
        <stop offset="80%" stopColor="#C5A059" />
        <stop offset="100%" stopColor="#8E6E36" />
      </linearGradient>
      <filter id="goldGlow">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
  </svg>
);

const HUDOverlay = ({ activeIndex, time }) => (
  <div className="fixed inset-0 pointer-events-none z-50 font-mono text-[7px] md:text-[8px] tracking-[0.3em] text-[#C5A059]/40 uppercase antialiased">
    {/* Perimeter Frame */}
    <div className="absolute inset-8 border border-white/[0.03] pointer-events-none">
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#C5A059]/40"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#C5A059]/40"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#C5A059]/40"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#C5A059]/40"></div>
    </div>

    {/* Header HUD */}
    <div className="absolute top-12 left-12 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <lucide.Cpu className="w-3 h-3 text-[#C5A059] animate-pulse" strokeWidth={1} />
        <span className="text-white/80 font-semibold tracking-[0.4em]">CORE_LINK: ESTABLISHED</span>
      </div>
      <div className="flex flex-col opacity-50 space-y-1">
        <div>NODE: GENEVA_IV_SECURE</div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-[1px] bg-[#C5A059]/20"></div>
          <span>SIGNAL_STRENGTH: 99.8%</span>
        </div>
      </div>
    </div>

    <div className="absolute top-12 right-12 text-right">
      <div className="flex items-center justify-end gap-3 mb-1">
        <span className="text-white/80">VAULT_AUTH: SUCCESS</span>
        <lucide.Lock className="w-3 h-3 text-[#C5A059]" strokeWidth={1} />
      </div>
      <div className="opacity-40">SESSION_ID: {Math.random().toString(16).slice(2, 10).toUpperCase()}</div>
    </div>

    {/* Center Left: Spatial Coordinates */}
    <div className="absolute left-12 top-1/2 -translate-y-1/2 space-y-6">
      <div className="flex flex-col items-center gap-4 py-8 border-y border-white/[0.05]">
        <div className="rotate-90 origin-center whitespace-nowrap opacity-30">COORDINATE_GRID_X</div>
        <div className="h-12 w-[1px] bg-gradient-to-b from-transparent via-[#C5A059]/40 to-transparent"></div>
        <div className="rotate-90 origin-center whitespace-nowrap font-bold text-[#C5A059]">46.2044° N</div>
      </div>
    </div>

    {/* Footer HUD: Data Streams */}
    <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
      <div className="max-w-[200px] space-y-4">
        <div className="flex items-center gap-3">
          <lucide.Target className="w-3 h-3" strokeWidth={1} />
          <span>ASSET_SCAN_INIT</span>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-1 opacity-40">
          <div>OBJ_MAP:</div><div className="text-right">V_ACTIVE</div>
          <div>THERMAL:</div><div className="text-right">STABLE</div>
          <div>VOID_REF:</div><div className="text-right">0.00{activeIndex}</div>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-4 text-[10px] tabular-nums font-light text-white/60">
          <span>{time.toLocaleTimeString()}</span>
          <div className="w-1 h-1 bg-[#C5A059] rounded-full"></div>
          <span>30.12.2025</span>
        </div>
        <div className="flex gap-1">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={\`w-[2px] h-1 \${i < (activeIndex + 1) * 5 ? 'bg-[#C5A059]' : 'bg-white/5'}\`}></div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const GoldEntity = ({ type, active }) => {
  const baseClasses = \`w-72 h-72 md:w-[32rem] md:h-[32rem] transition-all duration-[4s] cubic-bezier(0.16, 1, 0.3, 1)\`;
  const activeClasses = active ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-90 blur-3xl';

  const entities = [
    // Entity 1: Geometric Core
    <svg viewBox="0 0 200 200" fill="none">
      <circle cx="100" cy="100" r="95" stroke="url(#goldGrad)" strokeWidth="0.1" />
      <path d="M100 20L180 100L100 180L20 100L100 20Z" stroke="url(#goldGrad)" strokeWidth="0.5" filter="url(#goldGlow)" />
      <path d="M100 40L160 100L100 160L40 100L100 40Z" fill="url(#goldGrad)" opacity="0.8" />
      <circle cx="100" cy="100" r="30" stroke="url(#goldGrad)" strokeWidth="0.2" />
    </svg>,
    // Entity 2: Liquid Orbitals
    <svg viewBox="0 0 200 200" fill="none">
      <ellipse cx="100" cy="100" rx="90" ry="30" stroke="url(#goldGrad)" strokeWidth="0.5" transform="rotate(45 100 100)" />
      <ellipse cx="100" cy="100" rx="90" ry="30" stroke="url(#goldGrad)" strokeWidth="0.5" transform="rotate(-45 100 100)" />
      <circle cx="100" cy="100" r="40" fill="url(#goldGrad)" opacity="0.9" />
      <circle cx="100" cy="100" r="60" stroke="url(#goldGrad)" strokeWidth="0.2" strokeDasharray="1 5" />
    </svg>,
    // Entity 3: Symmetery Prism
    <svg viewBox="0 0 200 200" fill="none">
      {[...Array(6)].map((_, i) => (
        <path 
          key={i} 
          d="M100 100L150 50L100 0L50 50L100 100Z" 
          fill="url(#goldGrad)" 
          opacity={0.3 + (i * 0.1)}
          transform={\`rotate(\${i * 60} 100 100)\`}
        />
      ))}
      <rect x="80" y="80" width="40" height="40" stroke="url(#goldGrad)" strokeWidth="1" transform="rotate(45 100 100)" />
    </svg>,
    // Entity 4: The Apex Symbol
    <svg viewBox="0 0 200 200" fill="none">
      <path d="M100 20L170 180H140L100 90L60 180H30L100 20Z" fill="url(#goldGrad)" />
      <path d="M100 20L100 180" stroke="url(#goldGrad)" strokeWidth="0.2" strokeDasharray="4 4" />
      <circle cx="100" cy="140" r="10" stroke="url(#goldGrad)" strokeWidth="1" />
    </svg>
  ];

  return (
    <div className={\`\${baseClasses} \${activeClasses} relative group\`}>
      <div className="absolute inset-0 bg-[#C5A059]/10 blur-[100px] rounded-full scale-50 opacity-50 group-hover:scale-100 transition-transform duration-[5s]"></div>
      {entities[type % entities.length]}
    </div>
  );
};

const ASSETS = [
  { id: 1, image: "https://images.unsplash.com/photo-1518005020251-58296d8f8d71?auto=format&fit=crop&q=80&w=2400" },
  { id: 2, image: "https://images.unsplash.com/photo-1550684848-86a5d8727436?auto=format&fit=crop&q=80&w=2400" },
  { id: 3, image: "https://images.unsplash.com/photo-1515549832467-8c441fe74996?auto=format&fit=crop&q=80&w=2400" },
  { id: 4, image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2400" }
];

const App = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const index = Math.round(scrollPosition / windowHeight);
      if (index !== activeIndex) setActiveIndex(index);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, [activeIndex]);

  return (
    <div className="bg-[#000000] text-white selection:bg-[#C5A059] selection:text-black antialiased overflow-hidden">
      <GlobalDefinitions />
      
      {/* Structural Depth Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute inset-0" style={{
          backgroundImage: \`linear-gradient(to right, rgba(197, 160, 89, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(197, 160, 89, 0.1) 1px, transparent 1px)\`,
          backgroundSize: '100px 100px',
        }}></div>
      </div>
      
      <HUDOverlay activeIndex={activeIndex} time={time} />

      {/* Main Identity Mark */}
      <nav className="fixed top-0 w-full z-[60] px-16 py-12 flex items-center justify-between pointer-events-none">
        <div className="flex flex-col gap-1 pointer-events-auto group">
          <h1 className="text-[11px] tracking-[1.8em] font-serif font-light text-[#C5A059] uppercase transition-all duration-700 group-hover:tracking-[2em]">
            AURELIAN
          </h1>
          <div className="h-[0.5px] w-full bg-gradient-to-r from-[#C5A059] to-transparent"></div>
        </div>
        
        <div className="pointer-events-auto flex items-center gap-10 text-[8px] tracking-[0.4em] text-white/30 uppercase font-mono">
          <div className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors">
            <lucide.Globe className="w-3 h-3" strokeWidth={1} />
            <span>GLO_NET</span>
          </div>
          <div className="w-px h-6 bg-white/5"></div>
          <div className="flex items-center gap-2 group cursor-pointer hover:text-[#C5A059] transition-colors">
            <lucide.Shield className="w-3 h-3" strokeWidth={1} />
            <span>SECURE_V7</span>
          </div>
        </div>
      </nav>

      {/* Cinematic Viewport */}
      <main className="snap-y snap-mandatory h-screen overflow-y-auto hide-scrollbar relative z-10">
        {ASSETS.map((asset, index) => (
          <section 
            key={asset.id} 
            className="relative h-screen w-full snap-start flex items-center justify-center overflow-hidden"
          >
            {/* Background Texture with Scan-line */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10" />
              <img 
                src={asset.image} 
                className={\`w-full h-full object-cover transition-all duration-[12s] ease-out \${activeIndex === index ? 'scale-105 opacity-20' : 'scale-100 opacity-0 blur-2xl'}\`}
                alt=""
              />
              <div className={\`absolute top-0 left-0 w-full h-[30vh] bg-gradient-to-b from-[#C5A059]/5 to-transparent z-20 pointer-events-none \${activeIndex === index ? 'animate-[scanline_10s_infinite_linear]' : ''}\`}></div>
            </div>

            {/* Central Focal Point */}
            <div className="relative z-20 flex flex-col items-center">
              <GoldEntity type={index} active={activeIndex === index} />
              
              <div className={\`mt-20 text-center transition-all duration-[2s] delay-700 \${activeIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}\`}>
                 <div className="flex flex-col items-center gap-4">
                    <span className="text-[7px] tracking-[1.2em] uppercase text-[#C5A059]/60">Vault Encryption Alpha</span>
                    <h2 className="text-4xl font-serif italic font-light tracking-[0.2em] text-white/90">Asset_Lookbook_{index + 1}</h2>
                    <div className="flex gap-16 mt-4">
                       <div className="flex flex-col gap-1">
                          <span className="text-[6px] text-white/20 uppercase tracking-widest">Type</span>
                          <span className="text-[8px] text-[#C5A059] uppercase tracking-widest">Irreplaceable</span>
                       </div>
                       <div className="flex flex-col gap-1 text-right">
                          <span className="text-[6px] text-white/20 uppercase tracking-widest">Status</span>
                          <span className="text-[8px] text-[#C5A059] uppercase tracking-widest">Vaulted</span>
                       </div>
                    </div>
                 </div>
              </div>
            </div>

            {/* Ambient Background Markers */}
            <div className="absolute top-1/4 right-24 opacity-5 pointer-events-none hidden lg:block">
               <div className="text-[120px] font-serif italic text-white leading-none">0{index + 1}</div>
      </div>
          </section>
        ))}
      </main>

      {/* Finishing Aesthetics */}
      <div className="fixed inset-0 pointer-events-none z-[100] border-[1px] border-white/5 m-12"></div>
      <div className="fixed inset-0 pointer-events-none z-[100] shadow-[inset_0_0_250px_rgba(0,0,0,1)]"></div>

      <style dangerouslySetInnerHTML={{ __html: \`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;1,300&family=Inter:wght@100;200;400&family=JetBrains+Mono:wght@100;400&display=swap');
        
        body { 
          font-family: 'Inter', sans-serif; 
          background-color: #000000;
          overflow: hidden;
          cursor: crosshair;
        }
        
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        main {
          scroll-snap-type: y mandatory;
          overflow-y: scroll;
          height: 100vh;
          scrollbar-width: none;
        }

        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(350%); }
        }

        svg {
          filter: drop-shadow(0 0 80px rgba(197, 160, 89, 0.08));
        }
      \`}} />
    </div>
  );
};

export default App;`;
  return React.createElement(ArchitectWorkshop, { initialCode: masterCode, mode: ENV.isLocal ? 'edit' : 'view' });
}