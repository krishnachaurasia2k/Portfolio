import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, ShieldAlert, Cpu, Sparkles, Terminal, Code, User, Globe } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import FocusAreas from "./components/FocusAreas";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SpotlightTracker from "./components/SpotlightTracker";

// Structured high-graphics SRE database for clicked exploding bodies
const techDb: Record<
  string,
  { desc: string; stats: string; focus: string; logs: string[] }
> = {
  React: {
    desc: "Virtual DOM rendering engine.",
    stats: "Health: OPTIMAL | Latency: 12ms | Re-renders: optimized",
    focus: "Building modular component systems, draggable 3D curved carousels, responsive dashboards, and micro-hover states.",
    logs: [
      "▶ Initializing Fiber reconciler trees...",
      "✔ DOM shadow buffers active. Indexing dynamic component arrays...",
      "⚡ [React Core] Running layout reflow updates: Spotlights active",
      "🎉 [AUDIT SUCCESS] UI frame rendering streams active at 120 FPS!"
    ]
  },
  TS: {
    desc: "Strict type-safe Javascript compiler.",
    stats: "Safety: 100% | Lints: PASSED | Deadlocks: 0.00%",
    focus: "Enforcing bulletproof layout contracts, eliminating runtime deadlock crashes, and mapping scalable data pipelines.",
    logs: [
      "▶ Spawning tsc compiler diagnostics...",
      "✔ Type-checking all interfaces... 0 static errors found.",
      "⚡ [TypeScript Core] Resolving custom SRE incident buffer schema types...",
      "🎉 [AUDIT SUCCESS] Strict build compiled cleanly. Runtime deadlock risk: 0.00%!"
    ]
  },
  Python: {
    desc: "Data modeling and SRE scripting engine.",
    stats: "Pipelines: ACTIVE | Threading: stable | Core: Py3.11",
    focus: "Writing automated server health scripts, parsing real-time telemetry logs, and building intrusion detection captures.",
    logs: [
      "▶ Launching virtual thread SRE scripting subprocesses...",
      "✔ Memory consumption bounds matching rules: STABLE at 42MB.",
      "⚡ [Python SRE] Scraping telemetry streams from API gate buffers...",
      "🎉 [AUDIT SUCCESS] Diagnostic sweeps completed successfully. Telemetry parsed!"
    ]
  },
  SQL: {
    desc: "Structured relational database normalization.",
    stats: "Cache Ratio: 98.4% | Indexing: optimal | Pools: active",
    focus: "Designing normalized schemas, writing performance-optimized raw queries, and database transaction indexing.",
    logs: [
      "▶ Opening relational SQL connection pools...",
      "✔ Database normalizations active. Index ratio verification: optimal.",
      "⚡ [SQL Engine] Parsing nested queries and transactional joins...",
      "🎉 [AUDIT SUCCESS] 0 index table blocks detected. Query execution latencies: 2ms!"
    ]
  },
  NextJS: {
    desc: "Server-side rendering React framework.",
    stats: "Latency: 14ms | Edge Routing: active | SSR: optimized",
    focus: "Configuring serverless API route controllers, edge routing optimizations, and fast SEO metadata structures.",
    logs: [
      "▶ Connecting to serverless Edge endpoints...",
      "✔ Ingesting static page router maps... Caching active.",
      "⚡ [NextJS Core] Performing server-side hydration sweeps...",
      "🎉 [AUDIT SUCCESS] Edge page responses compiled successfully. TTFB latency: 14ms!"
    ]
  },
  AI: {
    desc: "Autonomous inference integrations.",
    stats: "Model Ingest: OK | Token Latency: 42ms | Accuracy: 99.1%",
    focus: "Integrating generative AI logic blocks, developing automated script actions, and autonomous SRE alert mitigation tools.",
    logs: [
      "▶ Spin-up cognitive integration pipelines...",
      "✔ Ingesting LLM prompt structures... Memory context loaded.",
      "⚡ [AI Engine] Running inference telemetry loops... Ingestion latency stable.",
      "🎉 [AUDIT SUCCESS] Decision routing compiled. Autonomous alert filters active!"
    ]
  },
  FastAPI: {
    desc: "High-performance async REST API engine.",
    stats: "Async Workers: 4 active | Routes: active | Uptime: 99.99%",
    focus: "Compiling OpenAPI schemas, Pydantic schema validation, and high-performance server route controllers.",
    logs: [
      "▶ Starting async workers on Uvicorn gateway server...",
      "✔ OpenAPI specification maps exported. Router validation sweeps active.",
      "⚡ [FastAPI Core] Ingesting telemetry inputs... Router matches verified.",
      "🎉 [AUDIT SUCCESS] Async route gateways active. Average endpoint latency: 6ms!"
    ]
  },
  WebSockets: {
    desc: "Full-duplex real-time streaming tunnels.",
    stats: "WS Connections: 12 active | Frames: stable | Ping: 4ms",
    focus: "Streaming real-time SRE incident telemetry logs from server sockets to React dashboards instantly.",
    logs: [
      "▶ Initializing WS full-duplex socket handshakes...",
      "✔ Frame telemetry buffers allocated. Handshake verification: OK.",
      "⚡ [WebSockets Core] Streaming SRE diagnostics... Ping frame: 4ms.",
      "🎉 [AUDIT SUCCESS] Real-time telemetry tunnels active. Frame drop ratio: 0.00%!"
    ]
  },
  Git: {
    desc: "Distributed version control system.",
    stats: "Commits: parsed | Branch: main | Hooks: active",
    focus: "Collaborative code repos, writing automated shell deployment hooks, and package dependency audits.",
    logs: [
      "▶ Scanning branch commit structural arrays...",
      "✔ Pull hooks verified. Commit structural buffer parsed.",
      "⚡ [Git Engine] Running SRE automated package dependency checks...",
      "🎉 [AUDIT SUCCESS] Branch synchronizations verified. CI/CD pipelines active!"
    ]
  },
  Mongo: {
    desc: "Elastic document database engine.",
    stats: "Write Buffers: optimal | Shards: stable | Size: 2.4 GB",
    focus: "Structuring unstructured JSON database logs, horizontal sharding, and elastic schema optimization.",
    logs: [
      "▶ Initializing horizontal Mongo sharding matrices...",
      "✔ B-Tree collection index tables scanned. Buffers active.",
      "⚡ [MongoDB Core] Writing telemetry log documents... Shards stable.",
      "🎉 [AUDIT SUCCESS] Elastic schemas synced successfully. Collection checks: OK!"
    ]
  },
  SRE: {
    desc: "Reliability engineering & self-healing balancers.",
    stats: "Active Errors: 0 | Recover Uptime: 99.99% | MTTR: 3.2s",
    focus: "Writing self-healing backend actions, monitoring telemetry sweeps, and load balancer scaling tools.",
    logs: [
      "▶ Spin-up automated server SRE load balancers...",
      "✔ Metric threshold alarms mapped. Autonomous health sweeps: OK.",
      "⚡ [SRE Engine] Simulating thread connection spikes... Rebalancing...",
      "🎉 [AUDIT SUCCESS] Self-healing rebalance sweeps completed. recovery MTTR: 3.2s!"
    ]
  },
  Cyber: {
    desc: "Intrusion detection packet inspections.",
    stats: "IDS: active | Anomaly Filter: low | Firewall: blocked",
    focus: "Analyzing security patterns, configuring IDS interfaces, and writing automated firewall block rules.",
    logs: [
      "▶ Launching live IDS interface packet sniffers...",
      "✔ Deep packet ingestion buffer active. Monitoring payloads...",
      "⚡ [IDS Cyber Engine] Running anomaly checks: CVE detection active...",
      "🎉 [AUDIT SUCCESS] 0 anomalous packet signatures. Firewall active: secure!"
    ]
  }
};

// Holographic SRE Diagnostic Modal
function TelemetryModal({
  body,
  onClose,
}: {
  body: { label: string; color: string; type: string };
  onClose: () => void;
}) {
  const [auditLogs, setAuditLogs] = useState<string[]>([]);
  const [isAuditing, setIsAuditing] = useState(false);
  const logContainerRef = useRef<HTMLDivElement>(null);

  const data = techDb[body.label] || {
    desc: "Interactive developer technology stack.",
    stats: "Health: ACTIVE | Latency: 8ms",
    focus: "Building scalable engineering solutions and premium interactive UI interfaces.",
    logs: ["▶ Initializing static metrics...", "✔ Verification optimal."]
  };

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [auditLogs]);

  const runAudit = () => {
    if (isAuditing) return;
    setIsAuditing(true);
    setAuditLogs([]);

    let currentLogIdx = 0;
    const interval = setInterval(() => {
      if (currentLogIdx < data.logs.length) {
        setAuditLogs((prev) => [...prev, data.logs[currentLogIdx]]);
        currentLogIdx++;
      } else {
        clearInterval(interval);
        setIsAuditing(false);
      }
    }, 850);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 dark:bg-black/65 backdrop-blur-md pointer-events-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: "spring", duration: 0.45 }}
        style={{ borderColor: body.color + "30" }}
        className="relative max-w-lg w-full rounded-2xl border bg-white/95 dark:bg-slate-900/90 shadow-2xl p-7 md:p-8 overflow-hidden z-50 flex flex-col space-y-6 select-none cursor-default border-slate-200 dark:border-slate-800"
      >
        {/* Holographic Glowing Spotlights inside the modal */}
        <div
          style={{ background: `radial-gradient(180px circle at 50% 50%, ${body.color}08, transparent)` }}
          className="absolute inset-0 z-0 pointer-events-none"
        />

        {/* Header */}
        <div className="flex items-center justify-between relative z-10 pb-4 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-3">
            <div
              style={{
                backgroundColor: body.color + "12",
                borderColor: body.color + "30",
              }}
              className="p-2.5 rounded-xl border flex items-center justify-center text-slate-800 dark:text-slate-200"
            >
              {body.label === "Cyber" ? (
                <ShieldAlert size={20} className="text-red-500 animate-pulse" />
              ) : body.label === "AI" ? (
                <Cpu size={20} className="text-violet-500 animate-pulse" />
              ) : (
                <Terminal size={20} style={{ color: body.color }} />
              )}
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                {body.label}
                <span className="font-mono text-[9px] uppercase bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-450 tracking-wider font-bold">
                  {body.type}
                </span>
              </h3>
              <p className="font-sans text-[10px] text-slate-400 dark:text-slate-550 font-bold uppercase tracking-widest mt-0.5">
                Active Telemetry Node
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-450 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer shadow-2xs hover:scale-105"
          >
            <X size={15} />
          </button>
        </div>

        {/* Tech Details */}
        <div className="space-y-4 relative z-10 text-left">
          <div className="space-y-2">
            <h4 className="font-sans font-bold text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Description & Telemetry
            </h4>
            <p className="font-sans text-sm text-slate-700 dark:text-slate-350 leading-relaxed font-semibold">
              {data.desc}
            </p>
            <div
              style={{
                backgroundColor: body.color + "06",
                borderColor: body.color + "18",
              }}
              className="px-3 py-2 rounded-lg border font-mono text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 tracking-wide"
            >
              {data.stats}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-sans font-bold text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Krishna's Core Focus
            </h4>
            <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              {data.focus}
            </p>
          </div>
        </div>

        {/* Live Integration Console */}
        <div className="space-y-3.5 relative z-10 text-left">
          <div className="flex items-center justify-between">
            <h4 className="font-sans font-bold text-xs text-slate-400 dark:text-slate-550 uppercase tracking-wider flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${isAuditing ? "bg-amber-500 animate-ping" : "bg-emerald-500"}`} />
              SRE Integration Audit Log
            </h4>

            <button
              onClick={runAudit}
              disabled={isAuditing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-sans font-bold text-[10px] uppercase tracking-wide hover:bg-slate-800 dark:hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xs cursor-pointer"
            >
              <Play size={10} />
              <span>{isAuditing ? "Auditing..." : "Run Integration Audit"}</span>
            </button>
          </div>

          <div
            ref={logContainerRef}
            className="h-[120px] bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] text-slate-350 overflow-y-auto space-y-2.5 shadow-inner"
          >
            {auditLogs.length === 0 ? (
              <p className="text-slate-650 italic text-[9.5px]">
                Click "Run Integration Audit" above to stream system checks...
              </p>
            ) : (
              auditLogs.map((log, idx) => {
                const isWarn = log.includes("[WARN]") || log.includes("[ALERT]") || log.includes("Error");
                const isSuccess = log.includes("[AUDIT SUCCESS]") || log.includes("RESOLVED") || log.includes("✔");
                
                let textColor = "text-slate-350";
                if (isWarn) textColor = "text-rose-500 font-bold";
                else if (isSuccess) textColor = "text-emerald-400 font-bold";

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`leading-normal border-l-2 pl-2 ${textColor}`}
                    style={{ borderColor: isWarn ? "#f43f5e" : isSuccess ? "#10b981" : "#334155" }}
                  >
                    {log}
                  </motion.div>
                );
              })
            )}
          </div>
        </div>

        {/* Modal Info Prompt */}
        <div className="pt-2 flex items-center justify-center gap-1.5 text-slate-400 dark:text-slate-550 text-[9px] font-mono select-none">
          <Sparkles size={11} className="text-primary-500" />
          <span>[SYSTEM_PROMPT: Hover grid borders or auditing consoles inside modal]</span>
        </div>

      </motion.div>
    </motion.div>
  );
}

function WelcomeScreen({ onEnter }: { onEnter: () => void }) {
  // Web Audio Synth chime sound trigger
  const playSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      // Node 1: Synth oscillator
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, ctx.currentTime); // A4
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // E5
      osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.45); // A5
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.65);
    } catch (e) {
      console.warn("Web Audio API is blocked or unsupported:", e);
    }
  };

  const handleEnterClick = () => {
    playSound();
    onEnter();
  };

  useEffect(() => {
    // Automatically transition and unlock the workspace after 2.8 seconds of slider animations
    const timer = setTimeout(() => {
      handleEnterClick();
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        scale: 1.08, 
        filter: "blur(15px)",
        transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] }
      }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center text-center px-6 overflow-hidden select-none"
    >
      {/* Background Mesh Grids & Ambient Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-[25%] left-[50%] -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-primary-950/20 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800d_1px,transparent_1px),linear-gradient(to_bottom,#8080800d_1px,transparent_1px)] bg-[size:30px_30px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center space-y-8">
        {/* Outlined circular icons sliding in dynamically from the top with spring delay stagger! */}
        <div className="flex gap-4 items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: -70, rotate: -15 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 11, delay: 0.1 }}
            className="w-12 h-12 rounded-full border border-slate-900 bg-slate-955 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-800 transition-colors shadow-2xl backdrop-blur-md"
          >
            <Code size={18} />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: -70, rotate: -15 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 11, delay: 0.22 }}
            className="w-12 h-12 rounded-full border border-slate-900 bg-slate-955 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-800 transition-colors shadow-2xl backdrop-blur-md"
          >
            <User size={18} />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: -70, rotate: -15 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 11, delay: 0.34 }}
            className="w-12 h-12 rounded-full border border-slate-900 bg-slate-955 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-800 transition-colors shadow-2xl backdrop-blur-md"
          >
            <Globe size={18} />
          </motion.div>
        </div>

        {/* Large Premium Typography Title with slide slider element animations! */}
        <div className="space-y-3 overflow-hidden py-2">
          {/* Slides in from Left */}
          <motion.h2 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 75, damping: 13, delay: 0.45 }}
            className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none select-none"
          >
            Welcome to my
          </motion.h2>
          
          {/* Slides in from Right */}
          <motion.h1 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 75, damping: 13, delay: 0.62 }}
            className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-none bg-gradient-to-r from-primary-400 via-primary-500 to-accent-400 bg-clip-text text-transparent animate-gradient pb-2 select-none"
          >
            Portfolio Website
          </motion.h1>
        </div>

        {/* Sleek, glowing linear progress loader bar (slider element bottom-up spring) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 85, damping: 12, delay: 0.82 }}
          className="relative flex flex-col items-center justify-center mt-4"
        >
          {/* Progress bar container */}
          <div className="w-[180px] h-[2px] bg-slate-900 rounded-full overflow-hidden relative shadow-inner">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.8, ease: "linear" }}
              className="h-full bg-gradient-to-r from-primary-400 to-accent-400 shadow-[0_0_12px_rgba(99,102,241,0.5)]"
            />
          </div>
          
          {/* Subcaption */}
          <span className="font-mono text-[7px] text-slate-600 tracking-[0.25em] mt-3 uppercase select-none">
            INITIALIZING WORKSPACE
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      // Fallback to system preferences
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  // Welcome Entrance screen entered state
  const [hasEntered, setHasEntered] = useState<boolean>(false);

  // Modal active state for clicked exploding technology bodies
  const [activeModalBody, setActiveModalBody] = useState<{
    label: string;
    color: string;
    type: string;
  } | null>(null);

  // Prevent scroll locks until entered
  useEffect(() => {
    if (!hasEntered) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [hasEntered]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 transition-colors duration-300 antialiased overflow-x-hidden selection:bg-primary-500/30 dark:selection:bg-accent-500/30 relative">
      {/* 0. Cinematic Entrance Gate Loader */}
      <AnimatePresence>
        {!hasEntered && (
          <WelcomeScreen onEnter={() => setHasEntered(true)} />
        )}
      </AnimatePresence>

      {/* Background Interactive Ambient Spotlights & Clickable Exploding Bodies */}
      <SpotlightTracker onSelectBody={(body) => setActiveModalBody(body)} />


      {/* Sticky Header with Theme Switcher */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      {/* Main Single Page Sections */}
      <main className="w-full">
        {/* Home/Hero Intro Section */}
        <Hero />
        
        {/* Story Section */}
        <About />
        
        {/* Core Stack Section */}
        <Skills />
        
        {/* Feature projects list */}
        <Projects />
        
        {/* Focus areas & highlights */}
        <FocusAreas />
        
        {/* Direct Connect Form Section */}
        <Contact />
      </main>

      {/* Foreground Holographic Telemetry Dialog modal */}
      <AnimatePresence>
        {activeModalBody && (
          <TelemetryModal
            body={activeModalBody}
            onClose={() => setActiveModalBody(null)}
          />
        )}
      </AnimatePresence>

      {/* Footer signature */}
      <Footer />
    </div>
  );
}
