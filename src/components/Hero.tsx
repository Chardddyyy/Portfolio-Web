"use client";

import { useReveal } from "@/hooks/useReveal";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center px-5 pt-24 pb-16 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59,91,219,0.15), transparent), linear-gradient(180deg, #0a0a0f 0%, #111118 50%, #1a1a24 100%)",
      }}
    >
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
      
      <div
        ref={ref}
        className={`relative z-10 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-white/60 font-medium tracking-wide">Third-year IT Students</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
          Building digital
          <br />
          <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #6b8cff 0%, #a78bfa 50%, #6b8cff 100%)" }}>
            experiences
          </span>
          <br />
          that matter
        </h1>
        <p className="text-white/50 max-w-[520px] mx-auto mb-10 text-base sm:text-lg leading-relaxed font-light">
        We are a group of third-year Information Technology students from Cavite State University – Naic Campus, passionate about creating innovative and meaningful digital solutions.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href="#project"
            className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-2.5 rounded-full text-sm font-medium hover:bg-white/90 transition-all hover:scale-[1.02]"
          >
            View our works <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 border border-white/15 text-white/80 px-6 py-2.5 rounded-full text-sm font-medium hover:bg-white/5 hover:border-white/25 transition-all"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
