import { useMemo, useRef, useState } from 'react';
import {
  PORTFOLIO_CONFIG,
  type AsciiRenderMode,
  type ProjectCaseStudy,
} from '../data/portfolio';
import {
  ACTIVE_PROJECTS,
  GITHUB_SYNC_INFO,
  formatCommitDate,
  getProjectFilters,
} from '../data/projects';
import { isPlainLeftClick } from '../utils/router';
import { AsciiCanvas } from '../components/AsciiCanvas';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  GitCommitIcon,
  LayoutGridIcon,
  ListIcon,
  SearchIcon,
  StarIcon,
} from '../components/Icons';
import { ProjectCard } from '../components/ProjectCard';

interface ProjectsPageProps {
  mode: AsciiRenderMode;
  paused: boolean;
  onNavigate: (to: string) => void;
}

type SortOption = 'recent' | 'stars' | 'title';
type ViewMode = 'list' | 'grid';

function getLatestTimestamp(project: ProjectCaseStudy): number {
  const iso = project.latestCommit?.date;
  if (iso) {
    const ms = Date.parse(iso);
    if (!Number.isNaN(ms)) return ms;
  }
  const parsedYear = Number.parseInt(project.year, 10);
  return Number.isFinite(parsedYear) ? Date.UTC(parsedYear, 0, 1) : 0;
}

export function ProjectsPage({
  mode,
  paused,
  onNavigate,
}: ProjectsPageProps) {
  const [filterTag, setFilterTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('recent');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const handleSpotlightMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (paused || e.pointerType === 'touch') return;
    const el = spotlightRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mouse-x', `${x.toFixed(1)}%`);
    el.style.setProperty('--mouse-y', `${y.toFixed(1)}%`);
  };

  const filters = useMemo(() => getProjectFilters(ACTIVE_PROJECTS), []);

  const totalStars = useMemo(
    () =>
      ACTIVE_PROJECTS.reduce(
        (sum, p) => sum + (typeof p.stars === 'number' ? p.stars : 0),
        0
      ),
    []
  );

  const uniqueStackCount = useMemo(() => {
    const set = new Set<string>();
    for (const p of ACTIVE_PROJECTS) {
      for (const s of p.stack) set.add(s.toLowerCase());
    }
    return set.size;
  }, []);

  const latestSyncLabel = useMemo(() => {
    const newest = [...ACTIVE_PROJECTS].sort(
      (a, b) => getLatestTimestamp(b) - getLatestTimestamp(a)
    )[0];
    return newest?.latestCommit?.date
      ? formatCommitDate(newest.latestCommit.date)
      : '—';
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = ACTIVE_PROJECTS.filter((project) => {
      const matchesTag =
        filterTag === 'All' ||
        project.stack.some((s) =>
          s.toLowerCase().includes(filterTag.split(' ')[0].toLowerCase())
        );

      if (!matchesTag) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.subtitle,
        project.summary,
        project.fileName,
        project.statusTag,
        project.stack.join(' '),
        project.latestCommit?.message ?? '',
        project.latestCommit?.shortSha ?? '',
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });

    const sorted = [...matched];
    if (sortBy === 'stars') {
      sorted.sort((a, b) => {
        const diff = (b.stars ?? -1) - (a.stars ?? -1);
        return diff !== 0 ? diff : getLatestTimestamp(b) - getLatestTimestamp(a);
      });
    } else if (sortBy === 'title') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      sorted.sort((a, b) => getLatestTimestamp(b) - getLatestTimestamp(a));
    }

    return sorted;
  }, [filterTag, searchQuery, sortBy]);

  const hasActiveFilter = filterTag !== 'All' || searchQuery.trim().length > 0;
  const showSpotlight =
    viewMode === 'list' &&
    !hasActiveFilter &&
    sortBy === 'recent' &&
    filteredProjects.length > 0;

  const spotlightProject = showSpotlight ? filteredProjects[0] : null;
  const directoryProjects = showSpotlight
    ? filteredProjects.slice(1)
    : filteredProjects;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (isPlainLeftClick(e)) {
      e.preventDefault();
      onNavigate(to);
    }
  };

  const resetFilters = () => {
    setFilterTag('All');
    setSearchQuery('');
    setSortBy('recent');
  };

  return (
    <div className="min-h-[calc(100dvh-var(--header-height))] bg-void py-10 sm:py-14">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        {/* Top Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="unslop-ease inline-flex h-9 items-center gap-2 rounded-[8px] px-2 -ml-2 text-sm text-silver hover:text-ink transition-colors"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Back to home</span>
          </a>

          {GITHUB_SYNC_INFO.isSynced && GITHUB_SYNC_INFO.username && (
            <a
              href={`https://github.com/${encodeURIComponent(GITHUB_SYNC_INFO.username)}`}
              target="_blank"
              rel="noreferrer"
              className="unslop-ease inline-flex h-8 items-center gap-2 rounded-full border border-hairline bg-charcoal px-3 text-xs text-silver hover:border-hud hover:text-ink transition-colors"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-telemetry"
              />
              <span>github.com/{GITHUB_SYNC_INFO.username}</span>
              {GITHUB_SYNC_INFO.syncedAt && (
                <span className="font-mono tabular-nums text-ash">
                  · {formatCommitDate(GITHUB_SYNC_INFO.syncedAt)}
                </span>
              )}
            </a>
          )}
        </div>

        {/* Asymmetric Editorial Masthead + Compact Summary Rail */}
        <header className="mt-8 grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium text-silver">Project archive</p>
            <h1 className="mt-2 font-display text-3xl sm:text-[2.75rem] lg:text-[3.25rem] font-medium tracking-[-0.03em] text-ink leading-[1.06]">
              Systems, experiments &amp; case studies
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] sm:text-base text-silver leading-relaxed">
              Full index of open-source repositories, inference kernels, and
              full-stack builds—synced with latest commit activity and detailed
              architecture notes.
            </p>
          </div>

          <dl className="lg:col-span-4 grid grid-cols-3 gap-px overflow-hidden rounded-[12px] border border-hairline bg-hairline">
            <div className="bg-charcoal px-3 py-3 sm:px-4 sm:py-3.5">
              <dt className="text-xs text-silver">Projects</dt>
              <dd className="mt-1 font-mono text-base sm:text-lg font-medium tabular-nums text-ink">
                {ACTIVE_PROJECTS.length}
              </dd>
            </div>
            <div className="bg-charcoal px-3 py-3 sm:px-4 sm:py-3.5">
              <dt className="text-xs text-silver">
                {totalStars > 0 ? 'GH stars' : 'Stack tags'}
              </dt>
              <dd className="mt-1 font-mono text-base sm:text-lg font-medium tabular-nums text-ink">
                {totalStars > 0 ? totalStars : uniqueStackCount}
              </dd>
            </div>
            <div className="bg-charcoal px-3 py-3 sm:px-4 sm:py-3.5">
              <dt className="text-xs text-silver">Latest push</dt>
              <dd className="mt-1 font-mono text-sm sm:text-base font-medium tabular-nums text-ink truncate">
                {latestSyncLabel}
              </dd>
            </div>
          </dl>
        </header>

        {/* Lead Spotlight Card (shown on unfiltered List view) */}
        {spotlightProject && (
          <section
            aria-label="Latest updated project"
            className="mb-10 overflow-hidden rounded-[16px] border border-hairline bg-charcoal"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div
                ref={spotlightRef}
                onPointerMove={handleSpotlightMove}
                className="cv-xray-container relative h-64 sm:h-72 lg:h-auto lg:min-h-[21rem] lg:col-span-5 border-b lg:border-b-0 lg:border-r border-hairline bg-void overflow-hidden"
              >
                <AsciiCanvas
                  scene={spotlightProject.scene}
                  mode={mode}
                  paused={paused}
                  cellSize={8}
                  ariaLabel={`Interactive ASCII visual for ${spotlightProject.title}`}
                />
                <div
                  aria-hidden="true"
                  className="cv-xray-layer absolute inset-0 flex items-center justify-center bg-elevated/95 p-5"
                >
                  <pre className="font-mono text-xs leading-snug text-ink whitespace-pre overflow-hidden select-none">
                    {spotlightProject.asciiDiagram}
                  </pre>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-silver">
                      <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline bg-void px-2.5 py-0.5 font-medium text-ink">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-telemetry"
                        />
                        Latest activity
                      </span>
                      <span className="font-mono text-ash">
                        {spotlightProject.subtitle}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-silver">
                      {typeof spotlightProject.stars === 'number' && (
                        <span className="inline-flex items-center gap-1 text-ink">
                          <StarIcon className="h-3.5 w-3.5" />
                          <span>{spotlightProject.stars}</span>
                        </span>
                      )}
                      <span>{spotlightProject.year}</span>
                    </div>
                  </div>

                  <h2 className="mt-4 font-display text-2xl sm:text-[2rem] font-medium tracking-[-0.025em] text-ink leading-[1.12]">
                    <a
                      href={`/projects/${encodeURIComponent(spotlightProject.id)}`}
                      onClick={(e) =>
                        handleLink(
                          e,
                          `/projects/${encodeURIComponent(spotlightProject.id)}`
                        )
                      }
                      className="hover:text-accent transition-colors"
                    >
                      {spotlightProject.title}
                    </a>
                  </h2>

                  {spotlightProject.summary &&
                    spotlightProject.summary !== spotlightProject.subtitle && (
                      <p className="mt-3 max-w-2xl text-[15px] text-silver leading-relaxed">
                        {spotlightProject.summary}
                      </p>
                    )}

                  <ul
                    aria-label={`Technologies in ${spotlightProject.title}`}
                    className="mt-5 flex flex-wrap gap-1.5"
                  >
                    {spotlightProject.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-[6px] border border-hairline bg-void px-2.5 py-1 font-mono text-xs text-silver"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  {spotlightProject.latestCommit && (
                    <a
                      href={spotlightProject.latestCommit.url}
                      target="_blank"
                      rel="noreferrer"
                      className="unslop-ease flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-hairline bg-void px-4 py-2.5 text-xs text-silver hover:border-hud hover:text-ink transition-colors"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <GitCommitIcon className="h-4 w-4 shrink-0 text-telemetry" />
                        <span className="font-mono shrink-0 text-ink">
                          {spotlightProject.latestCommit.shortSha}
                        </span>
                        <span className="truncate text-ink">
                          {spotlightProject.latestCommit.message}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono tabular-nums text-ash">
                        {formatCommitDate(spotlightProject.latestCommit.date)}
                      </span>
                    </a>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`/projects/${encodeURIComponent(spotlightProject.id)}`}
                      onClick={(e) =>
                        handleLink(
                          e,
                          `/projects/${encodeURIComponent(spotlightProject.id)}`
                        )
                      }
                      className="unslop-ease inline-flex h-11 items-center gap-2 rounded-[8px] bg-ink px-5 text-sm font-medium text-void hover:opacity-90 transition-opacity"
                    >
                      <span>Read case study</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </a>

                    {spotlightProject.liveUrl && (
                      <a
                        href={spotlightProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="unslop-ease inline-flex h-11 items-center gap-1.5 rounded-[8px] border border-hairline bg-void px-4 text-sm font-medium text-ink hover:border-hud transition-colors"
                      >
                        <span>Live demo</span>
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    )}

                    <a
                      href={spotlightProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="unslop-ease inline-flex h-11 items-center gap-1.5 rounded-[8px] border border-hairline bg-void px-4 text-sm font-medium text-silver hover:border-hud hover:text-ink transition-colors"
                    >
                      <span>Source</span>
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Filter, Search, Sort & View Toolbar */}
        <section
          aria-label="Filter and sort projects"
          className="flex flex-col gap-4 border-y border-hairline py-4"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-sm">
              <label htmlFor="archive-search" className="sr-only">
                Search projects
              </label>
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ash" />
              <input
                id="archive-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, stack, or commit..."
                className="h-11 w-full rounded-[8px] border border-hairline bg-charcoal pl-9 pr-11 text-base sm:h-10 sm:pr-9 sm:text-sm text-ink placeholder:text-ash focus:border-accent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="inline-flex h-9 w-9 sm:h-7 sm:w-7 items-center justify-center rounded-[6px] text-ash hover:text-ink absolute right-1 sm:right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Sort Select + View Segmented Control */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="archive-sort"
                  className="text-xs text-silver whitespace-nowrap"
                >
                  Sort by
                </label>
                <select
                  id="archive-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-11 rounded-[8px] border border-hairline bg-charcoal px-3 text-base sm:h-10 sm:text-sm text-ink focus:border-accent cursor-pointer"
                >
                  <option value="recent">Recent commit</option>
                  <option value="stars">Most starred</option>
                  <option value="title">Title (A–Z)</option>
                </select>
              </div>

              <div
                role="group"
                aria-label="Project layout view"
                className="inline-flex rounded-[8px] border border-hairline bg-charcoal p-0.5"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                  title="Index list view"
                  className={`unslop-ease inline-flex h-10 sm:h-9 items-center gap-1.5 rounded-[6px] px-3 text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-void text-ink border border-hairline'
                      : 'text-silver hover:text-ink border border-transparent'
                  }`}
                >
                  <ListIcon className="h-4 w-4" />
                  <span>Index</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                  title="Grid card view"
                  className={`unslop-ease inline-flex h-10 sm:h-9 items-center gap-1.5 rounded-[6px] px-3 text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-void text-ink border border-hairline'
                      : 'text-silver hover:text-ink border border-transparent'
                  }`}
                >
                  <LayoutGridIcon className="h-4 w-4" />
                  <span>Grid</span>
                </button>
              </div>
            </div>
          </div>

          {/* Technology Filter Pills + Result Count */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filter projects by technology"
              className="flex flex-wrap gap-2 sm:gap-1.5"
            >
              {filters.map((tag) => {
                const active = filterTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilterTag(tag)}
                    className={`unslop-ease h-9 sm:h-8 rounded-[6px] px-3 text-xs font-medium border transition-colors cursor-pointer ${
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

            <div className="flex items-center gap-3 text-xs text-silver">
              <span className="font-mono tabular-nums">
                {filteredProjects.length}{' '}
                {filteredProjects.length === 1 ? 'project' : 'projects'}
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-ink underline underline-offset-4 hover:text-accent transition-colors cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Results Region */}
        {filteredProjects.length === 0 ? (
          <div className="mt-8 rounded-[14px] border border-dashed border-hairline bg-charcoal px-6 py-16 text-center">
            <p className="text-base font-medium text-ink">
              No projects match those filters
            </p>
            <p className="mt-1.5 text-sm text-silver">
              Try a different search term or clear your active technology filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="unslop-ease mt-5 inline-flex h-10 items-center rounded-[8px] bg-ink px-4 text-sm font-medium text-void hover:opacity-90 transition-opacity cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {directoryProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                mode={mode}
                paused={paused}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 divide-y divide-hairline overflow-hidden rounded-[14px] border border-hairline bg-charcoal">
            {/* Desktop Column Header */}
            <div
              aria-hidden="true"
              className="hidden lg:grid lg:grid-cols-12 lg:gap-4 border-b border-hairline bg-void/50 px-5 py-2.5 text-xs font-medium text-ash"
            >
              <div className="lg:col-span-5">Project</div>
              <div className="lg:col-span-3">Stack</div>
              <div className="lg:col-span-3">Latest commit</div>
              <div className="lg:col-span-1 text-right">Year</div>
            </div>

            {directoryProjects.map((project) => {
              const detailHref = `/projects/${encodeURIComponent(project.id)}`;
              return (
                <article
                  key={project.id}
                  className="unslop-ease group grid grid-cols-1 gap-4 p-4 sm:p-5 transition-colors hover:bg-elevated lg:grid-cols-12 lg:items-center"
                >
                  {/* Thumbnail + Title / Description */}
                  <div className="lg:col-span-5 flex items-start gap-4 min-w-0">
                    <a
                      href={detailHref}
                      onClick={(e) => handleLink(e, detailHref)}
                      aria-label={`Open ${project.title}`}
                      className="hidden sm:block h-[4.5rem] w-24 shrink-0 overflow-hidden rounded-[8px] border border-hairline bg-void"
                    >
                      <AsciiCanvas
                        scene={project.scene}
                        mode={mode}
                        paused={paused}
                        cellSize={10}
                        ariaLabel={`${project.title} preview`}
                      />
                    </a>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-medium tracking-[-0.015em] text-ink">
                          <a
                            href={detailHref}
                            onClick={(e) => handleLink(e, detailHref)}
                            className="group-hover:text-accent transition-colors"
                          >
                            {project.title}
                          </a>
                        </h3>
                        {typeof project.stars === 'number' && (
                          <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-silver">
                            <StarIcon className="h-3 w-3" />
                            <span>{project.stars}</span>
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-ash truncate">
                        {project.subtitle}
                      </p>
                      {project.summary && project.summary !== project.subtitle && (
                        <p className="mt-1.5 text-sm text-silver line-clamp-2 leading-snug">
                          {project.summary}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Stack Pills */}
                  <div className="lg:col-span-3 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[6px] border border-hairline bg-void px-2 py-0.5 font-mono text-xs text-silver"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="rounded-[6px] border border-hairline bg-void px-2 py-0.5 font-mono text-xs text-ash tabular-nums">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Latest Commit */}
                  <div className="lg:col-span-3 min-w-0">
                    {project.latestCommit ? (
                      <a
                        href={project.latestCommit.url}
                        target="_blank"
                        rel="noreferrer"
                        title={`${project.latestCommit.shortSha}: ${project.latestCommit.message}`}
                        className="inline-flex max-w-full flex-col gap-0.5 rounded-[8px] border border-hairline bg-void px-3 py-1.5 text-xs hover:border-hud transition-colors"
                      >
                        <span className="flex items-center gap-1.5">
                          <GitCommitIcon className="h-3.5 w-3.5 shrink-0 text-telemetry" />
                          <span className="font-mono text-ink shrink-0">
                            {project.latestCommit.shortSha}
                          </span>
                          <span className="font-mono tabular-nums text-ash">
                            · {formatCommitDate(project.latestCommit.date)}
                          </span>
                        </span>
                        <span className="truncate text-silver">
                          {project.latestCommit.message}
                        </span>
                      </a>
                    ) : (
                      <span className="text-xs text-ash">No commits synced</span>
                    )}
                  </div>

                  {/* Year + Quick Links */}
                  <div className="lg:col-span-1 flex items-center justify-between lg:flex-col lg:items-end gap-2">
                    <span className="font-mono text-xs tabular-nums text-silver">
                      {project.year}
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} source on GitHub`}
                        className="inline-flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-[6px] border border-hairline bg-void text-silver hover:border-hud hover:text-ink transition-colors"
                      >
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                      <a
                        href={detailHref}
                        onClick={(e) => handleLink(e, detailHref)}
                        aria-label={`Read ${project.title} case study`}
                        className="inline-flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-[6px] bg-ink text-void hover:opacity-90 transition-opacity"
                      >
                        <ArrowRightIcon className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Quiet Bottom CTA */}
        <section
          aria-label="Contact callout"
          className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[14px] border border-hairline bg-charcoal p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h2 className="font-display text-lg font-medium text-ink">
              Want to discuss an architecture or collaboration?
            </h2>
            <p className="mt-1 text-sm text-silver">
              Open to AI systems engineering roles, technical advisory, and
              open-source builds.
            </p>
          </div>
          <a
            href="/#contact"
            onClick={(e) => handleLink(e, '/#contact')}
            className="unslop-ease inline-flex h-11 shrink-0 items-center gap-2 rounded-[8px] bg-ink px-5 text-sm font-medium text-void hover:opacity-90 transition-opacity"
          >
            <span>Get in touch</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </section>

        {/* Page Footer */}
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 text-xs text-silver">
          <span>
            {PORTFOLIO_CONFIG.brand.fullName} · {PORTFOLIO_CONFIG.brand.location}
          </span>
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex min-h-[36px] items-center text-silver hover:text-ink transition-colors"
          >
            Return to overview
          </a>
        </footer>
      </div>
    </div>
  );
}
