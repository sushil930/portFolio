import githubDataRaw from './githubProjects.json';
import {
  PORTFOLIO_CONFIG,
  type AsciiSceneId,
  type LatestCommit,
  type ProjectCaseStudy,
} from './portfolio';

interface GithubSyncedRepo {
  id: string;
  name: string;
  fullName: string;
  description: string;
  url: string;
  homepage: string;
  stars: number;
  forks: number;
  openIssues: number;
  language: string;
  topics: string[];
  defaultBranch: string;
  createdAt: string;
  pushedAt: string;
  latestCommit: LatestCommit | null;
  readme?: string;
}

interface GithubSyncPayload {
  username: string;
  syncedAt: string | null;
  repos: GithubSyncedRepo[];
}

const githubData = githubDataRaw as GithubSyncPayload;

const FALLBACK_SCENES: AsciiSceneId[] = [
  'kvMesh',
  'visionAttn',
  'astGraph',
  'edgeRag',
];

function humanizeRepoTitle(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function pickSceneForRepo(repo: GithubSyncedRepo, index: number): AsciiSceneId {
  const haystack = `${repo.language} ${repo.topics.join(' ')}`.toLowerCase();
  if (haystack.includes('cuda') || haystack.includes('kernel') || haystack.includes('c++')) {
    return 'kvMesh';
  }
  if (haystack.includes('vision') || haystack.includes('cv') || haystack.includes('pytorch')) {
    return 'visionAttn';
  }
  if (haystack.includes('ast') || haystack.includes('typescript') || haystack.includes('rust')) {
    return 'astGraph';
  }
  if (haystack.includes('wasm') || haystack.includes('vector') || haystack.includes('search')) {
    return 'edgeRag';
  }
  return FALLBACK_SCENES[index % FALLBACK_SCENES.length];
}

function buildDefaultDiagram(repo: GithubSyncedRepo): string {
  const lang = repo.language || 'Source';
  const branch = repo.defaultBranch || 'main';
  const sha = repo.latestCommit?.shortSha || 'HEAD';
  return [
    `[ ${repo.fullName} ]`,
    `        |  branch: ${branch} (${lang})`,
    '        v',
    `[ COMMIT ${sha} ] ---> [ STARS: ${repo.stars} | FORKS: ${repo.forks} ]`,
  ].join('\n');
}

export function formatCommitDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  const nowYear = new Date().getFullYear();
  const sameYear = date.getFullYear() === nowYear;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
}

function cleanDescription(text: string): string {
  return text.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u, '').trim();
}

function buildProjects(): ProjectCaseStudy[] {
  if (!githubData.repos || githubData.repos.length === 0) {
    return PORTFOLIO_CONFIG.projects;
  }

  const overridesById = new Map<string, ProjectCaseStudy>();
  for (const manual of PORTFOLIO_CONFIG.projects) {
    overridesById.set(manual.id.toLowerCase(), manual);
    overridesById.set(manual.repoUrl.toLowerCase(), manual);
  }

  const synced = githubData.repos.map((repo, index) => {
    const override =
      overridesById.get(repo.id.toLowerCase()) ||
      overridesById.get(repo.url.toLowerCase());

    const description = cleanDescription(repo.description || '');
    const pushedDate = repo.pushedAt ? new Date(repo.pushedAt) : null;
    const year =
      pushedDate && !Number.isNaN(pushedDate.getTime())
        ? String(pushedDate.getFullYear())
        : String(new Date().getFullYear());

    const rawStack = [
      ...(repo.language ? [repo.language] : []),
      ...repo.topics.slice(0, 5),
    ];
    const stack = Array.from(new Set(rawStack)).slice(0, 5);
    const updatedShort = repo.pushedAt ? formatCommitDate(repo.pushedAt) : 'Recent';

    if (override) {
      return {
        ...override,
        id: repo.id,
        year,
        summary: description || override.summary,
        stack: stack.length > 0 ? stack : override.stack,
        repoUrl: repo.url,
        paperUrl: repo.homepage || override.paperUrl,
        liveUrl: repo.homepage || undefined,
        stars: repo.stars,
        defaultBranch: repo.defaultBranch,
        latestCommit: repo.latestCommit,
        readme: repo.readme || undefined,
      };
    }

    return {
      id: repo.id,
      objectLabel: String(index + 1).padStart(2, '0'),
      fileName: repo.fullName,
      statusTag: repo.language || repo.defaultBranch || 'repository',
      confidence: '1.000',
      title: humanizeRepoTitle(repo.name),
      subtitle: repo.language
        ? `${repo.fullName} · ${repo.language}`
        : repo.fullName,
      year,
      role: 'Author',
      featured: index < 6,
      scene: pickSceneForRepo(repo, index),
      summary:
        description ||
        `Public repository ${repo.fullName} maintained on branch ${repo.defaultBranch}.`,
      problem:
        'Synchronized directly from the public GitHub repository metadata. Add a matching entry in src/data/portfolio.ts to attach a custom problem statement.',
      architecture:
        `Hosted at ${repo.fullName} on default branch "${repo.defaultBranch}"${
          repo.language ? ` built primarily with ${repo.language}` : ''
        }.`,
      highlights: repo.latestCommit
        ? [
            `Latest commit (${repo.latestCommit.shortSha}): ${repo.latestCommit.message}`,
            `Default branch: ${repo.defaultBranch}`,
          ]
        : [`Default branch: ${repo.defaultBranch}`],
      metrics: [
        { label: 'Stars', value: String(repo.stars) },
        { label: 'Forks', value: String(repo.forks) },
        { label: 'Language', value: repo.language || 'Multi' },
        { label: 'Updated', value: updatedShort },
      ],
      stack: stack.length > 0 ? stack : ['GitHub'],
      asciiDiagram: buildDefaultDiagram(repo),
      repoUrl: repo.url,
      paperUrl: repo.homepage || repo.url,
      liveUrl: repo.homepage || undefined,
      stars: repo.stars,
      defaultBranch: repo.defaultBranch,
      latestCommit: repo.latestCommit,
      readme: repo.readme || undefined,
    };
  });

  return synced;
}

export const ACTIVE_PROJECTS: ProjectCaseStudy[] = buildProjects();

export const GITHUB_SYNC_INFO = {
  isSynced: Boolean(githubData.repos && githubData.repos.length > 0),
  username: githubData.username,
  syncedAt: githubData.syncedAt,
};

export function getProjectFilters(projects: ProjectCaseStudy[]): string[] {
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const tag of project.stack) {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }
  const topTags = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([tag]) => tag);

  return ['All', ...topTags];
}
