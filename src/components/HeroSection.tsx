import Image from "next/image";
import React from "react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { ArrowRightIcon } from "./Icons";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-headline"
      className="mx-auto max-w-[1360px] px-5 pt-7 pb-7 sm:px-8 lg:px-12 lg:pt-8 lg:pb-8"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="ink-embedded lg:col-span-7">
          <div className="mb-4 inline-block border border-[#0D0D0D] bg-[#0D0D0D]/[0.03] px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-[#0D0D0D]">
            {PORTFOLIO_PROFILE.editionStamp}
          </div>

          <h1
            id="hero-headline"
            className="font-display text-[2.35rem] leading-[1.03] font-bold tracking-[-0.025em] text-[#0D0D0D] text-balance sm:text-[3.2rem] lg:text-[3.75rem]"
          >
            {PORTFOLIO_PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-[1.52] text-[#1B1B1A] sm:text-[1.1875rem]">
            {PORTFOLIO_PROFILE.thesisLead}{" "}
            {PORTFOLIO_PROFILE.thesisBody}
            <strong className="font-semibold text-[#0D0D0D]">
              {PORTFOLIO_PROFILE.thesisHighlightOne}
            </strong>
            {PORTFOLIO_PROFILE.thesisMid}
            <strong className="font-semibold text-[#0D0D0D]">
              {PORTFOLIO_PROFILE.thesisHighlightTwo}
            </strong>
            {PORTFOLIO_PROFILE.thesisTail}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 border-b border-[#0D0D0D] pb-1 text-[15px] font-medium text-[#0D0D0D] transition-opacity hover:opacity-75"
            >
              <span>{PORTFOLIO_PROFILE.primaryActionLabel}</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
            </a>

            <a
              href="#projects"
              className="text-[15px] font-normal text-[#1B1B1A] transition-colors hover:text-[#0D0D0D] hover:underline hover:underline-offset-4"
            >
              {PORTFOLIO_PROFILE.secondaryActionLabel}
            </a>
          </div>
        </div>

        <aside
          aria-label="Systems architecture figure and stack specification summary"
          className="ink-embedded border border-[#0D0D0D] bg-transparent lg:col-span-5"
        >
          <figure className="border-b border-[#0D0D0D] bg-transparent px-4 pt-4 pb-2.5 sm:px-5">
            <div className="overflow-hidden">
              <Image
                src="/plates/fig-01-routing-loop.png"
                alt="Black-ink technical engraving showing Input flowing through Router, Guard, Vector DB, Eval, and Output with routing and evaluation feedback loops."
                width={1364}
                height={604}
                priority
                className="h-auto w-full mix-blend-multiply"
              />
            </div>
            <figcaption className="mt-2.5 text-center font-mono text-[11px] tracking-[0.08em] text-[#1B1B1A]">
              {PORTFOLIO_PROFILE.plateFigureCaption}
            </figcaption>
          </figure>

          <div className="border-b border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-4 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#0D0D0D] uppercase">
            {PORTFOLIO_PROFILE.stackFocusTitle}
          </div>

          <div className="border-b border-[#0D0D0D]/25 px-4 py-2 text-[13px] font-medium text-[#0D0D0D]">
            {PORTFOLIO_PROFILE.stackFocusLine}
          </div>

          <dl className="grid grid-cols-2">
            {PORTFOLIO_PROFILE.ledgerCells.map((cell, index) => {
              const rightCol = index % 2 === 1;
              const bottomRow = index >= 2;
              return (
                <div
                  key={cell.label}
                  className={`px-3.5 py-2 ${
                    rightCol ? "border-l border-[#0D0D0D]/25" : ""
                  } ${!bottomRow ? "border-b border-[#0D0D0D]/25" : ""}`}
                >
                  <dt className="font-mono text-[11px] tracking-[0.07em] text-[#363634] uppercase">
                    {cell.label}
                  </dt>
                  <dd className="mt-0.5 text-[12.5px] font-semibold text-[#0D0D0D]">
                    {cell.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </aside>
      </div>
    </section>
  );
}
