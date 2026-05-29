import { motion } from "framer-motion";
import { Code2, Brain, ShieldCheck, Zap } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Code2 className="text-primary-500" size={20} />,
      title: "Full-Stack Native",
      description: "Fluent across modern languages and frameworks, prioritizing robust types and maintainable architectures.",
    },
    {
      icon: <Brain className="text-accent-500" size={20} />,
      title: "AI Integrationist",
      description: "Connecting automation workflows, generative models, and backend databases securely.",
    },
    {
      icon: <ShieldCheck className="text-emerald-500" size={20} />,
      title: "SRE & Security Focus",
      description: "Implementing real-time dashboards with WebSockets, telemetry indicators, and custom rule engines.",
    },
    {
      icon: <Zap className="text-amber-500" size={20} />,
      title: "Product Philosophy",
      description: "Building with absolute clarity on scalability, performance targets, and actual real-world utility.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-950 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full space-y-16">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            About Me
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-primary-600 to-accent-500 mx-auto rounded-full" />
          <p className="font-sans text-slate-500 dark:text-slate-400 text-sm tracking-wide uppercase font-semibold">
            Engined for Precision, Tailored for Impact
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Detailed Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6 bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/80 p-8 rounded-2xl shadow-sm"
          >
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              Who is Krishna Chaurasia?
            </h3>
            
            <div className="font-sans text-slate-600 dark:text-slate-300 space-y-4 text-base sm:text-lg leading-relaxed">
              <p>
                I am a developer focused on building practical, scalable, and user-friendly digital products. I work comfortably across frontend engineering, backend databases, AI-powered systems, cybersecurity tools, and real-time dashboards.
              </p>
              <p>
                My engineering interests center around full-stack development, workflow automation, secure system design, LLM APIs, and product-focused engineering. I believe in clean code, strong engineering principles, and beautiful UI.
              </p>
            </div>
            
            {/* Quick Metrics */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-4 text-center">
              {[
                { number: "4+", label: "Main Projects", w: "128px" },
                { number: "FastAPI", label: "Preferred API", w: "140px" },
                { number: "React", label: "Frontend Standard", w: "154px" },
              ].map((metric, idx) => (
                <div key={idx} className="group/metric relative py-3 rounded-xl border border-transparent hover:border-primary-100 dark:hover:border-accent-900/40 hover:bg-white dark:hover:bg-slate-900/60 duration-300 transition-all cursor-crosshair">
                  {/* Figma Bounding Guide */}
                  <div className="absolute inset-0 border border-dashed border-primary-500/40 dark:border-accent-400/40 opacity-0 group-hover/metric:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
                  
                  {/* Figma Label Badge */}
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-500 dark:bg-accent-500 text-white font-mono text-[8px] px-1 rounded opacity-0 group-hover/metric:opacity-100 transition-opacity duration-300 select-none shadow-xs">
                    w: {metric.w}
                  </span>

                  <div className="font-heading font-extrabold text-xl sm:text-2xl text-primary-600 dark:text-accent-400 group-hover/metric:scale-105 transition-transform duration-300">
                    {metric.number}
                  </div>
                  
                  <div className="font-sans text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider group-hover/metric:text-slate-650 dark:group-hover/metric:text-slate-350 transition-colors">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* highlights cards grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/20 hover:bg-white dark:hover:bg-slate-900 hover:border-slate-200 dark:hover:border-slate-700 hover:shadow-md transition-all duration-300 group"
              >
                <div className="p-2.5 w-fit rounded-xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform duration-300 shadow-2xs">
                  {item.icon}
                </div>
                <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white mt-4 mb-2">
                  {item.title}
                </h4>
                <p className="font-sans text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
