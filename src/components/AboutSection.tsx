import React from "react";
import { EDUCATION_RECORDS, PORTFOLIO_PROFILE } from "@/data/portfolio";
import { ArrowUpRightIcon } from "./Icons";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="lg:col-span-6">
          <h2
            id="about-heading"
            className="font-display text-[1.9rem] font-bold tracking-[-0.015em] text-[#241418] sm:text-[2.25rem]"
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
            <span className="rounded-[8px] border-2 border-[#241418] bg-[#FAA85F] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#241418] uppercase">
              8 Shipped Repositories
            </span>
            <span className="rounded-[8px] border-2 border-[#241418] bg-[#CD7F64]/35 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#241418] uppercase">
              {PORTFOLIO_PROFILE.location}
            </span>
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-flex items-center gap-1 px-1 py-1 font-mono text-[12px] font-semibold text-[#5E4A6C]"
            >
              <span>github.com/sushil930</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="cartoon-panel overflow-hidden lg:col-span-6">
          <div className="border-b-2 border-[#241418] bg-[#CD7F64] px-5 py-3">
            <h3 className="font-display text-[1.2rem] font-bold text-[#241418]">
              Education
            </h3>
          </div>

          <div className="divide-y-2 divide-[#241418]/20">
            {EDUCATION_RECORDS.map((entry) => (
              <article key={entry.degree} className="p-5 sm:p-6">
                <h4 className="font-display text-[1.15rem] leading-snug font-bold text-[#241418]">
                  {entry.degree}
                </h4>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-[11.5px] font-semibold tracking-[0.04em] text-[#5E4A6C]">
                    {entry.period}
                  </span>
                  <span className="font-mono text-[11px] text-[#4E3335]">
                    {entry.location}
                  </span>
                </div>
                <div className="mt-1 text-[14px] font-medium text-[#4E3335]">
                  {entry.institution}
                </div>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#241418]">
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
