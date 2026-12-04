import Image from "next/image";
import Link from "next/link";
import React from "react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { ArrowRightIcon } from "./Icons";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b-2 border-[#241418]"
    >
      <div className="relative flex min-h-[620px] w-full flex-col justify-between lg:h-[calc(100svh-3.5rem)] lg:min-h-[640px] lg:max-h-[820px]">
        <Image
          src="/Golden Desert Mesa Sunset-herobackground.png"
          alt="Illustrated golden desert mesa sunset with saguaro cacti and canyon boulders"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[46%] bg-[linear-gradient(to_bottom,rgba(43,29,51,0.9)_0%,rgba(68,50,82,0.72)_54%,transparent_100%)] lg:h-[42%]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-[linear-gradient(to_top,rgba(36,20,24,0.92)_0%,rgba(36,20,24,0.72)_54%,transparent_100%)] sm:h-[40%] lg:h-[34%]"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between gap-16 px-6 pt-8 pb-8 sm:px-8 sm:pt-12 sm:pb-10 lg:px-12 lg:pt-14 lg:pb-10">
          <div className="w-full max-w-[1120px]">
            <h1
              id="hero-headline"
              className="font-western text-[clamp(3.15rem,8.2vw,6rem)] leading-[0.94] tracking-[0.01em] text-[#FBF2DE] text-balance"
            >
              {PORTFOLIO_PROFILE.brandName}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <p className="font-display text-[1.35rem] leading-snug font-semibold text-[#FAA85F] sm:text-[1.75rem]">
                {PORTFOLIO_PROFILE.roleTitle}
              </p>
              <span
                aria-hidden="true"
                className="hidden h-4 w-[1.5px] bg-[#FBF2DE]/45 sm:inline-block"
              />
              <span className="font-mono text-xs font-medium text-[#FBF2DE]/95">
                {PORTFOLIO_PROFILE.location}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-6 border-t border-[#FBF2DE]/25 pt-5 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <p className="max-w-[52ch] text-[16px] leading-[1.6] text-[#FBF2DE]/95">
                {PORTFOLIO_PROFILE.heroIntro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-6 lg:justify-end">
              <Link
                href="#projects"
                className="gold-button group inline-flex h-11 items-center gap-2 px-5 text-[14px] font-semibold"
              >
                <span>{PORTFOLIO_PROFILE.heroPrimaryCta}</span>
                <ArrowRightIcon className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="#contact"
                className="parchment-button inline-flex h-11 items-center justify-center px-5 text-[14px] font-semibold"
              >
                {PORTFOLIO_PROFILE.heroSecondaryCta}
              </Link>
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
