import React from "react";
import { SKILL_DOMAINS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-[1360px] px-5 pb-12 sm:px-8 lg:px-12 lg:pb-16"
    >
      <div className="ink-embedded border-t-2 border-[#0D0D0D] pt-4">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="skills-heading"
            className="text-[1.125rem] font-semibold tracking-[0.04em] text-[#0D0D0D] uppercase"
          >
            03 — CORE SKILLS
          </h2>
          <p className="max-w-[56ch] text-[13px] text-[#363634]">
            Production competencies ordered by system layer—verified through architecture delivery rather than self-scored meters.
          </p>
        </div>

        <div className="divide-y divide-[#0D0D0D] border-y border-[#0D0D0D]">
          {SKILL_DOMAINS.map((domain) => (
            <article
              key={domain.code}
              className="grid grid-cols-1 gap-5 py-6 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-[#0D0D0D] bg-[#0D0D0D]/[0.075] font-mono text-xs font-medium text-[#0D0D0D]">
                    {domain.code}
                  </span>
                  <h3 className="font-display text-[1.25rem] leading-tight font-semibold text-[#0D0D0D]">
                    {domain.title}
                  </h3>
                </div>
                <p className="mt-2 font-mono text-[11px] tracking-[0.05em] text-[#363634] uppercase">
                  {domain.focus}
                </p>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#1B1B1A]">
                  {domain.summary}
                </p>
              </div>

              <div className="lg:col-span-8 lg:border-l lg:border-[#0D0D0D]/25 lg:pl-8">
                <ul className="divide-y divide-[#0D0D0D]/20">
                  {domain.practices.map((practice, idx) => (
                    <li
                      key={practice}
                      className="flex items-baseline gap-3.5 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#363634]">
                        0{idx + 1}
                      </span>
                      <span className="text-[14.5px] leading-[1.55] text-[#0D0D0D]">
                        {practice}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
