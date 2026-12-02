import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { GazetteHeader } from "@/components/GazetteHeader";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from "@/components/Icons";
import { PORTFOLIO_PROFILE, PROJECT_CASES } from "@/data/portfolio";

interface ProjectDossierPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECT_CASES.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDossierPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECT_CASES.find((p) => p.slug === slug);
  if (!project) {
    return {
      title: "Project Not Found — AI Systems Gazette",
    };
  }
  return {
    title: `${project.title} — AI Systems Gazette`,
    description: project.summary,
  };
}

export default async function ProjectDossierPage({
  params,
}: ProjectDossierPageProps) {
  const { slug } = await params;
  const currentIndex = PROJECT_CASES.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECT_CASES[currentIndex];
  const prevProject =
    currentIndex > 0 ? PROJECT_CASES[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECT_CASES.length - 1
      ? PROJECT_CASES[currentIndex + 1]
      : null;

  return (
    <div className="min-h-screen text-[#0D0D0D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:border focus:border-[#0D0D0D] focus:bg-[#0D0D0D] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#E6E6E6]"
      >
        Skip to case study dossier
      </a>

      <GazetteHeader />

      <main
        id="main-content"
        className="mx-auto max-w-[1360px] px-5 pb-16 sm:px-8 lg:px-12"
      >
        <div className="ink-embedded flex flex-wrap items-center justify-between gap-3 border-b border-[#0D0D0D] py-3">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#0D0D0D] uppercase transition-opacity hover:opacity-75"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
            <span>ALL PROJECTS ARCHIVE</span>
          </Link>

          <div className="font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase tabular-nums">
            [ DOSSIER {project.indexNumber} · {project.category} · {project.year} ]
          </div>
        </div>

        <article className="pt-8">
          <header className="ink-embedded border-b-2 border-[#0D0D0D] pb-7">
            <h1 className="font-display text-[2.25rem] leading-[1.06] font-bold tracking-[-0.025em] text-[#0D0D0D] text-balance sm:text-[3rem] lg:text-[3.5rem]">
              {project.title}
            </h1>
            <p className="mt-3 text-[1.125rem] font-medium text-[#1B1B1A] sm:text-[1.25rem]">
              {project.subtitle}
            </p>
            <p className="mt-4 max-w-[62ch] text-[15.5px] leading-[1.65] text-[#1B1B1A]">
              {project.summary}
            </p>

            <dl className="mt-7 grid grid-cols-1 border-y border-[#0D0D0D] sm:grid-cols-2 lg:grid-cols-4">
              <div className="px-4 py-3">
                <dt className="font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase">
                  ENGINEERING ROLE
                </dt>
                <dd className="mt-1 text-[13.5px] font-semibold text-[#0D0D0D]">
                  {project.role}
                </dd>
              </div>
              <div className="border-t border-[#0D0D0D] px-4 py-3 sm:border-t-0 sm:border-l">
                <dt className="font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase">
                  SYSTEM DOMAIN
                </dt>
                <dd className="mt-1 font-mono text-[12.5px] font-medium text-[#0D0D0D]">
                  {project.category}
                </dd>
              </div>
              <div className="border-t border-[#0D0D0D] px-4 py-3 lg:border-t-0 lg:border-l">
                <dt className="font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase">
                  EDITION YEAR
                </dt>
                <dd className="mt-1 font-mono text-[13px] font-medium text-[#0D0D0D] tabular-nums">
                  {project.year}
                </dd>
              </div>
              <div className="border-t border-[#0D0D0D] px-4 py-3 sm:border-l lg:border-t-0">
                <dt className="font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase">
                  SOURCE &amp; DEPLOYMENT
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={project.architectureNotes.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link inline-flex items-center gap-1 font-mono text-[12px] font-medium text-[#0D0D0D]"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                  {project.architectureNotes.liveUrl && (
                    <a
                      href={project.architectureNotes.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex items-center gap-1 font-mono text-[12px] font-medium text-[#0D0D0D]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                </dd>
              </div>
            </dl>
          </header>

          <section
            aria-labelledby="pipeline-heading"
            className="ink-embedded mt-10"
          >
            <h2
              id="pipeline-heading"
              className="text-[1.125rem] font-semibold tracking-[0.04em] text-[#0D0D0D] uppercase"
            >
              01 — SYSTEM EXECUTION PIPELINE
            </h2>
            <div className="mt-4 grid grid-cols-1 border-y border-[#0D0D0D] sm:grid-cols-2 lg:grid-cols-4">
              {project.architecturePipeline.map((stage, idx) => {
                const borderClasses =
                  idx === 0
                    ? ""
                    : idx === 1
                      ? "border-t sm:border-t-0 sm:border-l"
                      : idx === 2
                        ? "border-t lg:border-t-0 lg:border-l"
                        : "border-t sm:border-l lg:border-t-0";

                return (
                  <div
                    key={stage.step}
                    className={`flex flex-col border-[#0D0D0D] p-4 ${borderClasses}`}
                  >
                    <h3 className="border-b border-[#0D0D0D]/25 pb-2 font-display text-[1.15rem] font-semibold text-[#0D0D0D]">
                      <span className="font-mono text-[12px] tracking-[0.06em] text-[#363634] tabular-nums">
                        {stage.step} —{" "}
                      </span>
                      {stage.stage}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#1B1B1A]">
                      {stage.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section
            aria-labelledby="analysis-heading"
            className="ink-embedded mt-10"
          >
            <h2
              id="analysis-heading"
              className="text-[1.125rem] font-semibold tracking-[0.04em] text-[#0D0D0D] uppercase"
            >
              02 — ENGINEERING CONSTRAINTS &amp; TRADEOFFS
            </h2>
            <dl className="mt-4 grid grid-cols-1 border border-[#0D0D0D] bg-[#0D0D0D]/[0.045] lg:grid-cols-3">
              <div className="p-5 lg:p-6">
                <dt className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#363634] uppercase">
                  Problem Constraint
                </dt>
                <dd className="mt-2 text-[14.5px] leading-[1.62] text-[#0D0D0D]">
                  {project.architectureNotes.challenge}
                </dd>
              </div>
              <div className="border-t border-[#0D0D0D] p-5 lg:border-t-0 lg:border-l lg:p-6">
                <dt className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#363634] uppercase">
                  System Decision
                </dt>
                <dd className="mt-2 text-[14.5px] leading-[1.62] text-[#0D0D0D]">
                  {project.architectureNotes.solution}
                </dd>
              </div>
              <div className="border-t border-[#0D0D0D] p-5 lg:border-t-0 lg:border-l lg:p-6">
                <dt className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#363634] uppercase">
                  Engineering Tradeoff
                </dt>
                <dd className="mt-2 text-[14.5px] leading-[1.62] text-[#0D0D0D]">
                  {project.architectureNotes.tradeoff}
                </dd>
              </div>
            </dl>
          </section>

          <section
            aria-labelledby="deliverables-heading"
            className="ink-embedded mt-10 grid grid-cols-1 gap-8 border-t border-[#0D0D0D] pt-7 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <h2
                id="deliverables-heading"
                className="text-[1.125rem] font-semibold tracking-[0.04em] text-[#0D0D0D] uppercase"
              >
                03 — STACK &amp; DELIVERABLES
              </h2>
              <ul
                aria-label={`${project.title} full stack`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-2.5 py-1 font-mono text-[11.5px] text-[#0D0D0D]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-[#0D0D0D]/25 lg:pl-8">
              <ul className="divide-y divide-[#0D0D0D]/25 border-y border-[#0D0D0D]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0D0D0D]" />
                    <span className="text-[14.5px] leading-relaxed text-[#0D0D0D]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>

        <nav
          aria-label="Adjacent project case studies"
          className="mt-12 border-t-2 border-[#0D0D0D] pt-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="ink-embedded group block border border-[#0D0D0D] p-4 transition-colors hover:bg-[#0D0D0D]/[0.045]"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase">
                    <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
                    <span>PREVIOUS DOSSIER ({prevProject.indexNumber})</span>
                  </div>
                  <div className="mt-1 font-display text-[1.15rem] font-semibold text-[#0D0D0D]">
                    {prevProject.title}
                  </div>
                </Link>
              ) : (
                <Link
                  href="/projects"
                  className="ink-embedded group block border border-[#0D0D0D] p-4 transition-colors hover:bg-[#0D0D0D]/[0.045]"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase">
                    <ArrowLeftIcon className="h-3.5 w-3.5" />
                    <span>ARCHIVE INDEX</span>
                  </div>
                  <div className="mt-1 font-display text-[1.15rem] font-semibold text-[#0D0D0D]">
                    Back to Complete Systems Index
                  </div>
                </Link>
              )}
            </div>

            <div>
              {nextProject ? (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="ink-embedded group block border border-[#0D0D0D] p-4 text-left transition-colors hover:bg-[#0D0D0D]/[0.045] sm:text-right"
                >
                  <div className="flex items-center justify-start gap-1.5 font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase sm:justify-end">
                    <span>NEXT DOSSIER ({nextProject.indexNumber})</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
                  </div>
                  <div className="mt-1 font-display text-[1.15rem] font-semibold text-[#0D0D0D]">
                    {nextProject.title}
                  </div>
                </Link>
              ) : (
                <Link
                  href="/#contact"
                  className="ink-button group flex h-full flex-col justify-center p-4 text-left sm:items-end sm:text-right"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase">
                    <span>INQUIRE ABOUT THIS WORK</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </div>
                  <div className="mt-1 font-display text-[1.15rem] font-semibold">
                    Discuss Architecture &amp; Roles
                  </div>
                </Link>
              )}
            </div>
          </div>
        </nav>
      </main>

      <footer className="ink-embedded mx-auto max-w-[1360px] px-5 pb-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 border-t border-b border-[#0D0D0D] py-4 text-[12px] text-[#1B1B1A] sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono text-[11px] tracking-[0.06em] text-[#0D0D0D] uppercase">
            {PORTFOLIO_PROFILE.mastheadBrand} / {PORTFOLIO_PROFILE.mastheadPublication} · CASE DOSSIER {project.indexNumber}
          </div>
          <span className="text-[12px] text-[#363634]">
            {PORTFOLIO_PROFILE.projectsNotice}
          </span>
        </div>
      </footer>
    </div>
  );
}
