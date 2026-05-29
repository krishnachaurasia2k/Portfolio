import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Layers, Cpu, ShieldAlert, Target, HelpCircle } from "lucide-react";

interface FocusCardProps {
  item: {
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    borderHover: string;
    iconBg: string;
  };
  index: number;
  springX: any;
  step: number;
}

function ThreeDCard({ item, index, springX, step }: FocusCardProps) {
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    setMouseCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Center coordinate in the carousel track for this card
  const center = -index * step;

  // Map absolute track position (springX) to custom 3D perspective variables!
  const rotateY = useTransform(
    springX,
    [center - step * 2, center - step, center, center + step, center + step * 2],
    [-42, -26, 0, 26, 42]
  );

  const translateZ = useTransform(
    springX,
    [center - step * 2, center - step, center, center + step, center + step * 2],
    [-180, -90, 40, -90, -180]
  );

  const scale = useTransform(
    springX,
    [center - step * 2, center - step, center, center + step, center + step * 2],
    [0.72, 0.88, 1.05, 0.88, 0.72]
  );

  const opacity = useTransform(
    springX,
    [center - step * 2, center - step, center, center + step, center + step * 2],
    [0.2, 0.62, 1.0, 0.62, 0.2]
  );

  // Dynamic Lens Depth of Field Blur
  const blurValue = useTransform(
    springX,
    [center - step * 2, center - step, center, center + step, center + step * 2],
    ["blur(4px)", "blur(1.5px)", "blur(0px)", "blur(1.5px)", "blur(4px)"]
  );

  return (
    <motion.div
      style={{
        rotateY,
        translateZ,
        scale,
        opacity,
        filter: blurValue,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group flex flex-col justify-between w-[320px] h-[260px] p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md hover:shadow-xl duration-300 transition-shadow relative overflow-hidden select-none cursor-grab active:cursor-grabbing flex-shrink-0 ${item.borderHover}`}
    >
      {/* Vercel-style lighting border mask overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-2 border-primary-550/30 dark:border-accent-500/30"
        style={{
          maskImage: isHovered
            ? `radial-gradient(130px circle at ${mouseCoords.x}px ${mouseCoords.y}px, black, transparent)`
            : "",
          WebkitMaskImage: isHovered
            ? `radial-gradient(130px circle at ${mouseCoords.x}px ${mouseCoords.y}px, black, transparent)`
            : "",
        }}
      />

      {/* Neon background spotlight glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: isHovered
            ? `radial-gradient(280px circle at ${mouseCoords.x}px ${mouseCoords.y}px, rgba(99, 102, 241, 0.04), transparent 80%)`
            : "",
        }}
      />

      <div className="space-y-5 relative z-10 text-left">
        {/* Icon Container */}
        <div
          className={`p-3 w-fit rounded-xl ${item.iconBg} border border-slate-100/50 dark:border-slate-850 group-hover:scale-110 transition-transform duration-300 shadow-2xs`}
        >
          {item.icon}
        </div>

        {/* Info */}
        <div className="space-y-2.5">
          <h3 className="font-heading font-extrabold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight">
            {item.title}
          </h3>
          <p className="font-sans text-slate-550 dark:text-slate-400 text-xs sm:text-sm leading-relaxed font-medium">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function FocusAreas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [viewportWidth, setViewportWidth] = useState(1200);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const focuses = [
    {
      title: "Full-Stack Web Development",
      description: "Building complete, high-performance web applications from frontend interfaces to scalable backend APIs.",
      icon: <Layers size={22} className="text-primary-600 dark:text-primary-400" />,
      color: "from-primary-500/10 to-primary-600/5",
      borderHover: "hover:border-primary-300 dark:hover:border-primary-850",
      iconBg: "bg-primary-50 dark:bg-primary-950/40",
    },
    {
      title: "AI-Powered Systems",
      description: "Creating intelligent integration tools, using modern automation APIs, webhooks, and custom logic workflows.",
      icon: <Cpu size={22} className="text-accent-600 dark:text-accent-400" />,
      color: "from-accent-500/10 to-accent-600/5",
      borderHover: "hover:border-accent-300 dark:hover:border-accent-850",
      iconBg: "bg-accent-50 dark:bg-accent-950/40",
    },
    {
      title: "Cybersecurity Tools",
      description: "Developing robust telemetry monitoring dashboards, rule detection utilities, and real-time visualization frameworks.",
      icon: <ShieldAlert size={22} className="text-emerald-600 dark:text-emerald-400" />,
      color: "from-emerald-500/10 to-emerald-600/5",
      borderHover: "hover:border-emerald-300 dark:hover:border-emerald-850",
      iconBg: "bg-emerald-50 dark:bg-emerald-950/40",
    },
    {
      title: "Product Thinking",
      description: "Designing coding projects with absolute alignment on user usability, systems architecture, and actual real-world impact.",
      icon: <Target size={22} className="text-amber-600 dark:text-amber-400" />,
      color: "from-amber-500/10 to-amber-600/5",
      borderHover: "hover:border-amber-300 dark:hover:border-amber-850",
      iconBg: "bg-amber-50 dark:bg-amber-950/40",
    },
  ];

  // Mathematical spacing constants
  const cardWidth = 320;
  const cardGap = 40;
  const step = cardWidth + cardGap; // 360px

  // Track vertical page scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Calculate sliding track limits to center cards on scroll
  const maxScrollTranslate = -((focuses.length - 1) * step);
  
  // As page scrolls, shift horizontal slider from right to left!
  const scrollTranslateX = useTransform(scrollYProgress, [0.15, 0.85], [120, maxScrollTranslate - 120]);
  
  // Smooth translation out elastically
  const springX = useSpring(scrollTranslateX, { stiffness: 60, damping: 20 });

  return (
    <section
      ref={containerRef}
      id="focus"
      className="py-28 bg-gradient-to-b from-slate-50 to-slate-100/30 dark:from-slate-950 dark:to-slate-900/30 scroll-mt-16 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            What I Focus On
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-primary-600 to-accent-500 mx-auto rounded-full" />
          <p className="font-sans text-slate-550 dark:text-slate-400 text-sm tracking-wide uppercase font-semibold">
            Core Philosophy & Pillars of Engineering
          </p>
        </div>

        {/* 3D Curved Cylinder Carousel Viewport */}
        <div 
          style={{ perspective: 1200, transformStyle: "preserve-3d" }}
          className="w-full flex justify-center py-16 relative"
        >
          {/* Subtle 3D Cylinder Backing Wireframe */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(99,102,241,0.02),transparent)] z-0 pointer-events-none border-y border-slate-200/10 dark:border-slate-800/10" />

          {/* Draggable & Scrollable Slide Track */}
          <motion.div
            ref={trackRef}
            drag="x"
            dragConstraints={{
              left: maxScrollTranslate - (viewportWidth / 2 - cardWidth / 2),
              right: viewportWidth / 2 - cardWidth / 2,
            }}
            style={{
              x: springX,
              transformStyle: "preserve-3d",
              // Shift track starting coordinate to center the first card
              marginLeft: `${viewportWidth / 2 - cardWidth / 2}px`,
            }}
            className="flex gap-[40px] w-fit z-10"
          >
            {focuses.map((item, index) => (
              <ThreeDCard
                key={index}
                item={item}
                index={index}
                springX={springX}
                step={step}
              />
            ))}
          </motion.div>
        </div>

        {/* Technical Interface Prompt */}
        <div className="pt-4 flex items-center justify-center gap-2 text-slate-400 dark:text-slate-500 text-[10px] font-mono select-none">
          <HelpCircle size={12} className="animate-pulse text-primary-500" />
          <span>[SYSTEM_INPUT: SCROLL vertically or DRAG horizontally to spin the 3D cylinder matrix]</span>
        </div>

      </div>
    </section>
  );
}
