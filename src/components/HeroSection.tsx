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
      <div className="relative flex min-h-[580px] w-full flex-col justify-start lg:h-[calc(100svh-3.5rem)] lg:min-h-[620px] lg:max-h-[780px]">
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
          className="pointer-events-none absolute top-0 left-0 h-[84%] w-full bg-[radial-gradient(ellipse_96%_88%_at_18%_32%,rgba(43,29,51,0.92)_0%,rgba(68,50,82,0.8)_54%,transparent_100%)] sm:h-[76%] lg:h-[74%] lg:w-[68%]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#241418]/25 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 pt-12 pb-36 sm:px-8 sm:pt-16 sm:pb-48 lg:px-12 lg:pt-24 lg:pb-56">
          <div className="max-w-[560px]">
            <h1
              id="hero-headline"
              className="font-western text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[0.01em] text-[#FBF2DE] text-balance"
            >
              {PORTFOLIO_PROFILE.brandName}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <p className="font-display text-[1.25rem] leading-snug font-semibold text-[#FAA85F] sm:text-[1.5rem]">
                {PORTFOLIO_PROFILE.roleTitle}
              </p>
              <span
                aria-hidden="true"
                className="hidden h-4 w-[1.5px] bg-[#FBF2DE]/40 sm:inline-block"
              />
              <span className="font-mono text-xs font-medium text-[#FBF2DE]/90">
                {PORTFOLIO_PROFILE.location}
              </span>
            </div>

            <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.6] text-[#FBF2DE]/95">
              {PORTFOLIO_PROFILE.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#projects"
                className="gold-button group inline-flex h-11 items-center gap-2 px-5 text-[14px] font-semibold"
              >
                <span>{PORTFOLIO_PROFILE.heroPrimaryCta}</span>
                <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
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
