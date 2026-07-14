"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yWatermark = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const yHeading = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const yBioText = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);
  const ySkillsBlock = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.5, 1, 1, 0.5]);

  const skills = {
    Frontend: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Framer Motion",
    ],
    Backend: ["Python", "Django", "Node.js", "PHP", "REST APIs"],
    Databases: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
    Languages: ["Java", "C++", "JavaScript", "TypeScript", "Python", "PHP"],
    "AI / ML": [
      "LangChain",
      "LangGraph",
      "ChromaDB",
      "Groq",
      "Prompt Engineering",
      "AI Agents",
      "RAG",
    ],
    Tools: [
      "Git",
      "GitHub",
      "Docker",
      "Vercel",
      "VS Code",
      "Postman",
      "npm",
      "CCNA (In Progress)",
    ],
  };

  return (
    <section
      id="about"
      ref={containerRef}
      className="w-full bg-gradient-to-b from-[#13171e] to-[#0a0c0f] py-24 border-t border-white/[0.02] relative overflow-hidden select-none scroll-mt-24"
    >
      {/* Parallax watermark text */}
      <motion.div
        style={{ y: yWatermark }}
        className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center"
      >
        <div className="text-[20vw] font-black text-white/[0.015] tracking-tighter leading-none whitespace-nowrap text-center select-none uppercase font-sans">
          ABOUT
        </div>
      </motion.div>

      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/[0.03] blur-[140px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/[0.03] blur-[140px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div style={{ y: yHeading, opacity }} className="mb-6">
          <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight font-sans">
            About Me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-start">
          <motion.div
            style={{ y: yBioText, opacity }}
            className="md:col-span-7 space-y-6 text-zinc-400 text-base md:text-lg leading-relaxed font-normal"
          >
            <p className="hover:text-zinc-300 transition-colors duration-300">
              I'm <span className="text-white font-semibold">Mustafa Sediqi</span>,
              a Software Engineer and AI Engineer with experience building
              modern web applications, backend systems, and AI-powered
              solutions. I currently work as a Backend Developer at
              Visent-Tech and contribute to the development of Evercove, a
              New York–based company, where I help build and maintain
              scalable, production-ready applications.
            </p>

            <p className="hover:text-zinc-300 transition-colors duration-300">
              My experience spans frontend development with React and
              Next.js, backend development with Django, Node.js, and PHP,
              and database design using PostgreSQL, MySQL, MongoDB, and
              SQLite. I also work with REST APIs, Git, Docker, and cloud
              deployment platforms to deliver complete end-to-end solutions.
            </p>

            <p className="hover:text-zinc-300 transition-colors duration-300">
              Alongside software development, I'm passionate about
              artificial intelligence and continuously expand my knowledge
              in AI engineering, large language models, retrieval-augmented
              generation (RAG), AI agents, and intelligent automation.
            </p>
          </motion.div>

          <motion.div
            style={{ y: ySkillsBlock, opacity }}
            className="md:col-span-5 p-[1px] rounded-2xl bg-gradient-to-br from-amber-500/20 via-white/5 to-transparent shadow-[0_30px_60px_rgba(0,0,0,0.4)] relative group transition-all duration-500 hover:shadow-[0_30px_60px_rgba(245,158,11,0.06)]"
          >
            <div className="relative w-full h-full rounded-[15px] bg-[#0d1013]/90 backdrop-blur-sm p-6 md:p-8 space-y-6 border border-white/[0.02]">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500/50 group-hover:bg-amber-400 transition-colors duration-300" />
                    <p className="text-zinc-400 font-mono text-[11px] font-bold uppercase tracking-widest">
                      {category}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.02] border border-white/5 text-zinc-400 group-hover:border-zinc-800 hover:!border-amber-500/30 hover:!text-white transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-white/10 group-hover:border-amber-400/30 transition-colors duration-300" />
              <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/10 group-hover:border-amber-400/30 transition-colors duration-300" />
              <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-white/10 group-hover:border-amber-400/30 transition-colors duration-300" />
              <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-white/10 group-hover:border-amber-400/30 transition-colors duration-300" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}