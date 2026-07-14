"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yBackgroundText = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const yMainContent = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const yImageCard = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const fadeOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#13171e] to-[#0a0c0f] flex flex-col justify-between select-none pt-20 md:pt-24"
    >
      {/* 1. Large Parallax Watermark Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center">
        <motion.div
          style={{ y: yBackgroundText }}
          className="text-[24vw] font-black text-white/[0.015] tracking-tighter leading-none whitespace-nowrap text-center select-none uppercase font-sans"
        >
          ENGINEER
        </motion.div>
      </div>

      {/* 2. Minimal top spacer / brand mark */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-4 flex items-center justify-between text-xs font-mono uppercase tracking-wider">
        <div className="text-zinc-600 text-[11px] tracking-[0.2em]">
          PORTFOLIO / 2026
        </div>
      </header>

      {/* 3. Core Identity Presentation Grid */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 my-auto grid md:grid-cols-12 gap-12 lg:gap-16 items-center pt-10 pb-6">
        
        <motion.div 
          style={{ y: yMainContent, opacity: fadeOpacity }}
          className="md:col-span-7 space-y-8 lg:space-y-10"
        >
          <div className="space-y-4">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold text-white tracking-tight leading-[0.9] uppercase font-sans">
              Mustafa
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-zinc-500">
                Sediqi
              </span>
            </h1>
            <p className="text-zinc-400 font-mono text-sm uppercase tracking-[0.25em]">
              Software Engineer <span className="text-zinc-600">/</span> AI Engineer
            </p>
          </div>
          
          <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-xl font-normal">
            I build full-stack products and AI-powered systems — from production web apps to trading dashboards and autonomous agents.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/[0.05] max-w-lg">
            <Metric value="4+" label="Years Exp" />
            <Metric value="10+" label="Projects" />
            <Metric value="2" label="Active Roles" />
          </div>
        </motion.div>

        <motion.div
          style={{ y: yImageCard, opacity: fadeOpacity }}
          className="md:col-span-5 w-full flex justify-center md:justify-end"
        >
          <div className="relative group w-full max-w-sm aspect-[4/5] rounded-2xl p-[1px] bg-gradient-to-br from-amber-500/20 via-white/5 to-transparent shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:shadow-[0_20px_50px_rgba(245,158,11,0.08)]">
            
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-amber-500/5 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="relative w-full h-full rounded-[15px] bg-[#0e1115]/95 overflow-hidden flex flex-col items-center justify-center border border-white/[0.03]">
              
              <img 
                src="/Mustafa.png" 
                alt="Mustafa Sediqi" 
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-[1.03] group-hover:opacity-100 transition-all duration-700 z-0"
              />
              
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/40 z-10 pointer-events-none" />

              <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-white/20 group-hover:border-white/40 transition-colors z-20" />
              <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/20 group-hover:border-white/40 transition-colors z-20" />
              <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-white/20 group-hover:border-white/40 transition-colors z-20" />
              <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-white/20 group-hover:border-white/40 transition-colors z-20" />

            </div>
          </div>
        </motion.div>

      </main>

      {/* 4. Minimal Footer Scroll Indicator */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-8 flex justify-end items-center text-[11px] font-mono text-zinc-600">
        <motion.div
          style={{ opacity: fadeOpacity }}
          className="flex flex-col items-end gap-2.5"
        >
          <span className="tracking-widest uppercase text-[9px] text-zinc-400">SCROLL</span>
          <div className="w-12 h-[2px] bg-white/10 relative overflow-hidden rounded-full">
            <motion.div 
              className="absolute top-0 left-0 h-full w-1/2 bg-white"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </footer>
    </section>
  );
}

function Metric({ value, label }) {
  return (
    <div className="group cursor-default">
      <span className="text-2xl md:text-3xl font-extrabold text-white tracking-tight group-hover:text-amber-400 transition-colors duration-300 block">
        {value}
      </span>
      <p className="text-zinc-500 text-[10px] font-mono mt-0.5 tracking-wider uppercase whitespace-nowrap opacity-90 group-hover:opacity-100 transition-all duration-300">
        {label}
      </p>
    </div>
  );
}