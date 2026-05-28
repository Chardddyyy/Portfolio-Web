"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useReveal } from "@/hooks/useReveal";
import { BookOpen, Users, Code2 } from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "Learning",
    description:
      "We are passionate about continuously learning and adapting to new technologies in the ever-evolving field of IT. Every challenge is an opportunity to grow and improve.",
  },
  {
    icon: Users,
    title: "Team Work",
    description:
      "We believe that collaboration is the key to success. As a group, we support and lift each other — combining our strengths to produce better ideas and stronger solutions.",
  },
  {
    icon: Code2,
    title: "Coding",
    description:
      "We enjoy transforming ideas into functional solutions through programming. Coding allows us to solve real-world problems and build meaningful digital products.",
  },
];

function ValueCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="group h-full p-8 rounded-2xl border border-border/40 bg-white hover:border-border/80 hover:shadow-sm transition-all duration-300">
        <div className="w-10 h-10 rounded-xl bg-black/[0.03] flex items-center justify-center mb-5 group-hover:bg-black/[0.06] transition-colors">
          <Icon className="w-5 h-5 text-foreground/70" />
        </div>
        <h3 className="text-base font-semibold mb-2.5 tracking-tight">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Values() {
  return (
    <section id="values" className="py-32 px-5 bg-white">
      <div className="max-w-[900px] mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-xs font-medium text-black/40 mb-6 tracking-wide uppercase">
            Values
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            What drives us
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {values.map((v) => (
            <ValueCard key={v.title} {...v} />
          ))}
        </div>
      </div>
    </section>
  );
}
