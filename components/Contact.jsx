"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Contact() {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yWatermark = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const yLeftContent = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);
  const yRightForm = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.5, 1, 1, 0.5]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="w-full bg-gradient-to-b from-[#0a0c0f] to-[#13171e] py-24 border-t border-white/[0.02] relative overflow-hidden select-none scroll-mt-24"
    >
      {/* Parallax watermark text */}
      <motion.div
        style={{ y: yWatermark }}
        className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center"
      >
        <div className="text-[20vw] font-black text-white/[0.015] tracking-tighter leading-none whitespace-nowrap text-center select-none uppercase font-sans">
          CONTACT
        </div>
      </motion.div>

      <div className="absolute bottom-0 right-10 w-[450px] h-[450px] bg-amber-500/[0.03] blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-0 left-10 w-[450px] h-[450px] bg-cyan-500/[0.03] blur-[130px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-start">

          <motion.div
            style={{ y: yLeftContent, opacity }}
            className="md:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight font-sans">
                Let's work
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
                  together
                </span>
              </h2>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-sm font-normal">
                Open to new projects, architectural collaborations, and deep-tech integrations. Reach out and let's build something solid.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/[0.05] max-w-xs font-mono text-xs text-zinc-400 uppercase tracking-wider">
              <div className="flex items-center gap-3 group">
                <span className="text-amber-500/70 group-hover:text-amber-400 transition-colors">📧</span>
                <a href="mailto:mustafasediqi396@gmail.com" className="hover:text-white transition-colors lowercase tracking-normal">
                  mustafasediqi396@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-amber-500/70">🌐</span>
                <a href="https://github.com/Mustafasediqi" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors tracking-normal lowercase">
                  github.com/Mustafasediqi
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ y: yRightForm, opacity }}
            className="md:col-span-7 p-[1px] rounded-2xl bg-gradient-to-br from-amber-500/20 via-white/5 to-transparent shadow-[0_30px_60px_rgba(0,0,0,0.4)] relative group w-full transition-all duration-500 hover:shadow-[0_30px_60px_rgba(245,158,11,0.06)]"
          >
            <form
              onSubmit={handleSubmit}
              className="relative w-full h-full rounded-[15px] bg-[#0d1013]/90 backdrop-blur-sm p-6 md:p-8 space-y-4 border border-white/[0.02]"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/30 focus:bg-white/[0.03] transition-all duration-300"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/30 focus:bg-white/[0.03] transition-all duration-300"
                />
              </div>

              <textarea
                name="message"
                placeholder="Your message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
                className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/30 focus:bg-white/[0.03] transition-all duration-300 resize-none"
              />

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-white text-[#0a0c0f] font-mono text-xs uppercase tracking-widest font-bold rounded-xl py-4 hover:bg-amber-400 hover:text-black transition-all duration-300 disabled:opacity-40 shadow-[0_4px_20px_rgba(255,255,255,0.05)]"
              >
                {status === "sending" ? "DISPATCHING..." : "SEND DISPATCH →"}
              </button>

              {status === "sent" && (
                <p className="text-emerald-400 text-xs font-mono tracking-wide pt-2 text-center animate-pulse">
                  ✓ Message successfully transmitted — thank you!
                </p>
              )}
              {status === "error" && (
                <p className="text-red-400 text-xs font-mono tracking-wide pt-2 text-center">
                  ✕ Transmission dropped. Please verify connections and retry.
                </p>
              )}

              <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-white/10 group-hover:border-amber-400/30 transition-colors duration-300" />
              <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/10 group-hover:border-amber-400/30 transition-colors duration-300" />
              <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-white/10 group-hover:border-amber-400/30 transition-colors duration-300" />
              <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-white/10 group-hover:border-amber-400/30 transition-colors duration-300" />
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}