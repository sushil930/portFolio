import { useMemo, useState } from 'react';
import type { AsciiRenderMode } from '../data/portfolio';
import { ACTIVE_PROJECTS, getProjectFilters } from '../data/projects';
import { isPlainLeftClick } from '../utils/router';
import { ArrowRightIcon } from './Icons';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  mode: AsciiRenderMode;
  paused: boolean;
  onNavigate: (to: string) => void;
}

export function ProjectsSection({
  mode,
  paused,
  onNavigate,
}: ProjectsSectionProps) {
  const [filterTag, setFilterTag] = useState<string>('All');

  const homeProjects = ACTIVE_PROJECTS.slice(0, 6);
  const filters = useMemo(() => getProjectFilters(homeProjects), [homeProjects]);

  const visibleProjects =
    filterTag === 'All'
      ? homeProjects
      : homeProjects.filter((p) =>
          p.stack.some((s) =>
            s.toLowerCase().includes(filterTag.split(' ')[0].toLowerCase())
          )
        );

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-hairline bg-void py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-silver">
              01 · Selected work
            </p>
            <h2
              id="work-heading"
              className="mt-2 font-display text-3xl sm:text-[2.25rem] font-medium tracking-[-0.025em] text-ink"
            >
              Production architectures
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter projects by technology"
            className="flex flex-wrap gap-2"
          >
            {filters.map((tag) => {
              const active = filterTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilterTag(tag)}
                  className={`unslop-ease h-9 sm:h-10 rounded-[8px] px-3.5 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'border-ink bg-ink text-void'
                      : 'border-hairline bg-charcoal text-silver hover:border-hud hover:text-ink'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3×2 Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              mode={mode}
              paused={paused}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* More Projects Footer Option */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[14px] border border-hairline bg-charcoal p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-ink">
              View the full project archive
            </p>
            <p className="mt-1 text-xs text-silver">
              All {ACTIVE_PROJECTS.length} systems with architecture
              diagrams, commit history, and benchmarks.
            </p>
          </div>
          <a
            href="/projects"
            onClick={(e) => {
              if (isPlainLeftClick(e)) {
                e.preventDefault();
                onNavigate('/projects');
              }
            }}
            className="unslop-ease inline-flex h-11 shrink-0 items-center gap-2 rounded-[8px] border border-hairline bg-void px-5 text-sm font-medium text-ink hover:border-hud transition-colors"
          >
            <span>More projects</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
