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
      <Card className="h-full border-0 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center">
        <CardContent className="pt-8 pb-8 px-6">
          <div className="w-12 h-12 rounded-full bg-[#3b5bdb]/10 flex items-center justify-center mx-auto mb-4">
            <Icon className="w-6 h-6 text-[#3b5bdb]" />
          </div>
          <h3 className="text-lg font-semibold mb-2.5">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Values() {
  return (
    <section id="values" className="py-24 px-5" style={{ background: "#f4f6fb" }}>
      <div className="max-w-[900px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
          {values.map((v) => (
            <ValueCard key={v.title} {...v} />
          ))}
        </div>
      </div>
    </section>
  );
}
