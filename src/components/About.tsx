"use client";

import { useReveal } from "@/hooks/useReveal";

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);

  return (
    <section id="about" className="bg-[#fafafa] py-32 px-5">
      <div
        ref={ref}
        className={`max-w-[680px] mx-auto text-center transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-xs font-medium text-black/40 mb-6 tracking-wide uppercase">
          About
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 tracking-tight leading-snug">
          Three students, one shared vision
        </h2>
        <p className="text-muted-foreground leading-8 text-[1rem]">
          We are a group of third-year Information Technology students from Cavite State University – Naic Campus. As aspiring IT professionals, we are passionate about exploring technology, developing websites, and continuously enhancing our technical skills. This portfolio showcases our collaborative projects, creative works, and the knowledge we have gained throughout our academic journey. Through teamwork, innovation, and dedication, we strive to grow as future developers and contribute meaningful solutions in the field of technology.
        </p>
      </div>
    </section>
  );
}
