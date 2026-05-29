import { useRef } from "react";
import { Mail, ArrowUpRight, Download, Sparkles } from "lucide-react";
import { GitHub, LinkedIn } from "./SocialIcons";
import { motion, useScroll, useTransform } from "framer-motion";
import LanyardCard from "./LanyardCard";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the Hero container specifically for text fadeout
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.45], [0, -40]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-[92svh] lg:min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/50 dark:from-slate-950 dark:to-slate-900/50"
    >
      {/* Background visual accents */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] rounded-full bg-primary-100/40 dark:bg-primary-950/10 blur-[80px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[450px] h-[450px] rounded-full bg-accent-100/30 dark:bg-accent-950/10 blur-[100px]" />
        {/* Subtle grid mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:30px_30px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Copywriting */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="lg:col-span-7 text-left space-y-8 order-2 lg:order-1"
        >
          {/* Tag badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-950/40 border border-primary-100 dark:border-primary-900/40 text-primary-700 dark:text-primary-300 font-sans font-medium text-xs tracking-wide">
            <Sparkles size={13} className="text-primary-500 animate-pulse" />
            <span>Open to Summer 2026 Opportunities</span>
          </div>

          <div className="space-y-4">
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 bg-clip-text text-transparent animate-gradient">
                Krishna Chaurasia
              </span>
            </h1>
            
            <h2 className="font-heading font-semibold text-lg sm:text-2xl text-slate-800 dark:text-slate-200 tracking-tight">
              Full-Stack Developer{" "}
              <span className="text-slate-400 dark:text-slate-600 mx-2">|</span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-primary-600">
                AI & Cybersecurity Enthusiast
              </span>
            </h2>

            <p className="font-sans text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl">
              I build scalable web applications, intelligent systems, and real-time digital products with clean design and strong engineering.
            </p>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-sans font-semibold text-sm hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-md hover:shadow-lg shadow-slate-900/10 dark:shadow-none hover:-translate-y-0.5 cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowUpRight size={16} />
            </a>
            
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 font-sans font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-900 backdrop-blur-xs transition-all hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-0.5 cursor-pointer"
            >
              Contact Me
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 font-sans font-medium text-sm hover:bg-slate-50 dark:hover:bg-slate-900 transition-all hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-0.5 cursor-pointer"
            >
              <Download size={15} />
              <span>Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center gap-5">
            <span className="font-sans font-medium text-xs text-slate-400 dark:text-slate-550 uppercase tracking-widest">
              Connect:
            </span>
            <div className="flex items-center gap-3">
              {[
                { icon: <GitHub size={18} />, href: "https://github.com/krishnachaurasia2k", label: "GitHub" },
                { icon: <LinkedIn size={18} />, href: "https://www.linkedin.com/in/krishna-chaurasia-118022381/", label: "LinkedIn" },
                { icon: <Mail size={18} />, href: "mailto:krishna.chaurasia3k@gmail.com", label: "Email" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-accent-400 hover:border-primary-200 dark:hover:border-accent-900 hover:scale-105 transition-all shadow-xs"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Dynamic Interactive 3D Pendulum Lanyard Card */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2 w-full items-center relative min-h-[500px]">
          <LanyardCard />
        </div>
      </div>
      
      {/* Scroll indicator chevron */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-slate-400 dark:text-slate-600">
        <span className="font-sans text-[10px] uppercase tracking-widest font-semibold">Scroll down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600"
        />
      </div>
    </section>
  );
}
