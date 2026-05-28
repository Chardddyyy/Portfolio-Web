"use client";

import { useReveal } from "@/hooks/useReveal";

const team = [
  {
    name: "Richard M Belen",
    avatar: "/Belen.jpeg",
    bio: "I work in both frontend and backend development, creating websites that are both functional and visually engaging. I am continuously learning and improving my skills every day, growing more confident and creative with each project.",
  },
  {
    name: "Bernard Mondez",
    avatar: "/Bernard.jpeg",
    bio: "In our group, I am primarily responsible for creating documentation for projects. I ensure that all details are properly organized for anyone to understand and compare. I also pay close attention to planning and organizing during the project and its development process.",
  },
  {
    name: "Renato Keliste",
    avatar: "/Keliste.jpg",
    bio: "I provide overall support and assistance within the team — helping whenever needed to ensure smooth collaboration. I focus on coordinating, organizing, and supporting different aspects of the project, making sure everything runs on track and works efficiently.",
  },
];

function TeamCard({
  name,
  avatar,
  bio,
}: {
  name: string;
  avatar: string;
  bio: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="group h-full text-center">
        <div className="relative mb-5 mx-auto w-[100px] h-[100px]">
          <img
            src={avatar}
            alt={name}
            className="w-full h-full rounded-2xl object-cover border border-border/50 group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <h3 className="text-base font-semibold mb-2 tracking-tight">{name}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-[280px] mx-auto">
          {bio}
        </p>
      </div>
    </div>
  );
}

export default function Team() {
  const { ref: titleRef, visible: titleVisible } =
    useReveal<HTMLDivElement>(0.12);
  const { ref: introRef, visible: introVisible } =
    useReveal<HTMLDivElement>(0.12);

  return (
    <section id="team" className="bg-[#fafafa] py-32 px-5">
      <div className="max-w-[900px] mx-auto">
        <div
          ref={titleRef}
          className={`text-center transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-xs font-medium text-black/40 mb-6 tracking-wide uppercase">
            Team
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 tracking-tight">
            Meet the crew
          </h2>
        </div>
        <div
          ref={introRef}
          className={`text-center transition-all duration-1000 delay-100 ${
            introVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-muted-foreground max-w-[540px] mx-auto mb-16 leading-8">
            Three IT students combining skills, creativity, and dedication
            to build meaningful digital solutions.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {team.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
}
