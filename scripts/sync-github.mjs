#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(ROOT_DIR, 'github.config.json');
const OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'data', 'githubProjects.json');

function parseCliArgs(argv) {
  const args = {
    user: '',
    repos: [],
    limit: null,
    includeForks: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--user' || token === '-u') {
      args.user = (argv[i + 1] || '').trim();
      i += 1;
    } else if (token === '--repos' || token === '-r') {
      args.repos = (argv[i + 1] || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      i += 1;
    } else if (token === '--limit' || token === '-n') {
      const parsed = Number.parseInt(argv[i + 1] || '', 10);
      if (Number.isFinite(parsed) && parsed > 0) args.limit = parsed;
      i += 1;
    } else if (token === '--include-forks') {
      args.includeForks = true;
    } else if (!token.startsWith('-') && !args.user) {
      args.user = token.trim();
    }
  }

  return args;
}

async function readJsonSafe(filePath, fallback) {
  try {
    const raw = await readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function githubFetch(endpoint) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-github-sync',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(`https://api.github.com${endpoint}`, { headers });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub API ${res.status} for ${endpoint}: ${text}`);
  }
  return res.json();
}

async function fetchLatestCommit(fullName, defaultBranch) {
  const branch = encodeURIComponent(defaultBranch || 'main');
  try {
    const commits = await githubFetch(
      `/repos/${fullName}/commits?sha=${branch}&per_page=1`
    );
    const top = Array.isArray(commits) ? commits[0] : null;
    if (!top) return null;

    const fullMessage = top.commit?.message || '';
    const firstLine = fullMessage.split(/\r?\n/)[0].trim() || 'Update repository';
    const sha = top.sha || '';

    return {
      sha,
      shortSha: sha.slice(0, 7),
      message: firstLine,
      date:
        top.commit?.author?.date ||
        top.commit?.committer?.date ||
        new Date().toISOString(),
      author:
        top.commit?.author?.name || top.author?.login || 'Author',
      url: top.html_url || `https://github.com/${fullName}`,
    };
  } catch (err) {
    console.warn(`Skipping latest commit for ${fullName}: ${err.message}`);
    return null;
  }
}

async function fetchReadme(fullName, defaultBranch) {
  const headers = {
    Accept: 'application/vnd.github.raw+json',
    'User-Agent': 'portfolio-github-sync',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const branch = encodeURIComponent(defaultBranch || 'main');
  try {
    const res = await fetch(
      `https://api.github.com/repos/${fullName}/readme?ref=${branch}`,
      { headers }
    );
    if (res.status === 404) return '';
    if (!res.ok) {
      console.warn(`Skipping README for ${fullName}: HTTP ${res.status}`);
      return '';
    }
    return await res.text();
  } catch (err) {
    console.warn(`Skipping README for ${fullName}: ${err.message}`);
    return '';
  }
}

async function main() {
  const cli = parseCliArgs(process.argv.slice(2));
  const config = await readJsonSafe(CONFIG_PATH, {
    username: '',
    repos: [],
    limit: 12,
    includeForks: false,
    exclude: [],
  });

  const username =
    cli.user || (process.env.GITHUB_USERNAME || '').trim() || config.username || '';
  const explicitRepos = cli.repos.length > 0 ? cli.repos : config.repos || [];
  const limit = cli.limit ?? config.limit ?? 12;
  const includeForks = cli.includeForks || Boolean(config.includeForks);
  const excludeSet = new Set(
    (config.exclude || []).map((name) => name.toLowerCase())
  );

  if (!username && explicitRepos.length === 0) {
    console.error(
      [
        'No GitHub username or repository list configured.',
        'Set "username" in github.config.json or pass one on the command line:',
        '  npm run sync:github -- <your-github-username>',
      ].join('\n')
    );
    process.exit(1);
  }

  let selectedRepos = [];

  if (explicitRepos.length > 0) {
    const fetched = await Promise.all(
      explicitRepos.map((slug) => {
        const normalized = slug.includes('/')
          ? slug
          : `${username}/${slug}`;
        return githubFetch(`/repos/${normalized}`);
      })
    );
    selectedRepos = fetched;
  } else {
    const allRepos = await githubFetch(
      `/users/${encodeURIComponent(username)}/repos?sort=pushed&direction=desc&per_page=100&type=owner`
    );

    selectedRepos = allRepos
      .filter((repo) => {
        if (!includeForks && repo.fork) return false;
        if (repo.archived) return false;
        const lower = (repo.name || '').toLowerCase();
        if (lower === username.toLowerCase()) return false;
        if (excludeSet.has(lower)) return false;
        return true;
      })
      .slice(0, limit);
  }

  const enriched = await Promise.all(
    selectedRepos.map(async (repo) => {
      const [latestCommit, readme] = await Promise.all([
        fetchLatestCommit(repo.full_name, repo.default_branch),
        fetchReadme(repo.full_name, repo.default_branch),
      ]);
      return {
        id: (repo.name || '').toLowerCase(),
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description || '',
        url: repo.html_url,
        homepage: repo.homepage || '',
        stars: repo.stargazers_count ?? 0,
        forks: repo.forks_count ?? 0,
        openIssues: repo.open_issues_count ?? 0,
        language: repo.language || '',
        topics: Array.isArray(repo.topics) ? repo.topics : [],
        defaultBranch: repo.default_branch || 'main',
        createdAt: repo.created_at || '',
        pushedAt: repo.pushed_at || repo.updated_at || '',
        latestCommit,
        readme,
      };
    })
  );

  const payload = {
    username:
      username || (enriched[0]?.fullName ? enriched[0].fullName.split('/')[0] : ''),
    syncedAt: new Date().toISOString(),
    repos: enriched,
  };

  await writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(
    `Synced ${enriched.length} GitHub repositories to ${path.relative(ROOT_DIR, OUTPUT_PATH)}.`
  );
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
