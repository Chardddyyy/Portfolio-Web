"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useReveal } from "@/hooks/useReveal";

const tags = ["Sub Stack", "React", "MySQL", "CSS", "JavaScript"];

export default function Project() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);
  const { ref: titleRef, visible: titleVisible } =
    useReveal<HTMLDivElement>(0.12);

  return (
    <section id="project" className="py-24 px-5" style={{ background: "#f4f6fb" }}>
      <div className="max-w-[900px] mx-auto">
        <div
          ref={titleRef}
          className={`text-center transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-3xl font-bold text-foreground mb-12">
            Our Project
          </h2>
        </div>
        <div
          ref={ref}
          className={`transition-all duration-700 delay-150 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Card className="max-w-[700px] mx-auto border-0 shadow-md">
            <CardContent className="p-10">
              <h3 className="font-serif text-2xl font-bold text-[#3b5bdb] mb-3.5">
                NSTP Student Portal
              </h3>
              <p className="text-muted-foreground leading-7 mb-3 text-[0.95rem]">
                An interactive web-based system designed for NSTP students,
                faculty, and administrators. This platform allows students to
                enroll, access important information about NSTP and the school,
                and securely log in to view their personal records.
              </p>
              <p className="text-muted-foreground leading-7 mb-5 text-[0.95rem]">
                The landing page provides an overview of the NSTP program and
                school details. Once logged in, students can view their profile,
                check their enrolled subjects, submit reports, monitor progress,
                and manage routines all through the system. This helps improve
                organization, communication, and workflow within the NSTP
                program.
              </p>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-[#c5d8ff] text-[#3b5bdb] hover:bg-[#c5d8ff] font-semibold text-xs px-3 py-1 rounded-full"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
