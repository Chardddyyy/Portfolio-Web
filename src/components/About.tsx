"use client";

import { useReveal } from "@/hooks/useReveal";

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);

  return (
    <section id="about" className="bg-white py-24 px-5">
      <div
        ref={ref}
        className={`max-w-[900px] mx-auto text-center transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
          About Us
        </h2>
        <p className="text-muted-foreground max-w-[600px] mx-auto leading-7 text-[0.97rem]">
          We are a group of third-year Information Technology students from Cebu
          State University – Naga Campus. As aspiring IT professionals, we are
          passionate about exploring technology, building websites, and
          continuously improving our technical skills. This portfolio showcases
          our collaborative works, projects, and the knowledge we have
          developed throughout our journey in tech.
        </p>
      </div>
    </section>
  );
}
