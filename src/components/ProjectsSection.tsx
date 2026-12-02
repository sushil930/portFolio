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
    <div className="mt-5 border-t border-[#0D0D0D]/25 pt-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={drawerId}
          className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[#0D0D0D] uppercase transition-opacity hover:opacity-70"
        >
          {isOpen ? (
            <MinusIcon className="h-3.5 w-3.5" />
          ) : (
            <PlusIcon className="h-3.5 w-3.5" />
          )}
          <span>
            {isOpen ? "Hide Architecture Notes" : "Read Architecture Notes"}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`/projects/${project.slug}`}
            className="editorial-link inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-[#0D0D0D] uppercase"
          >
            <span>Full Case Study</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>

          {project.architectureNotes.liveUrl && (
            <a
              href={project.architectureNotes.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-[#0D0D0D] uppercase"
            >
              <span>Live</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          )}

          <a
            href={project.architectureNotes.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-[#363634] uppercase"
          >
            <span>GitHub</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div
        id={drawerId}
        data-open={isOpen ? "true" : "false"}
        className="accordion-grid"
      >
        <div className="accordion-inner">
          <dl className="mt-4 grid grid-cols-1 gap-3 border border-[#0D0D0D] bg-[#0D0D0D]/[0.045] p-4 text-[13px]">
            <div>
              <dt className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#363634] uppercase">
                Problem Constraint
              </dt>
              <dd className="mt-1 leading-relaxed text-[#0D0D0D]">
                {project.architectureNotes.challenge}
              </dd>
            </div>
            <div className="border-t border-[#0D0D0D]/25 pt-3">
              <dt className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#363634] uppercase">
                System Decision
              </dt>
              <dd className="mt-1 leading-relaxed text-[#0D0D0D]">
                {project.architectureNotes.solution}
              </dd>
            </div>
            <div className="border-t border-[#0D0D0D]/25 pt-3">
              <dt className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#363634] uppercase">
                Engineering Tradeoff
              </dt>
              <dd className="mt-1 leading-relaxed text-[#0D0D0D]">
                {project.architectureNotes.tradeoff}
              </dd>
            </div>
          </dl>
        </div>
      </div>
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

  const totalCountLabel = PROJECT_CASES.length.toString().padStart(2, "0");

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1360px] px-5 pb-12 sm:px-8 lg:px-12 lg:pb-16"
    >
      <div className="border-t-2 border-[#0D0D0D] pt-4">
        <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="ink-embedded">
            <h2
              id="projects-heading"
              className="text-[1.125rem] font-semibold tracking-[0.04em] text-[#0D0D0D] uppercase"
            >
              04 — SELECTED PROJECTS
            </h2>
            <p className="mt-1 text-[13px] text-[#363634]">
              Shipped AI, computer vision, full-stack, and systems repositories from github.com/sushil930.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Filter featured projects by domain"
              className="flex flex-wrap items-center gap-1.5"
            >
              {HOME_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={active}
                    className={`border border-[#0D0D0D] px-3 py-1 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors ${
                      active
                        ? "isolate bg-[#0D0D0D] text-[#E6E6E6]"
                        : "ink-embedded bg-transparent text-[#0D0D0D] hover:bg-[#0D0D0D]/[0.075]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <Link
              href="/projects"
              className="paper-button inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.08em] uppercase"
            >
              <span>All Projects ({totalCountLabel})</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {leadProject && (
          <article className="ink-embedded border-t border-[#0D0D0D] py-8">
            <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className="lg:col-span-6">
                <h3 className="font-display text-[1.55rem] leading-[1.15] font-semibold tracking-[-0.015em] text-[#0D0D0D] sm:text-[1.8rem]">
                  <Link
                    href={`/projects/${leadProject.slug}`}
                    className="hover:underline hover:decoration-1 hover:underline-offset-4"
                  >
                    {leadProject.title}
                  </Link>
                </h3>
                <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0D0D0D]/25 pb-2.5">
                  <p className="text-[14px] font-medium text-[#1B1B1A]">
                    {leadProject.subtitle}
                  </p>
                  <span className="font-mono text-[11px] tracking-[0.07em] text-[#363634] uppercase tabular-nums">
                    {leadProject.indexNumber} · {leadProject.category} ·{" "}
                    {leadProject.year}
                  </span>
                </div>

                <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.6] text-[#1B1B1A]">
                  {leadProject.summary}
                </p>

                <ul
                  aria-label={`${leadProject.title} technologies`}
                  className="mt-4 flex flex-wrap gap-1.5"
                >
                  {leadProject.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-2 py-0.5 font-mono text-[11px] text-[#0D0D0D]"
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

              <div className="border border-[#0D0D0D] bg-transparent lg:col-span-6">
                <div className="border-b border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0D0D0D] uppercase">
                  EXECUTION PIPELINE — {leadProject.figureNumber}
                </div>
                <ol className="grid grid-cols-1 sm:grid-cols-2">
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
                        className={`border-[#0D0D0D]/25 p-4 ${borderClasses}`}
                      >
                        <div className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#363634] uppercase tabular-nums">
                          {stage.step} · {stage.stage}
                        </div>
                        <p className="mt-1.5 text-[13px] leading-[1.5] text-[#1B1B1A]">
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
            className={`ink-embedded grid grid-cols-1 border-y border-[#0D0D0D] ${
              secondaryProjects.length === 2
                ? "lg:grid-cols-2"
                : secondaryProjects.length >= 3
                  ? "lg:grid-cols-3"
                  : ""
            }`}
          >
            {secondaryProjects.map((project, idx) => (
              <article
                key={project.id}
                className={`flex flex-col p-6 ${
                  idx > 0
                    ? "border-t border-[#0D0D0D] lg:border-t-0 lg:border-l"
                    : ""
                }`}
              >
                <h3 className="font-display text-[1.35rem] leading-[1.18] font-semibold tracking-[-0.015em] text-[#0D0D0D]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:underline hover:decoration-1 hover:underline-offset-4"
                  >
                    {project.title}
                  </Link>
                </h3>
                <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0D0D0D]/25 pb-2">
                  <p className="text-[13.5px] font-medium text-[#1B1B1A]">
                    {project.subtitle}
                  </p>
                  <span className="font-mono text-[11px] tracking-[0.07em] text-[#363634] uppercase tabular-nums">
                    {project.indexNumber} · {project.category}
                  </span>
                </div>

                <p className="mt-3 text-[14.5px] leading-[1.6] text-[#1B1B1A]">
                  {project.summary}
                </p>

                <ul
                  aria-label={`${project.title} technologies`}
                  className="mt-4 flex flex-wrap gap-1.5"
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-2 py-0.5 font-mono text-[11px] text-[#0D0D0D]"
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

        <div className="mt-6 flex flex-col gap-3 border border-[#0D0D0D] bg-[#0D0D0D]/[0.045] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="ink-embedded">
            <div className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0D0D0D] uppercase tabular-nums">
              {totalCountLabel} REPOSITORIES INDEXED IN COMPLETE SPECIFICATION LEDGER
            </div>
            <p className="mt-0.5 text-[13px] text-[#363634]">
              Explore Vision Attendance, DocuGuard AI, AI Career Forge, Rust Habit Flow, House Price Intelligence, CPU Scheduler Pro, TOTP Vault, and PassKeyForge.
            </p>
          </div>
          <Link
            href="/projects"
            className="ink-button inline-flex shrink-0 items-center justify-center gap-2 px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase"
          >
            <span>Browse All Projects</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
