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
import { PORTFOLIO_PROFILE, PROJECT_CASES, type ProjectCategory } from "@/data/portfolio";

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ALL: "All",
  "AI & VISION": "AI & Vision",
  "AI & FULL-STACK": "AI & Full-Stack",
  SYSTEMS: "Systems",
  SECURITY: "Security",
};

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
      title: "Project Not Found — Sushil Patel",
    };
  }
  return {
    title: `${project.title} — Sushil Patel`,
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
    <div className="min-h-screen bg-[#FBF2DE] text-[#241418]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[8px] focus:border-2 focus:border-[#241418] focus:bg-[#FAA85F] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#241418]"
      >
        Skip to case study dossier
      </a>

      <GazetteHeader />

      <main
        id="main-content"
        className="mx-auto max-w-[1360px] px-6 pb-16 sm:px-8 lg:px-12"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#241418]/15 py-4">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-mono text-xs font-medium text-[#5E4A6C] transition-colors duration-150 ease-[var(--ease-editorial)] hover:text-[#241418]"
          >
            <ArrowLeftIcon className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:-translate-x-0.5" />
            <span>All projects archive</span>
          </Link>

          <div className="rounded-[6px] border border-[#241418]/20 bg-[#CD7F64]/20 px-3 py-1 font-mono text-xs font-medium text-[#241418] tabular-nums">
            Dossier {project.indexNumber.replace(/^0/, "")} · {CATEGORY_LABELS[project.category]} · {project.year}
          </div>
        </div>

        <article className="pt-8">
          <header className="border-b border-[#241418]/20 pb-8">
            <h1 className="font-display text-[2.2rem] leading-[1.08] font-semibold tracking-[-0.02em] text-[#241418] text-balance sm:text-[2.9rem] lg:text-[3.35rem]">
              {project.title}
            </h1>
            <p className="mt-3 text-[1.125rem] font-medium text-[#5E4A6C] sm:text-[1.25rem]">
              {project.subtitle}
            </p>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.65] text-[#241418]">
              {project.summary}
            </p>

            <dl className="cartoon-panel mt-8 grid grid-cols-1 overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
              <div className="p-4">
                <dt className="font-mono text-xs font-medium text-[#5E4A6C]">
                  Type
                </dt>
                <dd className="mt-1 text-[14px] font-medium text-[#241418]">
                  {project.type}
                </dd>
              </div>
              <div className="border-t border-[#241418]/15 p-4 sm:border-t-0 sm:border-l">
                <dt className="font-mono text-xs font-medium text-[#5E4A6C]">
                  Domain
                </dt>
                <dd className="mt-1 font-mono text-[13px] font-medium text-[#241418]">
                  {CATEGORY_LABELS[project.category]}
                </dd>
              </div>
              <div className="border-t border-[#241418]/15 p-4 lg:border-t-0 lg:border-l">
                <dt className="font-mono text-xs font-medium text-[#5E4A6C]">
                  Year
                </dt>
                <dd className="mt-1 font-mono text-[13px] font-medium text-[#241418] tabular-nums">
                  {project.year}
                </dd>
              </div>
              <div className="border-t border-[#241418]/15 p-4 sm:border-l lg:border-t-0">
                <dt className="font-mono text-xs font-medium text-[#5E4A6C]">
                  Links
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={project.architectureNotes.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link inline-flex items-center gap-1 font-mono text-xs font-medium text-[#241418]"
                  >
                    <span>GitHub repo</span>
                    <ArrowUpRightIcon />
                  </a>
                  {project.architectureNotes.liveUrl && (
                    <a
                      href={project.architectureNotes.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex items-center gap-1 font-mono text-xs font-medium text-[#5E4A6C]"
                    >
                      <span>Live demo</span>
                      <ArrowUpRightIcon />
                    </a>
                  )}
                </dd>
              </div>
            </dl>
          </header>

          <section aria-labelledby="pipeline-heading" className="mt-12">
            <h2
              id="pipeline-heading"
              className="font-display text-[1.4rem] font-semibold tracking-[-0.01em] text-[#241418]"
            >
              System Execution Pipeline
            </h2>
            <div className="cartoon-panel mt-4 grid grid-cols-1 overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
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
                    className={`flex flex-col border-[#241418]/15 p-5 ${borderClasses}`}
                  >
                    <h3 className="border-b border-[#241418]/15 pb-2 font-display text-[1.15rem] font-semibold text-[#241418]">
                      <span className="font-mono text-xs font-medium text-[#5E4A6C] tabular-nums">
                        {stage.step.replace(/^0/, "")} ·{" "}
                      </span>
                      {stage.stage}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#241418]">
                      {stage.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="analysis-heading" className="mt-12">
            <h2
              id="analysis-heading"
              className="font-display text-[1.4rem] font-semibold tracking-[-0.01em] text-[#241418]"
            >
              Engineering Constraints &amp; Tradeoffs
            </h2>
            <dl className="cartoon-panel-wash mt-4 grid grid-cols-1 overflow-hidden lg:grid-cols-3">
              <div className="p-6">
                <dt className="font-mono text-xs font-medium text-[#5E4A6C]">
                  Problem constraint
                </dt>
                <dd className="mt-2 text-[15px] leading-[1.6] text-[#241418]">
                  {project.architectureNotes.challenge}
                </dd>
              </div>
              <div className="border-t border-[#241418]/15 p-6 lg:border-t-0 lg:border-l">
                <dt className="font-mono text-xs font-medium text-[#5E4A6C]">
                  System decision
                </dt>
                <dd className="mt-2 text-[15px] leading-[1.6] text-[#241418]">
                  {project.architectureNotes.solution}
                </dd>
              </div>
              <div className="border-t border-[#241418]/15 p-6 lg:border-t-0 lg:border-l">
                <dt className="font-mono text-xs font-medium text-[#5E4A6C]">
                  Engineering tradeoff
                </dt>
                <dd className="mt-2 text-[15px] leading-[1.6] text-[#241418]">
                  {project.architectureNotes.tradeoff}
                </dd>
              </div>
            </dl>
          </section>

          <section
            aria-labelledby="deliverables-heading"
            className="mt-12 grid grid-cols-1 gap-8 border-t border-[#241418]/15 pt-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <h2
                id="deliverables-heading"
                className="font-display text-[1.4rem] font-semibold tracking-[-0.01em] text-[#241418]"
              >
                Stack &amp; Deliverables
              </h2>
              <ul
                aria-label={`${project.title} full stack`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[6px] border border-[#241418]/20 bg-[#CD7F64]/20 px-3 py-1 font-mono text-xs text-[#241418]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <ul className="cartoon-panel divide-y divide-[#241418]/15 overflow-hidden">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 px-6 py-4">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#5E4A6C]" />
                    <span className="text-[15px] leading-relaxed text-[#241418]">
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
          className="mt-12 border-t border-[#241418]/20 pt-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="cartoon-panel group block p-6 transition-colors duration-150 ease-[var(--ease-editorial)] hover:bg-[#F3E4C6]"
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#5E4A6C]">
                    <ArrowLeftIcon className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:-translate-x-0.5" />
                    <span>Previous dossier ({prevProject.indexNumber.replace(/^0/, "")})</span>
                  </div>
                  <div className="mt-1 font-display text-[1.15rem] font-semibold text-[#241418]">
                    {prevProject.title}
                  </div>
                </Link>
              ) : (
                <Link
                  href="/projects"
                  className="cartoon-panel group block p-6 transition-colors duration-150 ease-[var(--ease-editorial)] hover:bg-[#F3E4C6]"
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#5E4A6C]">
                    <ArrowLeftIcon className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:-translate-x-0.5" />
                    <span>Archive index</span>
                  </div>
                  <div className="mt-1 font-display text-[1.15rem] font-semibold text-[#241418]">
                    Back to all repositories
                  </div>
                </Link>
              )}
            </div>

            <div>
              {nextProject ? (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="cartoon-panel group block p-6 text-left transition-colors duration-150 ease-[var(--ease-editorial)] hover:bg-[#F3E4C6] sm:text-right"
                >
                  <div className="flex items-center justify-start gap-2 font-mono text-xs font-medium text-[#5E4A6C] sm:justify-end">
                    <span>Next dossier ({nextProject.indexNumber.replace(/^0/, "")})</span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
                  </div>
                  <div className="mt-1 font-display text-[1.15rem] font-semibold text-[#241418]">
                    {nextProject.title}
                  </div>
                </Link>
              ) : (
                <Link
                  href="/#contact"
                  className="gold-button group flex h-full flex-col justify-center p-6 text-left sm:items-end sm:text-right"
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-medium">
                    <span>Get in touch</span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
                  </div>
                  <div className="mt-1 font-display text-[1.15rem] font-semibold">
                    Discuss architecture &amp; roles
                  </div>
                </Link>
              )}
            </div>
          </div>
        </nav>
      </main>

      <footer className="border-t-2 border-[#241418] bg-[#241418] text-[#FBF2DE]">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-6 py-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <div className="font-mono text-xs text-[#FAA85F]">
            {PORTFOLIO_PROFILE.brandName} · Dossier {project.indexNumber.replace(/^0/, "")}
          </div>
          <span className="text-xs text-[#FBF2DE]/85">
            {PORTFOLIO_PROFILE.editableProfileNotice}
          </span>
        </div>
      </footer>
    </div>
  );
}
