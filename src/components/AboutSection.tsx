import React from "react";
import { EDUCATION_RECORDS, PORTFOLIO_PROFILE } from "@/data/portfolio";
import { ArrowUpRightIcon } from "./Icons";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1360px] px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="lg:col-span-6">
          <h2
            id="about-heading"
            className="font-display text-[1.75rem] font-semibold tracking-[-0.01em] text-[#241418] sm:text-[2.25rem]"
          >
            About Me
          </h2>

          <div className="mt-5 space-y-4 text-[16px] leading-[1.68] text-[#241418]">
            {PORTFOLIO_PROFILE.aboutBio.map((paragraph) => (
              <p key={paragraph} className="max-w-[62ch]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-[6px] border border-[#241418]/20 bg-[#F3E4C6] px-3 py-1 font-mono text-xs font-medium text-[#4E3335]">
              8 shipped repositories
            </span>
            <span className="rounded-[6px] border border-[#241418]/20 bg-[#F3E4C6] px-3 py-1 font-mono text-xs font-medium text-[#4E3335]">
              {PORTFOLIO_PROFILE.location}
            </span>
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link group inline-flex items-center gap-1 px-1 py-1 font-mono text-xs font-medium text-[#5E4A6C]"
            >
              <span>github.com/sushil930</span>
              <ArrowUpRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="cartoon-panel overflow-hidden lg:col-span-6">
          <div className="border-b-2 border-[#241418] bg-[#CD7F64] px-6 py-3">
            <h3 className="font-display text-[1.2rem] font-semibold text-[#241418]">
              Education
            </h3>
          </div>

          <div className="divide-y-2 divide-[#241418]/15">
            {EDUCATION_RECORDS.map((entry) => (
              <article key={entry.degree} className="p-6">
                <h4 className="font-display text-[1.15rem] leading-snug font-semibold text-[#241418]">
                  {entry.degree}
                </h4>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#5E4A6C]">
                    {entry.period}
                  </span>
                  <span className="font-mono text-xs text-[#4E3335]">
                    {entry.location}
                  </span>
                </div>
                <div className="mt-1 text-[14px] font-medium text-[#4E3335]">
                  {entry.institution}
                </div>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#241418]">
                  {entry.focus}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
