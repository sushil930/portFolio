"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { NAV_SECTIONS, PORTFOLIO_PROFILE } from "@/data/portfolio";
import { CloseIcon, MenuIcon } from "./Icons";

export function GazetteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectsRoute = pathname.startsWith("/projects");

  const [scrolledActiveId, setScrolledActiveId] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!isHome) return;

    const computeActiveSection = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom <= 24) {
        setScrolledActiveId("contact");
        return;
      }

      const anchorLine = window.scrollY + 120;
      let current: string = NAV_SECTIONS[0].id;
      for (const section of NAV_SECTIONS) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= anchorLine) {
          current = section.id;
        }
      }
      setScrolledActiveId(current);
    };

    computeActiveSection();
    let rafId = 0;
    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeActiveSection();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isHome]);

  const activeId = isProjectsRoute
    ? "projects"
    : isHome
      ? scrolledActiveId
      : "hero";

  const getSectionHref = (id: string) => {
    if (isHome) return `#${id}`;
    if (id === "projects") return "/projects";
    return `/#${id}`;
  };

  const handleInquireClick = () => {
    setMenuOpen(false);
    if (!isHome) return;
    const focusTarget =
      document.getElementById("dispatch-name") ??
      document.getElementById("dispatch-receipt-heading");
    if (focusTarget) {
      window.requestAnimationFrame(() => {
        focusTarget.focus({ preventScroll: true });
      });
    }
  };

  return (
    <header
      data-gazette-nav
      className="paper-sticky-surface sticky top-0 z-40 border-b border-[#0D0D0D]"
    >
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href={isHome ? "#hero" : "/"}
          className="ink-embedded inline-flex items-baseline gap-1.5 text-sm tracking-[0.04em] text-[#0D0D0D] whitespace-nowrap"
        >
          <span className="font-bold">{PORTFOLIO_PROFILE.mastheadBrand}</span>
          <span className="text-[#363634]">/</span>
          <span className="font-normal">
            {PORTFOLIO_PROFILE.mastheadPublication}
          </span>
        </Link>

        <nav
          aria-label="Primary section navigation"
          className="ink-embedded hidden items-center gap-5 lg:gap-7 md:flex"
        >
          {NAV_SECTIONS.map((section) => {
            const showUnderline =
              (isProjectsRoute && section.id === "projects") ||
              (isHome && activeId === section.id && section.id !== "hero");

            return (
              <Link
                key={section.id}
                href={getSectionHref(section.id)}
                aria-current={
                  isProjectsRoute && section.id === "projects"
                    ? "page"
                    : isHome && activeId === section.id
                      ? "location"
                      : undefined
                }
                className={`py-1 text-[11px] tracking-[0.11em] transition-opacity ${
                  showUnderline
                    ? "font-semibold text-[#0D0D0D] underline decoration-[#0D0D0D] decoration-[1.5px] underline-offset-[6px]"
                    : "font-medium text-[#1B1B1A] hover:text-[#0D0D0D] hover:opacity-75"
                }`}
              >
                {section.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href={isHome ? "#contact" : "/#contact"}
            onClick={handleInquireClick}
            className="ink-button inline-flex items-center justify-center px-4 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase"
          >
            INQUIRE
          </Link>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-gazette-index"
            aria-label={menuOpen ? "Close section index" : "Open section index"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="paper-button inline-flex h-10 w-10 items-center justify-center md:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-gazette-index"
          aria-label="Mobile section navigation"
          className="paper-sticky-surface absolute inset-x-0 top-full border-b border-[#0D0D0D] px-5 py-3 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_SECTIONS.map((section, idx) => (
              <Link
                key={section.id}
                href={getSectionHref(section.id)}
                onClick={() => setMenuOpen(false)}
                aria-current={
                  isProjectsRoute && section.id === "projects"
                    ? "page"
                    : isHome && activeId === section.id
                      ? "location"
                      : undefined
                }
                className={`flex items-center justify-between border border-[#0D0D0D] px-3 py-2 text-xs font-medium tracking-[0.08em] ${
                  activeId === section.id
                    ? "isolate bg-[#0D0D0D] text-[#E6E6E6]"
                    : "bg-[#0D0D0D]/[0.04] text-[#0D0D0D]"
                }`}
              >
                <span>{section.label}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-75">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
