"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrollState, setScrollState] = useState("top");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      if (scrollY === 0) {
        setScrollState("top");
      } else if (scrollY < window.innerHeight) {
        setScrollState("hero-glass");
      } else {
        setScrollState("solid");
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrollState === "top"
          ? "bg-transparent py-6"
          : scrollState === "hero-glass"
          ? "bg-[#0a0c0f]/40 backdrop-blur-xl border-b border-white/10 py-4 shadow-lg"
          : "bg-[#0a0c0f]/95 backdrop-blur-xl border-b border-white/10 py-4 shadow-xl"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="group flex flex-col">
          <span className="text-white font-black text-sm tracking-wider uppercase">
            Mustafa
          </span>
          <span className="text-[10px] text-zinc-500 tracking-[0.25em] group-hover:text-amber-400 transition">
            SEDIQI
          </span>
        </a>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-amber-400 after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Button */}
        <a
          href="#contact"
          className="px-5 py-2 rounded-full border border-white/10 bg-white/5 text-white text-xs uppercase tracking-[0.2em] hover:border-amber-400 hover:bg-white/10 transition"
        >
          Let's Talk
        </a>
      </div>
    </nav>
  );
}