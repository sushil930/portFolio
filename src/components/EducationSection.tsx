import React from "react";
import { EDUCATION_RECORDS, FOUNDATION_NOTES } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-[1360px] px-5 pb-12 sm:px-8 lg:px-12 lg:pb-16"
    >
      <div className="ink-embedded border-t-2 border-[#0D0D0D] pt-4">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="education-heading"
            className="text-[1.125rem] font-semibold tracking-[0.04em] text-[#0D0D0D] uppercase"
          >
            05 — EDUCATION &amp; CREDENTIALS
          </h2>
          <p className="text-[13px] text-[#363634]">
            Academic foundations in machine learning, systems programming, and distributed databases (sample record).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="divide-y divide-[#0D0D0D] border-y border-[#0D0D0D] lg:col-span-7">
            {EDUCATION_RECORDS.map((entry) => (
              <article
                key={entry.degree}
                className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-3">
                  <div className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#0D0D0D] tabular-nums">
                    {entry.period}
                  </div>
                  <div className="mt-1 text-[12px] text-[#363634]">
                    {entry.location}
                  </div>
                </div>

                <div className="sm:col-span-9">
                  <h3 className="font-display text-[1.22rem] leading-snug font-semibold text-[#0D0D0D]">
                    {entry.degree}
                  </h3>
                  <div className="mt-1 text-[14px] font-medium text-[#1B1B1A]">
                    {entry.institution}
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.58] text-[#1B1B1A]">
                    {entry.focus}
                  </p>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.04em] text-[#363634]">
                    {entry.notes}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <aside
            aria-label="Technical foundations and research notes"
            className="border border-[#0D0D0D] bg-transparent lg:col-span-5"
          >
            <div className="border-b border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-4 py-2.5 text-[11px] font-semibold tracking-[0.1em] text-[#0D0D0D] uppercase">
              FOUNDATIONS &amp; RESEARCH NOTES
            </div>
            <ul className="divide-y divide-[#0D0D0D]/25">
              {FOUNDATION_NOTES.map((item) => (
                <li key={item.code} className="px-4 py-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[14px] font-semibold text-[#0D0D0D]">
                      {item.title}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.08em] text-[#363634]">
                      {item.code}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#1B1B1A]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
