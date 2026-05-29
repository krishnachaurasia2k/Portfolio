import { useState } from "react";
import { motion, AnimatePresence, useScroll, useVelocity, useTransform, useSpring } from "framer-motion";
import { Terminal, Shield, ShoppingBag, Gamepad2, ArrowUpRight } from "lucide-react";
import { GitHub } from "./SocialIcons";

export default function Projects() {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulatingProject, setSimulatingProject] = useState<string | null>(null);

  // Track vertical scroll speed velocity to trigger dynamic 3D card tilt!
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 60, damping: 15 });
  // Map vertical speed (-2000px/s to 2000px/s) to elastic tilt angle (-9 to 9 degrees)
  const scrollTiltX = useTransform(smoothVelocity, [-2000, 2000], [-9, 9]);

  // Dynamic border-spotlight tracking coordinates
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });
  const [hoveredCardIdx, setHoveredCardIdx] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, idx: number) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    setMouseCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setHoveredCardIdx(idx);
  };

  const handleMouseLeave = () => {
    setHoveredCardIdx(null);
  };

  const simulateIncident = (project: string) => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimulatingProject(project);
    setTerminalLogs([]);

    const logs =
      project === "OpsMind"
        ? [
            "▶ Connecting to telemetric gateway clusters...",
            "✔ Socket handshakes established. Running telemetry...",
            "⚠️ [WARN] CPU spikes matched anomaly rule: api-worker-4 at 98.4%",
            "🚨 [ALERT] incident Root Cause: database pool thread deadlock matched",
            "⚡ [AI-SRE Engine] Running autonomous rebalance: DB_POOL_MITIGATION",
            "✔ Restarting connection streams... pool rebalanced successfully.",
            "🎉 [AI-SRE Engine] Incident RESOLVED. Telemetric latency restored to 8ms!"
          ]
        : [
            "▶ Starting real-time packet capture on interface eth0...",
            "✔ Ingestion buffer active. Monitoring live network traffic...",
            "⚠️ [IDS] Suspicious payload pattern matched: CVE-2026-9218 (RCE attempt)",
            "🚨 [ALERT] SQL Injection signature detected from IP: 185.190.140.22",
            "⚡ [AI-Defend Engine] Automating block rules: Netfilter iptables injection",
            "✔ IP 185.190.140.22 blacklisted. Anomalous socket dropped safely.",
            "🎉 [AI-Defend Engine] Intrusion thwarted. Telemetry traffic secured."
          ];

    logs.forEach((log, idx) => {
      setTimeout(() => {
        setTerminalLogs((prev) => [...prev, log]);
        if (idx === logs.length - 1) {
          setIsSimulating(false);
        }
      }, (idx + 1) * 750);
    });
  };

  const projectsList = [
    {
      title: "OpsMind",
      description:
        "An autonomous SRE platform that monitors system health, simulates incidents, performs root cause analysis, and sends real-time updates to a React dashboard using WebSockets.",
      tech: ["FastAPI", "React", "WebSockets", "Framer Motion", "Lucide Icons"],
      icon: <Terminal size={20} className="text-primary-500" />,
      github: "https://github.com/krishnachaurasia2k/opsmind",
      demo: "https://opsmind-demo.example.com",
      accent: "from-primary-500/5 to-primary-600/5",
      badgeColor: "bg-primary-50 text-primary-750 dark:bg-primary-950/30 dark:text-primary-300",
    },
    {
      title: "CyberSecure",
      description:
        "An AI-powered cybersecurity monitoring system that captures live network traffic, detects suspicious activity, and visualizes threats through a real-time analytics dashboard.",
      tech: ["Python", "AI Analysis", "Rule Detection", "React Dashboard"],
      icon: <Shield size={20} className="text-accent-500" />,
      github: "https://github.com/krishnachaurasia2k/cybersecure",
      demo: "https://cybersecure-demo.example.com",
      accent: "from-accent-500/5 to-accent-600/5",
      badgeColor: "bg-accent-50 text-accent-750 dark:bg-accent-950/30 dark:text-accent-300",
    },
    {
      title: "Mantara",
      description:
        "A premium fashion e-commerce web application inspired by Myntra, focused on high-performance product browsing, a clean SaaS UI, and a responsive shopping checkout experience.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      icon: <ShoppingBag size={20} className="text-emerald-500" />,
      github: "https://github.com/krishnachaurasia2k/mantara",
      demo: "https://mantara.example.com",
      accent: "from-emerald-500/5 to-emerald-600/5",
      badgeColor: "bg-emerald-50 text-emerald-750 dark:bg-emerald-950/30 dark:text-emerald-300",
    },
    {
      title: "Beneath The Surface",
      description:
        "An immersive visual novel and game project focused on interactive narrative paths, ambient visual atmosphere, and creative player choice-based gameplay mechanics.",
      tech: ["Game Design", "Interactive UI", "Creative Dev"],
      icon: <Gamepad2 size={20} className="text-amber-500" />,
      github: "https://github.com/krishnachaurasia2k/beneath-the-surface",
      demo: "https://beneath.example.com",
      accent: "from-amber-500/5 to-amber-600/5",
      badgeColor: "bg-amber-50 text-amber-755 dark:bg-amber-950/30 dark:text-amber-300",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-950 scroll-mt-16 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Featured Projects
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-primary-600 to-accent-500 mx-auto rounded-full" />
          <p className="font-sans text-slate-500 dark:text-slate-400 text-sm tracking-wide uppercase font-semibold">
            Interactive Systems and Products
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsList.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX: scrollTiltX,
                transformStyle: "preserve-3d",
              }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/50 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/10 hover:bg-white dark:hover:bg-slate-900 hover:shadow-xl dark:hover:shadow-slate-950/30 duration-300 transition-all hover:-translate-y-1 overflow-hidden group relative"
            >
              {/* Dynamic lighting border mask overlay (Vercel-style card border glow) */}
              <div 
                className="absolute inset-0 z-0 pointer-events-none rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-2 border-primary-550/35 dark:border-accent-500/35"
                style={{
                  maskImage: hoveredCardIdx === index 
                    ? `radial-gradient(140px circle at ${mouseCoords.x}px ${mouseCoords.y}px, black, transparent)` 
                    : "",
                  WebkitMaskImage: hoveredCardIdx === index 
                    ? `radial-gradient(140px circle at ${mouseCoords.x}px ${mouseCoords.y}px, black, transparent)` 
                    : "",
                }}
              />
              
              {/* Soft background neon spotlight glow */}
              <div 
                className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: hoveredCardIdx === index 
                    ? `radial-gradient(350px circle at ${mouseCoords.x}px ${mouseCoords.y}px, rgba(99, 102, 241, 0.05), transparent 80%)` 
                    : "",
                }}
              />

              <div className="p-8 space-y-6 relative z-10">
                
                {/* Project Header */}
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${project.accent} border border-slate-100 dark:border-slate-850 group-hover:scale-105 transition-all shadow-2xs`}>
                    {project.icon}
                  </div>
                  
                  {/* Subtle index */}
                  <span className="font-sans font-bold text-xs text-slate-300 dark:text-slate-700">
                    0{index + 1}
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-3">
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-accent-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-sans text-slate-650 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className={`px-2.5 py-1 rounded-md font-sans font-semibold text-[10px] sm:text-xs uppercase tracking-wider ${project.badgeColor}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Interactive Console Sandbox Widget for SRE & Cybersecurity cards */}
                {(project.title === "OpsMind" || project.title === "CyberSecure") && (
                  <div className="mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-800/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-sans font-bold text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5 select-none">
                        <span className={`w-1.5 h-1.5 rounded-full ${isSimulating && simulatingProject === project.title ? "bg-amber-500 animate-ping" : "bg-emerald-500"}`} />
                        Interactive Sandbox Terminal
                      </span>
                      
                      <button
                        onClick={() => simulateIncident(project.title)}
                        disabled={isSimulating}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-mono text-[9px] font-bold tracking-wide transition-all shadow-xs hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-50"
                      >
                        {simulatingProject === project.title && isSimulating ? "RUNNING..." : "SIMULATE"}
                      </button>
                    </div>

                    {/* Console Screen Box */}
                    <AnimatePresence>
                      {simulatingProject === project.title && terminalLogs.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="p-3.5 rounded-xl bg-slate-950 border border-slate-900 font-mono text-[9px] sm:text-[10px] leading-relaxed text-slate-350 space-y-1.5 max-h-[150px] overflow-y-auto text-left shadow-inner shadow-black/80 select-text"
                        >
                          {terminalLogs.map((log, lIdx) => (
                            <div
                              key={lIdx}
                              className={`transition-all duration-300 ${
                                log.includes("⚠️")
                                  ? "text-amber-400"
                                  : log.includes("🚨")
                                  ? "text-red-400 font-bold"
                                  : log.includes("⚡") || log.includes("🎉")
                                  ? "text-indigo-400 dark:text-accent-400 font-semibold"
                                  : log.includes("✔")
                                  ? "text-emerald-450"
                                  : "text-slate-350"
                              }`}
                            >
                              {log}
                            </div>
                          ))}
                          {isSimulating && (
                            <span className="inline-block w-1.5 h-3 bg-white dark:bg-slate-300 animate-pulse ml-0.5" />
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

              </div>

              {/* Action Buttons */}
              <div className="px-8 py-5 border-t border-slate-200/50 dark:border-slate-850 bg-slate-50/30 dark:bg-slate-900/20 flex items-center justify-between relative z-10">
                
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans font-semibold text-xs sm:text-sm text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <GitHub size={16} />
                  <span>Repository</span>
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans font-semibold text-xs sm:text-sm text-primary-600 dark:text-accent-400 hover:opacity-85 transition-opacity cursor-pointer group/link"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
