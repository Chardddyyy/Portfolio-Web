"use client";

import { useReveal } from "@/hooks/useReveal";
import { ArrowRight, Mail } from "lucide-react";

export default function Hero() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center text-center px-5 pt-24 pb-16"
      style={{
        background:
          "linear-gradient(135deg, #dce8ff 0%, #f0f4ff 60%, #e8f0ff 100%)",
      }}
    >
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-5">
          Welcome to our
          <br />
          team Portfolio
        </h1>
        <p className="text-muted-foreground max-w-[480px] mx-auto mb-9 text-base leading-relaxed">
          We are a group of third-year IT students from Cebu State University,
          passionate about building meaningful digital solutions.
        </p>
        <div className="flex flex-wrap gap-3.5 justify-center">
          <a
            href="#project"
            className="inline-flex items-center justify-center gap-1.5 bg-[#3b5bdb] hover:bg-[#2f4ac0] text-white px-7 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 text-sm font-medium"
          >
            View our works <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-1.5 border-2 border-[#3b5bdb] text-[#3b5bdb] hover:bg-[#3b5bdb]/5 px-7 py-2.5 rounded-lg transition-all hover:-translate-y-0.5 text-sm font-medium"
          >
            <Mail className="w-4 h-4" /> Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
