import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll, useVelocity } from "framer-motion";
import { Terminal, Shield, Gamepad2, Layers, Cpu, Code2, Database, Wrench, Sparkles, AlertCircle } from "lucide-react";

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse coordinate tracking for 3D Isometric Tilting
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 100, damping: 20 };
  const tiltX = useSpring(mouseY, springConfig);
  const tiltY = useSpring(mouseX, springConfig);

  // Map mouse positions to exact 3D isometric tilt angles (board pivots subtly under cursor)
  const boardRotateX = useTransform(tiltX, [-300, 300], [52, 42]);
  const boardRotateZ = useTransform(tiltY, [-300, 300], [-35, -25]);

  // Track vertical scroll speed velocity to trigger dynamic keyboard 3D tilt!
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 60, damping: 15 });
  // Map vertical speed to gentle tilt rotation X (-8 to 8 degrees)
  const scrollTiltX = useTransform(smoothVelocity, [-1800, 1800], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates from center
    const x = e.clientX - (rect.left + width / 2);
    const y = e.clientY - (rect.top + height / 2);
    
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // State to track active keycap on the LED display panel
  const [selectedKey, setSelectedKey] = useState<number>(0);

  // Synthesize realistic mechanical keyboard click sound purely in code!
  const playClickSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Sound layer 1: Plastic bottom-out click (high pitch noise transient)
      const bufferSize = audioCtx.sampleRate * 0.02; // 20ms click transient
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = buffer;
      
      const filter = audioCtx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(1000, audioCtx.currentTime);
      filter.Q.setValueAtTime(3, audioCtx.currentTime);
      
      const gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.015);
      
      noiseNode.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      // Sound layer 2: Metallic spring ping (ringing resonance)
      const osc = audioCtx.createOscillator();
      const springGain = audioCtx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
      
      springGain.gain.setValueAtTime(0.01, audioCtx.currentTime);
      springGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
      
      osc.connect(springGain);
      springGain.connect(audioCtx.destination);
      
      noiseNode.start();
      osc.start();
      
      // Clean up sound nodes
      noiseNode.stop(audioCtx.currentTime + 0.03);
      osc.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
      console.warn("AudioContext block by browser autoplay policies.");
    }
  };

  const keysData = [
    {
      name: "React",
      category: "Frontend",
      icon: <Code2 size={16} className="text-sky-500" />,
      desc: "Virtual DOM sorcery that renders sleek SaaS cards, interactive portals, and seamless UI interfaces.",
      tag: "FRONTEND_CORE"
    },
    {
      name: "FastAPI",
      category: "Backend",
      icon: <Database size={16} className="text-emerald-500" />,
      desc: "High-speed backend engine compiling automatic Swagger/OpenAPI schemas from Pydantic types.",
      tag: "BACKEND_CORE"
    },
    {
      name: "Python",
      category: "Languages",
      icon: <Terminal size={16} className="text-amber-500" />,
      desc: "Clean scripting power used for SRE automations, security scripts, and AI data parsing workflows.",
      tag: "AI_LANG"
    },
    {
      name: "TypeScript",
      category: "Languages",
      icon: <Code2 size={16} className="text-blue-500" />,
      desc: "Adding bulletproof type safety and autocompletes, eliminating runtime deadlocks.",
      tag: "SAFETY_LANG"
    },
    {
      name: "Tailwind",
      category: "Frontend",
      icon: <Layers size={16} className="text-teal-400" />,
      desc: "Writing responsive layouts directly inside the JSX canvas. The ultimate utility speed hack.",
      tag: "LAYOUT_CORE"
    },
    {
      name: "WebSockets",
      category: "Backend",
      icon: <Cpu size={16} className="text-violet-500" />,
      desc: "Full-duplex real-time telemetry streaming, instantly sending SRE updates to active Dashboards.",
      tag: "NET_TUNNEL"
    },
    {
      name: "MongoDB",
      category: "Databases",
      icon: <Database size={16} className="text-green-500" />,
      desc: "Flexible, high-performance document store, optimized for telemetry logs and schema elasticity.",
      tag: "DB_STORE"
    },
    {
      name: "Cybersecure",
      category: "Concepts",
      icon: <Shield size={16} className="text-red-500" />,
      desc: "Developing monitoring pipelines, packet capture triggers, and rule detection alert overlays.",
      tag: "SEC_MONITOR"
    },
    {
      name: "ProblemSolve",
      category: "Concepts",
      icon: <Wrench size={16} className="text-indigo-500" />,
      desc: "Deciphering concurrency deadlocks, optimizing SRE system health, and compiling algorithms.",
      tag: "SYSTEM_MIND"
    },
    {
      name: "SQL",
      category: "Databases",
      icon: <Database size={16} className="text-sky-600" />,
      desc: "Structuring relational databases, writing queries, and indexing core entities precisely.",
      tag: "DB_RELATIONAL"
    },
    {
      name: "Git & GitHub",
      category: "Tools",
      icon: <Terminal size={16} className="text-slate-400" />,
      desc: "Version-control tracking, SRE script deployment pipelines, and collaborative code coordination.",
      tag: "DEV_PIPELINE"
    },
    {
      name: "GameDesign",
      category: "Concepts",
      icon: <Gamepad2 size={16} className="text-amber-500" />,
      desc: "Drafting atmospheric visual panels, choice-based narrative paths, and interactive gameplay UI.",
      tag: "CREATIVE_CORE"
    }
  ];

  return (
    <section
      ref={containerRef}
      id="skills"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-24 bg-slate-50 dark:bg-slate-950 scroll-mt-16 overflow-hidden relative cursor-default"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full space-y-16 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Krishna's Stack Pad
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-primary-600 to-accent-500 mx-auto rounded-full" />
          <p className="font-sans text-slate-550 dark:text-slate-400 text-sm tracking-wide uppercase font-semibold">
            Click on the 3D Mechanical Switches to examine stack details
          </p>
        </div>

        {/* Tactile 3D Grid Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LED DISPLAY DISPLAY PANEL (Figma inspired LED monitor) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 p-8 rounded-2xl shadow-xl flex flex-col justify-between h-[380px] sm:h-[420px] relative overflow-hidden group"
          >
            {/* LED Glow Grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:15px_15px] opacity-60 pointer-events-none" />
            
            <div className="space-y-6 relative z-10 text-left">
              {/* Screen Top Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/85">
                <span className="font-mono text-[9px] uppercase tracking-widest text-primary-600 dark:text-accent-400 font-bold flex items-center gap-1.5 animate-pulse">
                  <Sparkles size={11} />
                  Krishna-Pad v2.0 // ACTIVE
                </span>
                
                <span className="font-mono text-[8px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-400 dark:text-slate-500">
                  REF_TAG: {keysData[selectedKey].tag}
                </span>
              </div>

              {/* Stack Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-2xs">
                    {keysData[selectedKey].icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight">
                      {keysData[selectedKey].name}
                    </h3>
                    <p className="font-sans text-[10px] text-slate-400 dark:text-slate-550 uppercase tracking-widest font-semibold mt-0.5">
                      Category: {keysData[selectedKey].category}
                    </p>
                  </div>
                </div>

                <p className="font-sans text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed h-[100px] overflow-y-auto">
                  {keysData[selectedKey].desc}
                </p>
              </div>
            </div>

            {/* Hint Box */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center gap-2.5 text-[10px] text-slate-450 dark:text-slate-500 relative z-10">
              <AlertCircle size={13} className="text-primary-550 animate-bounce" />
              <span>Hover cards to pivot. Click switch keys to trigger mechanical sounds.</span>
            </div>
          </motion.div>

          {/* 3D MECHANICAL KEYBOARD SWITCHBOARD GRID */}
          <div className="lg:col-span-7 flex justify-center py-8 relative min-h-[400px]">
            
            {/* RGB Underglow Neon Ambient Circle */}
            <div className="absolute w-[420px] h-[280px] rounded-full bg-gradient-to-r from-primary-500/10 via-primary-600/5 to-accent-500/10 dark:from-primary-500/5 dark:via-primary-600/3 dark:to-accent-500/5 blur-[70px] pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 animate-pulse-slow" />

            <motion.div
              style={{
                rotateX: scrollTiltX,
                transformStyle: "preserve-3d",
              }}
              className="relative z-10"
            >
              <motion.div
                style={{
                  rotateX: boardRotateX,
                  rotateZ: boardRotateZ,
                  transformStyle: "preserve-3d",
                  perspective: 1200,
                }}
                className="w-[380px] sm:w-[480px] bg-slate-900 dark:bg-slate-950 border-[6px] border-slate-800 dark:border-slate-900 rounded-[32px] p-6 sm:p-8 shadow-2xl relative z-10 select-none flex flex-col gap-6"
              >
              {/* Keyboard Top Status Bar */}
              <div 
                style={{ transform: "translateZ(8px)" }}
                className="flex justify-between items-center px-4 font-mono text-[9px] text-slate-550 dark:text-slate-450"
              >
                <div className="flex gap-1.5 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>MACROPAD_LINK</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-slate-800 dark:bg-slate-900 border border-slate-700/50">RGB: ON</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-800 dark:bg-slate-900 border border-slate-700/50">MECH: RED</span>
                </div>
              </div>

              {/* Switches Grid (3x4 Layout) */}
              <div 
                style={{ transformStyle: "preserve-3d" }}
                className="grid grid-cols-4 gap-4"
              >
                {keysData.map((keyData, idx) => {
                  const isSelected = selectedKey === idx;
                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        setSelectedKey(idx);
                        playClickSound();
                      }}
                      style={{ 
                        transformStyle: "preserve-3d",
                        transform: "translateZ(10px)"
                      }}
                      className="aspect-square relative group/key cursor-pointer"
                    >
                      {/* 3D Keycap Switch Caps */}
                      <motion.div
                        animate={{
                          translateZ: isSelected ? 4 : 12,
                          backgroundColor: isSelected ? "rgba(79, 70, 229, 0.95)" : "rgba(241, 245, 249, 1)"
                        }}
                        whileHover={{ translateZ: isSelected ? 4 : 16 }}
                        className={`absolute inset-0 rounded-xl shadow-lg flex flex-col items-center justify-center border-b-4 duration-150 transition-all ${
                          isSelected 
                            ? "border-primary-800 text-white" 
                            : "border-slate-350 dark:border-slate-700 bg-slate-100 hover:bg-white dark:bg-slate-850 dark:text-slate-200 text-slate-800"
                        }`}
                      >
                        {/* Icon */}
                        <div className={`duration-300 transition-transform group-hover/key:scale-110 ${isSelected ? "text-white" : ""}`}>
                          {keyData.icon}
                        </div>
                        
                        {/* Short Key label */}
                        <span className={`font-mono text-[7.5px] uppercase mt-1 sm:mt-1.5 font-bold ${isSelected ? "text-primary-100" : "text-slate-400 dark:text-slate-500"}`}>
                          {keyData.name.substring(0, 5)}
                        </span>
                      </motion.div>

                      {/* 3D Switch Body Thickness Sides (Left, Right, Bottom faces to give physical key cap depth) */}
                      <div 
                        className={`absolute inset-x-0 bottom-[-4px] h-[5px] rounded-b-xl z-0 transition-colors ${
                          isSelected ? "bg-primary-900 border-b border-primary-950" : "bg-slate-300 dark:bg-slate-700"
                        }`}
                        style={{ transform: "rotateX(-90deg) originZ(bottom)" }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* RGB Light Pipe Line on the bottom edge */}
              <div 
                style={{ transform: "translateZ(6px)" }}
                className="w-full h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 rounded-full blur-[1px]" 
              />

              </motion.div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
