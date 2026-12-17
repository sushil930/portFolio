import { useState } from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { ACTIVE_PROJECTS, formatCommitDate } from '../data/projects';
import { isPlainLeftClick } from '../utils/router';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitCommitIcon,
  StarIcon,
} from '../components/Icons';

interface ProjectDetailPageProps {
  projectId: string;
  onNavigate: (to: string) => void;
}

export function ProjectDetailPage({
  projectId,
  onNavigate,
}: ProjectDetailPageProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const projects = ACTIVE_PROJECTS;
  const currentIndex = projects.findIndex((p) => p.id === projectId);
  const project = currentIndex >= 0 ? projects[currentIndex] : undefined;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (isPlainLeftClick(e)) {
      e.preventDefault();
      onNavigate(to);
    }
  };

  if (!project) {
    return (
      <div className="min-h-[calc(100dvh-var(--header-height))] bg-void py-16 sm:py-24">
        <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl rounded-[16px] border border-hairline bg-charcoal p-8 sm:p-12">
            <p className="text-xs font-medium text-silver">Case study</p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink">
              Project not found
            </h1>
            <p className="mt-2 text-sm sm:text-base text-silver">
              No case study matches &ldquo;{projectId}&rdquo;.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/projects"
                onClick={(e) => handleLink(e, '/projects')}
                className="unslop-ease inline-flex h-11 items-center gap-2 rounded-[8px] bg-ink px-5 text-sm font-medium text-void hover:opacity-90 transition-opacity"
              >
                <ArrowLeftIcon className="h-4 w-4" />
                <span>Browse all projects</span>
              </a>
              <a
                href="/"
                onClick={(e) => handleLink(e, '/')}
                className="unslop-ease inline-flex h-11 items-center rounded-[8px] border border-hairline bg-void px-5 text-sm font-medium text-ink hover:border-hud transition-colors"
              >
                Home
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(project.repoUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopiedUrl(false);
    }
  };

  const readmeGithubUrl = `${project.repoUrl}/blob/${encodeURIComponent(
    project.defaultBranch || 'main'
  )}/README.md`;

  return (
    <article className="min-h-[calc(100dvh-var(--header-height))] bg-void py-10 sm:py-14">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb + Index Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-silver"
          >
            <a
              href="/projects"
              onClick={(e) => handleLink(e, '/projects')}
              className="unslop-ease inline-flex h-9 items-center gap-2 rounded-[8px] px-2 -ml-2 text-silver hover:text-ink transition-colors"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              <span>All projects</span>
            </a>
            <span aria-hidden="true" className="text-ash">
              /
            </span>
            <span className="font-mono text-xs text-ink">{project.fileName}</span>
          </nav>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs tabular-nums text-silver pr-1">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(projects.length).padStart(2, '0')}
            </span>
            <a
              href={`/projects/${encodeURIComponent(prevProject.id)}`}
              onClick={(e) =>
                handleLink(e, `/projects/${encodeURIComponent(prevProject.id)}`)
              }
              aria-label={`Previous project: ${prevProject.title}`}
              className="inline-flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-[6px] border border-hairline bg-charcoal text-silver hover:border-hud hover:text-ink transition-colors"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </a>
            <a
              href={`/projects/${encodeURIComponent(nextProject.id)}`}
              onClick={(e) =>
                handleLink(e, `/projects/${encodeURIComponent(nextProject.id)}`)
              }
              aria-label={`Next project: ${nextProject.title}`}
              className="inline-flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-[6px] border border-hairline bg-charcoal text-silver hover:border-hud hover:text-ink transition-colors"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Masthead Header */}
        <header className="mt-8 grid grid-cols-1 gap-8 border-b border-hairline pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-silver">
              <span className="font-mono tabular-nums text-ink">{project.year}</span>
              <span aria-hidden="true" className="text-ash">·</span>
              <span>{project.role}</span>
              {typeof project.stars === 'number' && (
                <>
                  <span aria-hidden="true" className="text-ash">·</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-ink">
                    <StarIcon className="h-3.5 w-3.5" />
                    <span>{project.stars} stars</span>
                  </span>
                </>
              )}
              <span className="rounded-[6px] border border-hairline bg-charcoal px-2.5 py-0.5 font-mono text-xs text-silver">
                {project.statusTag}
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-[2.75rem] lg:text-[3.25rem] font-medium tracking-[-0.03em] text-ink leading-[1.06]">
              {project.title}
            </h1>

            <p className="mt-2.5 font-mono text-xs sm:text-sm text-ash">
              {project.subtitle}
            </p>

            {project.summary && project.summary !== project.subtitle && (
              <p className="mt-4 max-w-3xl text-base sm:text-lg text-silver leading-relaxed">
                {project.summary}
              </p>
            )}
          </div>

          {/* Primary Actions */}
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2.5">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="unslop-ease inline-flex h-11 items-center gap-2 rounded-[8px] bg-ink px-5 text-sm font-medium text-void hover:opacity-90 transition-opacity"
            >
              <span>GitHub repo</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            {(project.liveUrl || project.paperUrl !== project.repoUrl) && (
              <a
                href={project.liveUrl || project.paperUrl}
                target="_blank"
                rel="noreferrer"
                className="unslop-ease inline-flex h-11 items-center gap-2 rounded-[8px] border border-hairline bg-charcoal px-4 text-sm font-medium text-ink hover:border-hud transition-colors"
              >
                <span>{project.liveUrl ? 'Live demo' : 'Benchmarks'}</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            )}

            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy GitHub repository URL"
              title="Copy repository URL"
              className="unslop-ease inline-flex h-11 items-center gap-1.5 rounded-[8px] border border-hairline bg-charcoal px-3.5 text-sm font-medium text-silver hover:border-hud hover:text-ink transition-colors cursor-pointer"
            >
              {copiedUrl ? (
                <>
                  <CheckIcon className="h-4 w-4 text-telemetry" />
                  <span className="text-ink">Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4" />
                  <span className="hidden sm:inline lg:hidden xl:inline">Copy URL</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Main 8/4 Layout: README + Sticky Sidebar */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* README Card */}
          <section
            aria-label="Repository README"
            className="lg:col-span-8 min-w-0 overflow-hidden rounded-[16px] border border-hairline bg-charcoal"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-void/40 px-5 py-3">
              <span className="font-mono text-xs font-medium text-ink">
                README.md
              </span>
              <a
                href={readmeGithubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-silver hover:text-ink transition-colors"
              >
                <span>View on GitHub</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="p-4 sm:p-7 lg:p-10">
              {project.readme ? (
                <MarkdownRenderer
                  markdown={project.readme}
                  repoFullName={project.fileName}
                  defaultBranch={project.defaultBranch}
                />
              ) : (
                <div className="py-10 text-center">
                  <p className="text-base font-medium text-ink">
                    README.md not synced yet
                  </p>
                  <p className="mt-2 text-sm text-silver">
                    Run{' '}
                    <code className="rounded-[5px] border border-hairline bg-void px-1.5 py-0.5 font-mono text-xs text-ink">
                      npm run sync:github
                    </code>{' '}
                    to fetch this repository&apos;s README from GitHub.
                  </p>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="unslop-ease mt-5 inline-flex h-10 items-center gap-2 rounded-[8px] border border-hairline bg-void px-4 text-sm font-medium text-ink hover:border-hud transition-colors"
                  >
                    <span>Open repository</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </section>

          {/* Sticky Metadata Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-[calc(var(--header-height)+1.75rem)] lg:self-start">
            {/* Benchmarks / Repo Stats Grid */}
            <section
              aria-label="Measured metrics"
              className="overflow-hidden rounded-[14px] border border-hairline bg-charcoal"
            >
              <div className="border-b border-hairline px-5 py-3 text-xs font-medium text-silver">
                Key metrics
              </div>
              <dl className="grid grid-cols-2 gap-px bg-hairline">
                {project.metrics.map((m) => (
                  <div key={m.label} className="bg-charcoal p-4">
                    <dt className="text-xs text-silver">{m.label}</dt>
                    <dd className="mt-1 font-mono text-base sm:text-lg font-medium tabular-nums text-ink">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Latest Commit Card */}
            {project.latestCommit && (
              <section
                aria-label="Latest commit"
                className="rounded-[14px] border border-hairline bg-charcoal p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-silver">
                    <GitCommitIcon className="h-4 w-4 text-telemetry" />
                    Latest commit
                  </span>
                  <span className="font-mono text-xs tabular-nums text-ash">
                    {formatCommitDate(project.latestCommit.date)}
                  </span>
                </div>

                <a
                  href={project.latestCommit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="unslop-ease group mt-3 block rounded-[10px] border border-hairline bg-void p-3.5 hover:border-hud transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-[6px] border border-hairline bg-charcoal px-2 py-0.5 font-mono text-xs text-ink">
                      {project.latestCommit.shortSha}
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4 text-ash group-hover:text-ink transition-colors" />
                  </div>
                  <p className="mt-2.5 text-sm text-ink leading-snug">
                    {project.latestCommit.message}
                  </p>
                  <p className="mt-2 text-xs text-ash">
                    by {project.latestCommit.author}
                  </p>
                </a>
              </section>
            )}

            {/* Metadata + Stack Card */}
            <section
              aria-label="Project details"
              className="rounded-[14px] border border-hairline bg-charcoal p-5"
            >
              <dl className="divide-y divide-hairline text-xs">
                <div className="flex items-center justify-between gap-4 pb-3">
                  <dt className="text-silver">Repository</dt>
                  <dd className="font-mono text-ink truncate">
                    {project.fileName}
                  </dd>
                </div>
                {project.defaultBranch && (
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-silver">Branch</dt>
                    <dd className="font-mono text-ink">
                      {project.defaultBranch}
                    </dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-silver">Year</dt>
                  <dd className="font-mono tabular-nums text-ink">
                    {project.year}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3">
                  <dt className="text-silver">Role</dt>
                  <dd className="text-ink">{project.role}</dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-hairline pt-4">
                <h2 className="text-xs font-medium text-silver">
                  Technology stack
                </h2>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-[6px] border border-hairline bg-void px-2.5 py-1 font-mono text-xs text-silver"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </aside>
        </div>

        {/* Adjacent Case Studies */}
        <nav
          aria-label="Adjacent case studies"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-hairline pt-8 sm:grid-cols-2"
        >
          <a
            href={`/projects/${encodeURIComponent(prevProject.id)}`}
            onClick={(e) =>
              handleLink(e, `/projects/${encodeURIComponent(prevProject.id)}`)
            }
            className="unslop-ease group flex flex-col gap-1.5 rounded-[14px] border border-hairline bg-charcoal p-5 hover:border-hud transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-silver">
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span>Previous project</span>
            </span>
            <span className="text-base font-medium text-ink group-hover:text-accent transition-colors">
              {prevProject.title}
            </span>
            <span className="text-xs text-ash truncate">
              {prevProject.subtitle}
            </span>
          </a>

          <a
            href={`/projects/${encodeURIComponent(nextProject.id)}`}
            onClick={(e) =>
              handleLink(e, `/projects/${encodeURIComponent(nextProject.id)}`)
            }
            className="unslop-ease group flex flex-col items-start sm:items-end gap-1.5 rounded-[14px] border border-hairline bg-charcoal p-5 hover:border-hud transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-silver">
              <span>Next project</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </span>
            <span className="text-base font-medium text-ink group-hover:text-accent transition-colors sm:text-right">
              {nextProject.title}
            </span>
            <span className="text-xs text-ash truncate max-w-full sm:text-right">
              {nextProject.subtitle}
            </span>
          </a>
        </nav>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 text-xs text-silver">
          <span>
            {PORTFOLIO_CONFIG.brand.fullName} · {PORTFOLIO_CONFIG.brand.location}
          </span>
          <a
            href="/projects"
            onClick={(e) => handleLink(e, '/projects')}
            className="inline-flex min-h-[36px] items-center text-silver hover:text-ink transition-colors"
          >
            All {projects.length} projects →
          </a>
        </footer>
      </div>
    </article>
  );
}
