import { type ProjectCaseStudy } from '../data/portfolio';
import { formatCommitDate } from '../data/projects';

export type MobileSortOption = 'recent' | 'stars' | 'title';

export function getProjectTimestamp(project: ProjectCaseStudy): number {
  const iso = project.latestCommit?.date;
  if (iso) {
    const ms = Date.parse(iso);
    if (!Number.isNaN(ms)) return ms;
  }
  const parsedYear = Number.parseInt(project.year, 10);
  return Number.isFinite(parsedYear) ? Date.UTC(parsedYear, 0, 1) : 0;
}

export function sortProjects(
  projects: ProjectCaseStudy[],
  sortBy: MobileSortOption
): ProjectCaseStudy[] {
  const copy = [...projects];
  if (sortBy === 'stars') {
    copy.sort((a, b) => {
      const diff = (b.stars ?? -1) - (a.stars ?? -1);
      return diff !== 0 ? diff : getProjectTimestamp(b) - getProjectTimestamp(a);
    });
    return copy;
  }
  if (sortBy === 'title') {
    copy.sort((a, b) => a.title.localeCompare(b.title));
    return copy;
  }
  copy.sort((a, b) => getProjectTimestamp(b) - getProjectTimestamp(a));
  return copy;
}

export function filterAndSortProjects(
  projects: ProjectCaseStudy[],
  filterTag: string,
  searchQuery: string,
  sortBy: MobileSortOption
): ProjectCaseStudy[] {
  const q = searchQuery.trim().toLowerCase();
  const matched = projects.filter((project) => {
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

  return sortProjects(matched, sortBy);
}

export function computeProjectSummary(projects: ProjectCaseStudy[]) {
  const totalStars = projects.reduce(
    (sum, p) => sum + (typeof p.stars === 'number' ? p.stars : 0),
    0
  );

  const uniqueStack = new Set<string>();
  for (const p of projects) {
    for (const s of p.stack) uniqueStack.add(s.toLowerCase());
  }

  const newest = sortProjects(projects, 'recent')[0];
  const latestPushLabel = newest?.latestCommit?.date
    ? formatCommitDate(newest.latestCommit.date)
    : '—';

  return {
    totalProjects: projects.length,
    totalStars,
    uniqueStackCount: uniqueStack.size,
    latestPushLabel,
  };
}
