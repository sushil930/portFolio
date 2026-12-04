"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { NAV_SECTIONS, PORTFOLIO_PROFILE } from "@/data/portfolio";
import { CloseIcon, MenuIcon } from "./Icons";

export function GazetteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectsRoute = pathname.startsWith("/projects");

  const [scrolledActiveId, setScrolledActiveId] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollFocusCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      scrollFocusCleanupRef.current?.();
      scrollFocusCleanupRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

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

  const cancelPendingContactFocus = useCallback(() => {
    scrollFocusCleanupRef.current?.();
    scrollFocusCleanupRef.current = null;
  }, []);

  const handleInquireClick = useCallback(() => {
    setMenuOpen(false);
    cancelPendingContactFocus();
    if (!isHome) return;

    const focusContactTarget = () => {
      const focusTarget =
        document.getElementById("dispatch-name") ??
        document.getElementById("dispatch-receipt-heading");
      focusTarget?.focus({ preventScroll: true });
    };

    const contactEl = document.getElementById("contact");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const contactAbsTop = contactEl
      ? contactEl.getBoundingClientRect().top + window.scrollY
      : window.scrollY;
    const targetScroll = Math.min(contactAbsTop, maxScroll);
    const needsScroll =
      contactEl !== null && Math.abs(window.scrollY - targetScroll) > 12;

    if (reducedMotion || !needsScroll) {
      const rafId = window.requestAnimationFrame(focusContactTarget);
      scrollFocusCleanupRef.current = () => window.cancelAnimationFrame(rafId);
      return;
    }

    let timeoutId = 0;
    const cleanup = () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("wheel", onUserInterrupt);
      window.removeEventListener("touchstart", onUserInterrupt);
      window.removeEventListener("keydown", onUserInterrupt);
      scrollFocusCleanupRef.current = null;
    };

    const onUserInterrupt = () => {
      cleanup();
    };

    const onScrollEnd = () => {
      cleanup();
      focusContactTarget();
    };

    window.addEventListener("scrollend", onScrollEnd, { once: true });
    window.addEventListener("wheel", onUserInterrupt, {
      passive: true,
      once: true,
    });
    window.addEventListener("touchstart", onUserInterrupt, {
      passive: true,
      once: true,
    });
    window.addEventListener("keydown", onUserInterrupt, { once: true });
    timeoutId = window.setTimeout(onScrollEnd, 650);
    scrollFocusCleanupRef.current = cleanup;
  }, [cancelPendingContactFocus, isHome]);

  return (
    <header
      data-site-nav
      className="sticky top-0 z-40 border-b-2 border-[#241418] bg-[#5E4A6C] text-[#FBF2DE]"
    >
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 px-6 sm:px-8 lg:px-12">
        <Link
          href={isHome ? "#hero" : "/"}
          onClick={cancelPendingContactFocus}
          className="focus-light inline-flex items-baseline gap-2 whitespace-nowrap text-[#FBF2DE]"
        >
          <span className="font-display text-[17px] font-semibold">
            {PORTFOLIO_PROFILE.brandName}
          </span>
          <span className="hidden font-mono text-xs text-[#FBF2DE]/90 sm:inline">
            {PORTFOLIO_PROFILE.githubHandle}
          </span>
        </Link>

        <nav
          aria-label="Primary section navigation"
          className="hidden items-center gap-6 lg:gap-8 md:flex"
        >
          {NAV_SECTIONS.map((section) => {
            const showHighlight =
              (isProjectsRoute && section.id === "projects") ||
              (isHome && activeId === section.id);

            return (
              <Link
                key={section.id}
                href={getSectionHref(section.id)}
                onClick={cancelPendingContactFocus}
                aria-current={
                  isProjectsRoute && section.id === "projects"
                    ? "page"
                    : isHome && activeId === section.id
                      ? "location"
                      : undefined
                }
                className={`focus-light py-2 text-[14px] transition-colors duration-150 ease-[var(--ease-editorial)] ${
                  showHighlight
                    ? "font-semibold text-[#FBF2DE] underline decoration-[#FAA85F] decoration-2 underline-offset-[6px]"
                    : "font-medium text-[#FBF2DE]/90 hover:text-[#FBF2DE] hover:underline hover:decoration-[#FAA85F]/75 hover:decoration-2 hover:underline-offset-[6px]"
                }`}
              >
                {section.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={isHome ? "#contact" : "/#contact"}
            onClick={handleInquireClick}
            className="gold-button inline-flex h-9 items-center justify-center px-4 text-[13px] font-semibold"
          >
            Get in touch
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-site-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="parchment-button inline-flex h-10 w-10 items-center justify-center md:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-site-nav"
          aria-label="Mobile section navigation"
          className="absolute inset-x-0 top-full border-b-2 border-[#241418] bg-[#5E4A6C] px-6 py-4 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_SECTIONS.map((section) => (
              <Link
                key={section.id}
                href={getSectionHref(section.id)}
                onClick={() => {
                  cancelPendingContactFocus();
                  setMenuOpen(false);
                }}
                aria-current={
                  isProjectsRoute && section.id === "projects"
                    ? "page"
                    : isHome && activeId === section.id
                      ? "location"
                      : undefined
                }
                className={`flex items-center justify-between rounded-[8px] border-2 border-[#241418] px-3 py-2 text-[14px] font-medium transition-colors duration-150 ease-[var(--ease-editorial)] ${
                  activeId === section.id
                    ? "bg-[#FAA85F] text-[#241418]"
                    : "bg-[#FBF2DE] text-[#241418]"
                }`}
              >
                <span>{section.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
