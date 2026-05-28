"use client";

import { useReveal } from "@/hooks/useReveal";

const tags = ["Sub Stack", "React", "MySQL", "CSS", "JavaScript"];

export default function Project() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);
  const { ref: titleRef, visible: titleVisible } =
    useReveal<HTMLDivElement>(0.12);

  return (
    <section id="project" className="py-32 px-5 bg-[#fafafa]">
      <div className="max-w-[900px] mx-auto">
        <div
          ref={titleRef}
          className={`text-center transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-xs font-medium text-black/40 mb-6 tracking-wide uppercase">
            Project
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 tracking-tight">
            Featured work
          </h2>
          <p className="text-muted-foreground max-w-[500px] mx-auto mb-16">
            A glimpse into what we have built together as a team.
          </p>
        </div>
        <div
          ref={ref}
          className={`transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="max-w-[720px] mx-auto rounded-3xl border border-border/50 bg-white p-8 sm:p-12 hover:border-border transition-colors duration-300">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Live Project</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 tracking-tight">
              NSTP Student Portal
            </h3>
            <p className="text-muted-foreground leading-8 mb-4 text-[0.95rem]">
              An interactive web-based system designed for NSTP students,
              faculty, and administrators. This platform allows students to
              enroll, access important information about NSTP and the school,
              and securely log in to view their personal records.
            </p>
            <p className="text-muted-foreground leading-8 mb-8 text-[0.95rem]">
              The landing page provides an overview of the NSTP program and
              school details. Once logged in, students can view their profile,
              check enrolled subjects, submit reports, monitor progress,
              and manage routines — all through one unified system.
            </p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-black/[0.04] text-black/60 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
