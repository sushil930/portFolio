"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  PROJECT_CASES,
  type ProjectCase,
  type ProjectCategory,
} from "@/data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, MinusIcon, PlusIcon } from "./Icons";

const HOME_PROJECTS = PROJECT_CASES.filter((p) => p.featuredOnHome);
const HOME_CATEGORIES: ProjectCategory[] = [
  "ALL",
  "AI & VISION",
  "AI & FULL-STACK",
  "SYSTEMS",
];

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ALL: "All",
  "AI & VISION": "AI & Vision",
  "AI & FULL-STACK": "AI & Full-Stack",
  SYSTEMS: "Systems",
  SECURITY: "Security",
};

function ProjectArchitectureDrawer({
  project,
  isOpen,
  onToggle,
}: {
  project: ProjectCase;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const drawerId = `notes-${project.id}`;

  return (
    <div className="mt-6 border-t border-[#241418]/15 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={drawerId}
          aria-label={
            isOpen ? "Hide architecture notes" : "Show architecture notes"
          }
          className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs font-medium text-[#5E4A6C] transition-colors duration-150 ease-[var(--ease-editorial)] hover:text-[#241418]"
        >
          {isOpen ? <MinusIcon /> : <PlusIcon />}
          <span>{isOpen ? "Hide notes" : "Architecture notes"}</span>
        </button>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`/projects/${project.slug}`}
            className="editorial-link group inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-medium text-[#241418]"
          >
            <span>Case study</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
          </Link>

          {project.architectureNotes.liveUrl && (
            <a
              href={project.architectureNotes.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-flex items-center gap-1 font-mono text-xs font-medium text-[#5E4A6C]"
            >
              <span>Live</span>
              <ArrowUpRightIcon />
            </a>
          )}

          <a
            href={project.architectureNotes.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex items-center gap-1 font-mono text-xs font-normal text-[#4E3335]"
          >
            <span>GitHub</span>
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>

      {isOpen && (
        <dl
          id={drawerId}
          className="drawer-enter mt-4 grid grid-cols-1 gap-3 rounded-[8px] border border-[#241418]/15 bg-[#F3E4C6] p-4 text-[14px]"
        >
          <div>
            <dt className="font-mono text-xs font-medium text-[#5E4A6C]">
              Problem constraint
            </dt>
            <dd className="mt-1 leading-relaxed text-[#241418]">
              {project.architectureNotes.challenge}
            </dd>
          </div>
          <div className="border-t border-[#241418]/15 pt-3">
            <dt className="font-mono text-xs font-medium text-[#5E4A6C]">
              System decision
            </dt>
            <dd className="mt-1 leading-relaxed text-[#241418]">
              {project.architectureNotes.solution}
            </dd>
          </div>
          <div className="border-t border-[#241418]/15 pt-3">
            <dt className="font-mono text-xs font-medium text-[#5E4A6C]">
              Engineering tradeoff
            </dt>
            <dd className="mt-1 leading-relaxed text-[#241418]">
              {project.architectureNotes.tradeoff}
            </dd>
          </div>
        </dl>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("ALL");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeCategory === "ALL"
      ? HOME_PROJECTS
      : HOME_PROJECTS.filter((p) => p.category === activeCategory);

  const leadProject = visibleProjects[0] ?? null;
  const secondaryProjects = visibleProjects.slice(1);

  const toggleProject = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalCountLabel = PROJECT_CASES.length.toString();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1360px] px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2
            id="projects-heading"
            className="font-display text-[1.75rem] font-semibold tracking-[-0.01em] text-[#241418] sm:text-[2.25rem]"
          >
            Selected Projects
          </h2>
          <p className="mt-2 max-w-[58ch] text-[15px] text-[#4E3335]">
            Shipped AI, computer vision, full-stack, and systems repositories from github.com/sushil930
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Filter featured projects by domain"
            className="flex flex-wrap items-center gap-2"
          >
            {HOME_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`inline-flex h-9 items-center rounded-[8px] border-2 border-[#241418] px-3 text-[13px] font-medium transition-colors duration-150 ease-[var(--ease-editorial)] ${
                    active
                      ? "bg-[#FAA85F] text-[#241418]"
                      : "bg-[#FBF2DE] text-[#241418] hover:bg-[#F3E4C6]"
                  }`}
                >
                  {CATEGORY_LABELS[category]}
                </button>
              );
            })}
          </div>

          <Link
            href="/projects"
            className="plum-button group inline-flex h-9 items-center gap-2 px-4 text-[13px] font-medium tabular-nums"
          >
            <span>All projects ({totalCountLabel})</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {leadProject && (
        <article className="cartoon-panel mb-6 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-start">
            <div className="p-6 lg:col-span-6 lg:p-8">
              <h3 className="font-display text-[1.5rem] leading-[1.18] font-semibold tracking-[-0.01em] text-[#241418] sm:text-[1.75rem]">
                <Link
                  href={`/projects/${leadProject.slug}`}
                  className="hover:underline hover:decoration-2 hover:underline-offset-4"
                >
                  {leadProject.title}
                </Link>
              </h3>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-b border-[#241418]/15 pb-3">
                <p className="text-[14px] font-medium text-[#4E3335]">
                  {leadProject.subtitle}
                </p>
                <span className="rounded-[6px] border border-[#241418]/20 bg-[#CD7F64]/20 px-2 py-1 font-mono text-xs font-medium text-[#241418] tabular-nums">
                  {CATEGORY_LABELS[leadProject.category]} · {leadProject.year}
                </span>
              </div>

              <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.6] text-[#241418]">
                {leadProject.summary}
              </p>

              <ul
                aria-label={`${leadProject.title} technologies`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {leadProject.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[6px] border border-[#241418]/20 bg-[#F3E4C6] px-2 py-1 font-mono text-xs text-[#241418]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <ProjectArchitectureDrawer
                project={leadProject}
                isOpen={Boolean(openIds[leadProject.id])}
                onToggle={() => toggleProject(leadProject.id)}
              />
            </div>

            <div className="flex flex-col border-t-2 border-[#241418] bg-[#F3E4C6] lg:col-span-6 lg:border-t-0 lg:border-l-2">
              <div className="border-b-2 border-[#241418] bg-[#5E4A6C] px-6 py-3 font-mono text-xs font-medium text-[#FBF2DE] tabular-nums">
                Execution pipeline · {leadProject.figureNumber.replace("SPECIMEN 0", "Fig. ")}
              </div>
              <ol className="grid flex-1 grid-cols-1 sm:grid-cols-2">
                {leadProject.architecturePipeline.map((stage, idx) => {
                  const borderClasses =
                    idx === 0
                      ? ""
                      : idx === 1
                        ? "border-t sm:border-t-0 sm:border-l"
                        : idx === 2
                          ? "border-t"
                          : "border-t sm:border-l";

                  return (
                    <li
                      key={stage.step}
                      className={`border-[#241418]/15 p-5 ${borderClasses}`}
                    >
                      <div className="font-mono text-xs font-medium text-[#5E4A6C] tabular-nums">
                        {stage.step.replace(/^0/, "")} · {stage.stage}
                      </div>
                      <p className="mt-2 text-[14px] leading-[1.55] text-[#241418]">
                        {stage.detail}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </article>
      )}

      {secondaryProjects.length > 0 && (
        <div
          className={`grid grid-cols-1 items-start gap-6 ${
            secondaryProjects.length === 2
              ? "lg:grid-cols-2"
              : secondaryProjects.length >= 3
                ? "lg:grid-cols-3"
                : ""
          }`}
        >
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="cartoon-panel flex flex-col p-6"
            >
              <h3 className="font-display text-[1.35rem] leading-[1.2] font-semibold tracking-[-0.01em] text-[#241418]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:underline hover:decoration-2 hover:underline-offset-4"
                >
                  {project.title}
                </Link>
              </h3>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-b border-[#241418]/15 pb-3">
                <p className="text-[14px] font-medium text-[#4E3335]">
                  {project.subtitle}
                </p>
                <span className="rounded-[6px] border border-[#241418]/20 bg-[#CD7F64]/20 px-2 py-1 font-mono text-xs font-medium text-[#241418]">
                  {CATEGORY_LABELS[project.category]}
                </span>
              </div>

              <p className="mt-3 text-[15px] leading-[1.6] text-[#241418]">
                {project.summary}
              </p>

              <ul
                aria-label={`${project.title} technologies`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[6px] border border-[#241418]/20 bg-[#F3E4C6] px-2 py-1 font-mono text-xs text-[#241418]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <ProjectArchitectureDrawer
                project={project}
                isOpen={Boolean(openIds[project.id])}
                onToggle={() => toggleProject(project.id)}
              />
            </article>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 rounded-[12px] border-2 border-[#241418] bg-[#5E4A6C] p-6 text-[#FBF2DE] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-display text-[1.25rem] font-semibold text-[#FBF2DE] tabular-nums">
            All {totalCountLabel} repositories in the archive
          </div>
          <p className="mt-1 text-[14px] text-[#FBF2DE]/90">
            Includes House Price Intelligence System, CPU Scheduler Pro, TOTP Vault, and PassKeyForge with filters and case studies
          </p>
        </div>

        <Link
          href="/projects"
          className="gold-button group inline-flex h-10 shrink-0 items-center justify-center gap-2 px-5 text-[13px] font-semibold"
        >
          <span>Browse all projects</span>
          <ArrowRightIcon className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
