import { useEffect, useRef } from 'react';
import type { AsciiRenderMode, ProjectCaseStudy } from '../data/portfolio';
import { formatCommitDate } from '../data/projects';
import { isPlainLeftClick } from '../utils/router';
import { AsciiCanvas } from './AsciiCanvas';
import { ArrowUpRightIcon, GitCommitIcon, StarIcon } from './Icons';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  mode: AsciiRenderMode;
  paused: boolean;
  onNavigate: (to: string) => void;
}

export function ProjectCard({
  project,
  mode,
  paused,
  onNavigate,
}: ProjectCardProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    rectRef.current = el.getBoundingClientRect();
    const ro = new ResizeObserver(() => {
      if (stageRef.current) {
        rectRef.current = stageRef.current.getBoundingClientRect();
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (paused || e.pointerType === 'touch') return;
    const el = stageRef.current;
    const rect = rectRef.current ?? el?.getBoundingClientRect();
    if (!el || !rect || !rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mouse-x', `${x.toFixed(1)}%`);
    el.style.setProperty('--mouse-y', `${y.toFixed(1)}%`);
  };

  const detailHref = `/projects/${encodeURIComponent(project.id)}`;

  return (
    <article className="group unslop-ease flex flex-col overflow-hidden rounded-[14px] border border-hairline bg-charcoal transition-colors hover:border-hud">
      {/* Interactive ASCII Stage + Hover Topology Preview */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        className="cv-xray-container relative h-44 sm:h-60 w-full border-b border-hairline bg-void overflow-hidden"
      >
        <AsciiCanvas
          scene={project.scene}
          mode={mode}
          paused={paused}
          cellSize={8}
          ariaLabel={`ASCII architecture study for ${project.title}`}
        />

        {/* Pointer spotlight layer revealing system topology diagram */}
        <div
          aria-hidden="true"
          className="cv-xray-layer absolute inset-0 flex items-center justify-center bg-elevated/95 p-4"
        >
          <pre className="font-mono text-xs leading-snug text-ink whitespace-pre overflow-hidden select-none">
            {project.asciiDiagram}
          </pre>
        </div>
      </div>

      {/* Project Content Body */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-4 sm:gap-6 sm:p-6">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2 text-xs text-silver">
            <span>{project.role}</span>
            <span className="inline-flex items-center gap-2.5 font-mono tabular-nums">
              {typeof project.stars === 'number' && (
                <span className="inline-flex items-center gap-1 text-silver">
                  <StarIcon className="h-3.5 w-3.5" />
                  <span>{project.stars}</span>
                </span>
              )}
              <span>{project.year}</span>
            </span>
          </div>
          <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-ink sm:text-[1.375rem]">
            <a
              href={detailHref}
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  onNavigate(detailHref);
                }
              }}
              className="hover:text-accent transition-colors"
            >
              {project.title}
            </a>
          </h3>
          <p className="mt-1 text-sm text-silver">{project.subtitle}</p>
          {project.summary && project.summary !== project.subtitle && (
            <p className="mt-3.5 text-sm sm:text-[15px] text-silver leading-relaxed">
              {project.summary}
            </p>
          )}
        </div>

        {/* Latest Commit, Stack & Actions */}
        <div className="space-y-4">
          {project.latestCommit && (
            <a
              href={project.latestCommit.url}
              target="_blank"
              rel="noreferrer"
              title={`${project.latestCommit.shortSha}: ${project.latestCommit.message}`}
              className="unslop-ease flex items-center justify-between gap-3 rounded-[8px] border border-hairline bg-void px-3 py-2 text-xs text-silver hover:border-hud hover:text-ink transition-colors"
            >
              <span className="flex min-w-0 items-center gap-2">
                <GitCommitIcon className="h-3.5 w-3.5 shrink-0 text-telemetry" />
                <span className="font-mono shrink-0 text-ink">
                  {project.latestCommit.shortSha}
                </span>
                <span className="truncate">{project.latestCommit.message}</span>
              </span>
              <span className="shrink-0 font-mono tabular-nums text-ash">
                {formatCommitDate(project.latestCommit.date)}
              </span>
            </a>
          )}

          <ul
            aria-label={`Technologies used in ${project.title}`}
            className="flex flex-wrap gap-1.5"
          >
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-[6px] border border-hairline bg-void px-2.5 py-1 font-mono text-xs text-silver"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={detailHref}
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  onNavigate(detailHref);
                }
              }}
              className="unslop-ease inline-flex h-11 flex-1 items-center justify-between gap-2 rounded-[8px] bg-ink px-4 text-sm font-medium text-void hover:opacity-90 transition-opacity"
            >
              <span>Read case study</span>
              <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
            </a>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="unslop-ease inline-flex h-11 items-center gap-1.5 rounded-[8px] border border-hairline bg-void px-4 text-sm font-medium text-ink hover:border-hud transition-colors"
            >
              <span>Source</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
