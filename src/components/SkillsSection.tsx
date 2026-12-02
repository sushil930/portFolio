import React from "react";
import { SKILLS_LIST } from "@/data/portfolio";
import { TechLogo } from "./TechLogos";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-y-2 border-[#241418] bg-[#F3E4C6] py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <h2
          id="skills-heading"
          className="font-display text-[1.9rem] font-bold tracking-[-0.015em] text-[#241418] sm:text-[2.25rem]"
        >
          Skills
        </h2>

        <ul className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8">
          {SKILLS_LIST.map((skill) => (
            <li
              key={skill.id}
              className="flex flex-col items-center justify-center gap-3 rounded-[10px] border-2 border-[#241418] bg-[#FBF2DE] px-3 py-5 text-center"
            >
              <TechLogo id={skill.id} className="h-8 w-8 shrink-0" />
              <span className="text-[14px] font-semibold tracking-[-0.01em] text-[#241418]">
                {skill.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
