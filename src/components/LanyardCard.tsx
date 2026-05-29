import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import krishnaImg from "../assets/krishna.jpg";

export default function LanyardCard() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Card physics state in a fixed 450 x 750 coordinate simulation space
  const [card, setCard] = useState({ x: 225, y: 350 });
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  // Mouse coordinate refs
  const mouseRef = useRef({ x: 225, y: 350 });
  const lastPosRef = useRef({ x: 225, y: 350 });

  // Dimensions of card in simulated space
  const cardHeight = 330;
  const lanyardLength = 320; // default hanging length

  // Capture mouse drag coordinates relative to container size
  const handleMouseMove = (e: MouseEvent | TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Support both mouse and touch devices
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

    // Map to relative 450x750 coordinates
    const rx = ((clientX - rect.left) / rect.width) * 450;
    const ry = ((clientY - rect.top) / rect.height) * 750;

    mouseRef.current = { x: rx, y: ry };
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);
    
    // Add active event listeners to window to capture drag gestures outside container bounds
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleMouseMove, { passive: true });
    
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const rx = ((clientX - rect.left) / rect.width) * 450;
      const ry = ((clientY - rect.top) / rect.height) * 750;
      mouseRef.current = { x: rx, y: ry };
      lastPosRef.current = { x: rx, y: ry };
    }
  };

  useEffect(() => {
    const handleDragEnd = () => {
      setIsDragging(false);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleMouseMove);
    };

    if (isDragging) {
      window.addEventListener("mouseup", handleDragEnd);
      window.addEventListener("touchend", handleDragEnd);
    }

    return () => {
      window.removeEventListener("mouseup", handleDragEnd);
      window.removeEventListener("touchend", handleDragEnd);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleMouseMove);
    };
  }, [isDragging]);

  // RequestAnimationFrame Physics Solver
  useEffect(() => {
    let animFrameId: number;
    
    // Physics constants
    const gravity = 0.55;
    const springStiffness = 0.045;
    const airResistance = 0.942; // damping factor
    
    const updatePhysics = () => {
      let cx = card.x;
      let cy = card.y;
      let vx = velocity.x;
      let vy = velocity.y;

      const anchorX = 225;
      const anchorY = 0;

      if (isDragging) {
        // Card tracks mouse smoothly elastically
        const targetX = mouseRef.current.x;
        const targetY = mouseRef.current.y;

        cx += (targetX - cx) * 0.28;
        cy += (targetY - cy) * 0.28;

        // Calculate velocity based on displacement delta
        vx = cx - lastPosRef.current.x;
        vy = cy - lastPosRef.current.y;

        lastPosRef.current = { x: cx, y: cy };
      } else {
        // Pendulum Rope Tension Spring Physics
        const dx = cx - anchorX;
        const dy = cy - anchorY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Tension vector pointing towards anchor neck
        let forceX = 0;
        let forceY = 0;

        if (dist > 5) {
          // If lanyard is stretched past default length, apply tension force pulling back!
          const stretch = lanyardLength - dist;
          const tension = stretch * springStiffness;

          forceX = (dx / dist) * tension;
          forceY = (dy / dist) * tension;
        }

        // Apply forces: gravity pulls down, rope tension pulls back
        vy += gravity;
        vx += forceX;
        vy += forceY;

        // Update positions
        cx += vx;
        cy += vy;

        // Apply air resistance damping friction
        vx *= airResistance;
        vy *= airResistance;
      }

      setCard({ x: cx, y: cy });
      setVelocity({ x: vx, y: vy });

      animFrameId = requestAnimationFrame(updatePhysics);
    };

    animFrameId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animFrameId);
  }, [card, velocity, isDragging]);

  // Calculate 3D perspective tilting based on physics velocities
  const rotateY = velocity.x * -1.8; // tilt horizontally on swing speed
  const rotateX = velocity.y * 1.5;  // tilt vertically on swing speed
  
  // Calculate dynamic reflection highlight sheen sweep percent
  const reflectionX = 50 + (velocity.x * 2.2);

  // Draw single lanyard ribbon path (neck anchor at center 225, 0)
  const lanyardD = `M 225,0 C 225,160 ${card.x},${card.y - 160} ${card.x},${card.y - cardHeight / 2 - 14}`;

  return (
    <div
      ref={containerRef}
      className="w-[400px] sm:w-[550px] h-[720px] sm:h-[800px] relative select-none cursor-default z-10"
      style={{ perspective: 1200, transformStyle: "preserve-3d" }}
    >
      {/* 1. Lanyard SVG Ribbon Overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 450 750"
        fill="none"
      >
        <defs>
          <path
            id="lanyard-strap"
            d={lanyardD}
          />
          {/* Original Brand Color Theme Gradient for Lanyard Strap */}
          <linearGradient id="lanyard-strap-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>

        {/* Shadow or thick backing of strap */}
        <use
          href="#lanyard-strap"
          stroke="#090d16"
          strokeWidth="19"
          strokeLinecap="round"
          fill="none"
          style={{ opacity: 0.25 }}
        />
        {/* Main branded gradient strap */}
        <use
          href="#lanyard-strap"
          stroke="url(#lanyard-strap-gradient)"
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* 3D CARD text repeated along the strap */}
        <text fill="#ffffff" dy="3.5" className="select-none pointer-events-none">
          <textPath
            href="#lanyard-strap"
            startOffset="8%"
            className="font-sans font-black tracking-[3px] text-[7.5px] uppercase"
            style={{ fill: "#ffffff", opacity: 0.95, fontWeight: 900 }}
          >
            {"3D CARD      3D CARD      3D CARD      3D CARD      3D CARD      3D CARD"}
          </textPath>
        </text>

        {/* Metallic Lanyard O-Ring / Lobster Clasp */}
        <circle
          cx={card.x}
          cy={card.y - cardHeight / 2 - 14}
          r="8"
          stroke="#1e293b"
          strokeWidth="4"
          fill="none"
        />
        <circle
          cx={card.x}
          cy={card.y - cardHeight / 2 - 14}
          r="4"
          fill="#334155"
        />
        {/* Clip connector */}
        <path
          d={`M ${card.x},${card.y - cardHeight / 2 - 10} L ${card.x},${card.y - cardHeight / 2}`}
          stroke="#1e293b"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>

      {/* 2. Sleek 3D Photo ID Frame */}
      <motion.div
        onMouseDown={handleDragStart}
        onTouchStart={handleDragStart}
        style={{
          left: `${(card.x / 450) * 100}%`,
          top: `${(card.y / 750) * 100}%`,
          x: "-50%",
          y: "-50%",
          rotateX,
          rotateY,
          z: 25, // Translate slightly in Z-depth to prevent strap from clipping in front during tilts
          transformStyle: "preserve-3d",
        }}
        className="absolute w-[280px] sm:w-[320px] aspect-[2/3] rounded-[32px] bg-white border border-slate-200/55 shadow-[0_35px_80px_rgba(0,0,0,0.65)] p-4 flex flex-col overflow-hidden cursor-grab active:cursor-grabbing select-none group z-10"
      >
        {/* Holographic light reflection sheen overlay (sweeps on tilt velocity!) */}
        <div
          style={{
            background: `linear-gradient(${105 + rotateY}deg, rgba(255,255,255,0) 25%, rgba(255,255,255,0.25) 45%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.25) 55%, rgba(255,255,255,0) 75%)`,
            transform: `translateX(${-50 + (reflectionX - 50) * 1.5}%)`,
          }}
          className="absolute inset-y-0 w-[250%] z-30 pointer-events-none transition-transform duration-100 ease-out"
        />

        {/* Card Header Slot Hole Punch (Top center slot) */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-9 h-2.5 bg-slate-955 rounded-full border border-slate-900/20 z-20 pointer-events-none opacity-90" />

        {/* Avatar Frame (Krishna's Photo professionally color-corrected and studio-enhanced) */}
        <div className="w-full h-full rounded-[24px] overflow-hidden relative z-10 pointer-events-none bg-slate-950 border border-slate-100">
          <img
            src={krishnaImg}
            alt="Krishna Chaurasia Portrait"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out saturate-[1.35] contrast-[1.22] brightness-[1.06]"
            draggable="false"
          />

          {/* Dynamic Spotlight Cone of Light Overlay (soft white spotlight, no dark washing) */}
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-60 z-10"
            style={{
              background: "radial-gradient(circle at 75% 25%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 60%)"
            }}
          />
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-color-dodge opacity-15 z-10"
            style={{
              background: "linear-gradient(135deg, transparent 25%, rgba(255,255,255,0.65) 50%, transparent 75%)"
            }}
          />
          
          {/* Subtle Ambient Shading (Vignette to lift borders) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10 pointer-events-none" />
        </div>
      </motion.div>

      {/* Grab interactive badge pointer prompt */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-mono text-[9px] text-slate-400 dark:text-slate-650 flex items-center gap-1.5 pointer-events-none select-none">
        <Sparkles size={11} className="text-primary-500" />
        <span>[INPUT_PROMPT: CLICK & DRAG badge to swing lanyard]</span>
      </div>
    </div>
  );
}
