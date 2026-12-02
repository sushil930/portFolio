import Image from "next/image";
import Link from "next/link";
import React from "react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b-2 border-[#241418]"
    >
      <div className="relative flex min-h-[560px] w-full flex-col justify-end lg:h-[calc(100svh-3.5rem)] lg:min-h-[600px] lg:max-h-[780px]">
        <Image
          src="/Golden Desert Mesa Sunset-herobackground.png"
          alt="Illustrated golden desert mesa sunset with saguaro cacti and canyon boulders"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_46%]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#241418]/30 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-48 pb-6 sm:px-8 sm:pt-56 sm:pb-8 lg:px-12 lg:pt-48 lg:pb-9">
          <div className="cartoon-panel grid grid-cols-1 overflow-hidden lg:grid-cols-12">
            <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
              <div>
                <h1
                  id="hero-headline"
                  className="font-western text-[2rem] leading-[1.02] tracking-[0.02em] text-[#241418] sm:text-[3.35rem] lg:text-[4.1rem]"
                >
                  {PORTFOLIO_PROFILE.brandName}
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <p className="inline-block rounded-[8px] border-2 border-[#241418] bg-[#FAA85F] px-3.5 py-1 font-display text-[1rem] font-bold tracking-[-0.01em] text-[#241418] sm:text-[1.15rem]">
                    {PORTFOLIO_PROFILE.roleTitle}
                  </p>
                  <span className="rounded-[6px] border border-[#241418] bg-[#F3E4C6] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.05em] text-[#4E3335] uppercase">
                    {PORTFOLIO_PROFILE.location}
                  </span>
                </div>
              </div>

              <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.58] text-[#4E3335] sm:text-[15.5px]">
                {PORTFOLIO_PROFILE.heroIntro}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-5 border-t-2 border-[#241418] bg-[#5E4A6C] p-5 text-[#FBF2DE] sm:p-7 lg:col-span-5 lg:border-t-0 lg:border-l-2">
              <p className="font-display text-[1.15rem] leading-snug font-bold text-[#FBF2DE] sm:text-[1.28rem]">
                {PORTFOLIO_PROFILE.availability}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="#projects"
                  className="gold-button group inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[11.5px] font-semibold tracking-[0.08em] uppercase"
                >
                  <span>{PORTFOLIO_PROFILE.heroPrimaryCta}</span>
                  <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="#contact"
                  className="parchment-button inline-flex items-center justify-center px-4 py-2.5 font-mono text-[11.5px] font-semibold tracking-[0.08em] uppercase"
                >
                  {PORTFOLIO_PROFILE.heroSecondaryCta}
                </Link>

                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-light group inline-flex items-center gap-1.5 rounded-[8px] border-2 border-[#FBF2DE]/85 bg-[#4A3956] px-4 py-2.5 font-mono text-[11.5px] font-medium text-[#FBF2DE] transition-colors duration-150 ease-[var(--ease-editorial)] hover:border-[#FAA85F] hover:text-[#FAA85F]"
                >
                  <span>GitHub {PORTFOLIO_PROFILE.githubHandle}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="h-3 w-full border-t-2 border-[#241418] bg-[#CD7F64]"
      />
    </section>
  );
}
