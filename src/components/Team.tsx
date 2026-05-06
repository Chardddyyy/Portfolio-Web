"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useReveal } from "@/hooks/useReveal";

const team = [
  {
    name: "Richard M Belen",
    avatar: "https://i.pravatar.cc/150?img=11",
    bio: "I work in both frontend and backend development, creating websites that are both functional and visually engaging. I am continuously learning and improving my skills every day, growing more confident and creative with each project.",
  },
  {
    name: "Bernard Mondez",
    avatar: "https://i.pravatar.cc/150?img=52",
    bio: "In our group, I am primarily responsible for creating documentation for projects. I ensure that all details are properly organized for anyone to understand and compare. I also pay close attention to planning and organizing during the project and its development process.",
  },
  {
    name: "Renato Keliste",
    avatar: "https://i.pravatar.cc/150?img=68",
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
      <Card className="h-full border-0 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center bg-[#f4f6fb]">
        <CardContent className="pt-8 pb-8 px-6">
          <img
            src={avatar}
            alt={name}
            className="w-[88px] h-[88px] rounded-full object-cover mx-auto mb-4 border-[3px] border-[#c5d8ff]"
          />
          <h3 className="text-lg font-semibold mb-1.5">{name}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {bio}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Team() {
  const { ref: titleRef, visible: titleVisible } =
    useReveal<HTMLDivElement>(0.12);
  const { ref: introRef, visible: introVisible } =
    useReveal<HTMLDivElement>(0.12);

  return (
    <section id="team" className="bg-white py-24 px-5">
      <div className="max-w-[900px] mx-auto">
        <div
          ref={titleRef}
          className={`text-center transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            The Team
          </h2>
        </div>
        <div
          ref={introRef}
          className={`text-center transition-all duration-700 delay-100 ${
            introVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-muted-foreground max-w-[640px] mx-auto mb-12 leading-7">
            We are three Information Technology students working
            collaboratively on various web development projects. Together, we
            combine our skills, creativity, and dedication to build functional
            and meaningful digital solutions while continuously improving as
            future IT professionals.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
          {team.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
}
