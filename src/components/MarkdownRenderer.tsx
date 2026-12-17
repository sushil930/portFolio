import type { ReactNode } from 'react';
import { MermaidDiagram } from './MermaidDiagram';

interface MarkdownRendererProps {
  markdown: string;
  repoFullName?: string;
  defaultBranch?: string;
}

function isSafeUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('#')) return true;
  if (/^https?:\/\//i.test(trimmed)) return true;
  if (/^mailto:/i.test(trimmed)) return true;
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return false;
  return true;
}

function resolveUrl(
  raw: string,
  kind: 'image' | 'link',
  repoFullName?: string,
  defaultBranch = 'main'
): string {
  const trimmed = raw.trim();
  if (!isSafeUrl(trimmed)) return '#';
  if (
    trimmed.startsWith('#') ||
    /^https?:\/\//i.test(trimmed) ||
    /^mailto:/i.test(trimmed)
  ) {
    return trimmed;
  }
  if (!repoFullName || !repoFullName.includes('/')) {
    return trimmed;
  }
  const cleanPath = trimmed.replace(/^\.\//, '').replace(/^\/+/, '');
  const branch = encodeURIComponent(defaultBranch || 'main');
  if (kind === 'image') {
    return `https://raw.githubusercontent.com/${repoFullName}/${branch}/${cleanPath}`;
  }
  return `https://github.com/${repoFullName}/blob/${branch}/${cleanPath}`;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function renderInline(
  text: string,
  repoFullName?: string,
  defaultBranch?: string,
  keyPrefix = 'in'
): ReactNode[] {
  const nodes: ReactNode[] = [];
  let remaining = text;
  let idx = 0;

  const patterns: {
    regex: RegExp;
    render: (match: RegExpExecArray, key: string) => ReactNode;
  }[] = [
    // Linked image: [![alt](imgSrc)](href)
    {
      regex: /\[!\[([^\]]*)\]\(([^)]+)\)\]\(([^)]+)\)/,
      render: (m, key) => (
        <a
          key={key}
          href={resolveUrl(m[3], 'link', repoFullName, defaultBranch)}
          target="_blank"
          rel="noreferrer"
          className="inline-block align-middle"
        >
          <img
            src={resolveUrl(m[2], 'image', repoFullName, defaultBranch)}
            alt={m[1]}
            loading="lazy"
            className="inline-block max-w-full rounded-[6px]"
          />
        </a>
      ),
    },
    // Image: ![alt](src)
    {
      regex: /!\[([^\]]*)\]\(([^)]+)\)/,
      render: (m, key) => (
        <img
          key={key}
          src={resolveUrl(m[2], 'image', repoFullName, defaultBranch)}
          alt={m[1]}
          loading="lazy"
          className="my-2 block max-h-[30rem] w-full rounded-[8px] border border-hairline bg-void object-contain"
        />
      ),
    },
    // Link: [text](href)
    {
      regex: /\[([^\]]+)\]\(([^)]+)\)/,
      render: (m, key) => {
        const href = resolveUrl(m[2], 'link', repoFullName, defaultBranch);
        const isAnchor = href.startsWith('#');
        return (
          <a
            key={key}
            href={href}
            {...(isAnchor ? {} : { target: '_blank', rel: 'noreferrer' })}
            className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent transition-colors"
          >
            {renderInline(m[1], repoFullName, defaultBranch, `${key}-l`)}
          </a>
        );
      },
    },
    // Inline code: `code`
    {
      regex: /`([^`]+)`/,
      render: (m, key) => (
        <code
          key={key}
          className="rounded-[5px] border border-hairline bg-void px-1.5 py-0.5 font-mono text-[0.85em] text-ink"
        >
          {m[1]}
        </code>
      ),
    },
    // Bold: **text**
    {
      regex: /\*\*([^*]+)\*\*/,
      render: (m, key) => (
        <strong key={key} className="font-medium text-ink">
          {renderInline(m[1], repoFullName, defaultBranch, `${key}-b`)}
        </strong>
      ),
    },
    // Strikethrough: ~~text~~
    {
      regex: /~~([^~]+)~~/,
      render: (m, key) => (
        <del key={key} className="text-ash line-through">
          {renderInline(m[1], repoFullName, defaultBranch, `${key}-s`)}
        </del>
      ),
    },
    // Italic: *text*
    {
      regex: /\*([^*]+)\*/,
      render: (m, key) => (
        <em key={key} className="italic text-silver">
          {renderInline(m[1], repoFullName, defaultBranch, `${key}-i`)}
        </em>
      ),
    },
  ];

  while (remaining.length > 0) {
    let bestMatch: {
      index: number;
      match: RegExpExecArray;
      render: (match: RegExpExecArray, key: string) => ReactNode;
    } | null = null;

    for (const p of patterns) {
      const m = p.regex.exec(remaining);
      if (m && (bestMatch === null || m.index < bestMatch.index)) {
        bestMatch = { index: m.index, match: m, render: p.render };
      }
    }

    if (!bestMatch) {
      nodes.push(remaining);
      break;
    }

    if (bestMatch.index > 0) {
      nodes.push(remaining.slice(0, bestMatch.index));
    }

    nodes.push(bestMatch.render(bestMatch.match, `${keyPrefix}-${idx++}`));
    remaining = remaining.slice(bestMatch.index + bestMatch.match[0].length);
  }

  return nodes;
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|') && !trimmed.includes('-')) return false;
  return /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(trimmed);
}

interface ListItem {
  indent: number;
  marker: string | null;
  text: string;
}

export function MarkdownRenderer({
  markdown,
  repoFullName,
  defaultBranch = 'main',
}: MarkdownRendererProps) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block (also handles indented code blocks inside README lists)
    const fenceMatch = rawLine.match(/^\s*```([\w-]*)\s*$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || '';
      const baseIndent = rawLine.match(/^(\s*)/)?.[1].length ?? 0;
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
        const line = lines[i];
        codeLines.push(
          baseIndent > 0 && line.startsWith(' '.repeat(baseIndent))
            ? line.slice(baseIndent)
            : line
        );
        i += 1;
      }
      if (i < lines.length) i += 1;
      const rawCode = codeLines.join('\n');
      if (lang.toLowerCase() === 'mermaid') {
        blocks.push(<MermaidDiagram key={`mmd-${i}`} code={rawCode} />);
      } else {
        blocks.push(
          <div
            key={`code-${i}`}
            className="my-5 overflow-hidden rounded-[10px] border border-hairline bg-void"
          >
            {lang && (
              <div className="border-b border-hairline px-4 py-1.5 font-mono text-xs text-ash">
                {lang}
              </div>
            )}
            <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-ink">
              <code>{rawCode}</code>
            </pre>
          </div>
        );
      }
      continue;
    }

    // Simple HTML badge / centered block common in GitHub READMEs
    if (/^<(p|div)\b/i.test(trimmed)) {
      const htmlLines: string[] = [trimmed];
      const closeTag = /^<div\b/i.test(trimmed) ? /<\/div>/i : /<\/p>/i;
      if (!closeTag.test(trimmed)) {
        i += 1;
        while (i < lines.length) {
          htmlLines.push(lines[i].trim());
          if (closeTag.test(lines[i])) {
            i += 1;
            break;
          }
          i += 1;
        }
      } else {
        i += 1;
      }

      const chunk = htmlLines.join(' ');
      const centered = /align\s*=\s*["']center["']/i.test(chunk);
      const anchorImgMatches = Array.from(
        chunk.matchAll(
          /<a\b[^>]*href=["']([^"']+)["'][^>]*>\s*<img\b[^>]*src=["']([^"']+)["'](?:[^>]*alt=["']([^"']*)["'])?[^>]*\/?>\s*<\/a>/gi
        )
      );
      const standaloneImgMatches =
        anchorImgMatches.length === 0
          ? Array.from(
              chunk.matchAll(
                /<img\b[^>]*src=["']([^"']+)["'](?:[^>]*alt=["']([^"']*)["'])?[^>]*\/?>/gi
              )
            )
          : [];

      if (anchorImgMatches.length > 0) {
        blocks.push(
          <div
            key={`html-${i}`}
            className={`my-4 flex flex-wrap items-center gap-2 ${
              centered ? 'justify-center' : ''
            }`}
          >
            {anchorImgMatches.map((m, idx) => (
              <a
                key={idx}
                href={resolveUrl(m[1], 'link', repoFullName, defaultBranch)}
                target="_blank"
                rel="noreferrer"
                className="inline-block hover:opacity-90 transition-opacity"
              >
                <img
                  src={resolveUrl(m[2], 'image', repoFullName, defaultBranch)}
                  alt={m[3] || ''}
                  loading="lazy"
                  className="max-h-12 max-w-full rounded-[6px]"
                />
              </a>
            ))}
          </div>
        );
      } else if (standaloneImgMatches.length > 0) {
        blocks.push(
          <div
            key={`html-img-${i}`}
            className={`my-4 flex flex-wrap items-center gap-3 ${
              centered ? 'justify-center' : ''
            }`}
          >
            {standaloneImgMatches.map((m, idx) => (
              <img
                key={idx}
                src={resolveUrl(m[1], 'image', repoFullName, defaultBranch)}
                alt={m[2] || ''}
                loading="lazy"
                className="max-h-[28rem] max-w-full rounded-[8px] border border-hairline bg-void"
              />
            ))}
          </div>
        );
      }
      continue;
    }

    // Ignore stray closing HTML tags or comments
    if (/^(<\/(p|div|details|summary|a)>|<!--.*-->)$/i.test(trimmed)) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(<hr key={`hr-${i}`} className="my-8 border-hairline" />);
      i += 1;
      continue;
    }

    // Headings
    const headingMatch = rawLine.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2].trim();
      const id = slugifyHeading(content);
      const rendered = renderInline(
        content,
        repoFullName,
        defaultBranch,
        `h-${i}`
      );

      if (level === 1) {
        blocks.push(
          <h2
            key={`h-${i}`}
            id={id}
            className="scroll-mt-24 mt-2 mb-4 border-b border-hairline pb-3 font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink"
          >
            {rendered}
          </h2>
        );
      } else if (level === 2) {
        blocks.push(
          <h2
            key={`h-${i}`}
            id={id}
            className="scroll-mt-24 mt-9 mb-3 border-b border-hairline pb-2 font-display text-xl sm:text-[1.375rem] font-medium tracking-[-0.02em] text-ink"
          >
            {rendered}
          </h2>
        );
      } else if (level === 3) {
        blocks.push(
          <h3
            key={`h-${i}`}
            id={id}
            className="scroll-mt-24 mt-6 mb-2 font-display text-base sm:text-lg font-medium tracking-[-0.015em] text-ink"
          >
            {rendered}
          </h3>
        );
      } else {
        blocks.push(
          <h4
            key={`h-${i}`}
            id={id}
            className="scroll-mt-24 mt-5 mb-2 text-sm font-medium text-ink"
          >
            {rendered}
          </h4>
        );
      }
      i += 1;
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(trimmed)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={`q-${i}`}
          className="my-4 border-l-2 border-hairline pl-4 text-sm sm:text-[15px] text-silver italic"
        >
          {renderInline(
            quoteLines.join(' '),
            repoFullName,
            defaultBranch,
            `q-${i}`
          )}
        </blockquote>
      );
      continue;
    }

    // Markdown Table
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = splitTableRow(rawLine);
      i += 2;
      const rows: string[][] = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        lines[i].trim().includes('|')
      ) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }

      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-5 overflow-x-auto rounded-[10px] border border-hairline bg-void/40"
        >
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-hairline bg-void/70">
                {headers.map((header, idx) => (
                  <th
                    key={idx}
                    className="px-4 py-2.5 font-medium text-ink whitespace-nowrap"
                  >
                    {renderInline(
                      header,
                      repoFullName,
                      defaultBranch,
                      `th-${i}-${idx}`
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="align-top">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3 py-2.5 sm:px-4 sm:py-3 text-silver [&_img]:min-w-[200px] sm:[&_img]:min-w-0"
                    >
                      {renderInline(
                        cell,
                        repoFullName,
                        defaultBranch,
                        `td-${i}-${rIdx}-${cIdx}`
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered or Ordered List (with indentation preserved)
    const listMatch = rawLine.match(/^(\s*)([-*+]|\d+\.)\s+(.+)$/);
    if (listMatch) {
      const items: ListItem[] = [];
      while (i < lines.length) {
        const current = lines[i];
        if (!current.trim()) {
          // Allow single blank line inside a multi-paragraph list only if next non-empty line is a list item
          if (
            i + 1 < lines.length &&
            /^(\s*)([-*+]|\d+\.)\s+(.+)$/.test(lines[i + 1])
          ) {
            i += 1;
            continue;
          }
          break;
        }
        const m = current.match(/^(\s*)([-*+]|\d+\.)\s+(.+)$/);
        if (!m) break;
        items.push({
          indent: m[1].replace(/\t/g, '  ').length,
          marker: /\d+\./.test(m[2]) ? m[2] : null,
          text: m[3].trim(),
        });
        i += 1;
      }

      blocks.push(
        <ul key={`list-${i}`} className="my-4 space-y-2 text-[15px] text-silver">
          {items.map((item, idx) => {
            const level = Math.min(3, Math.floor(item.indent / 2));
            const padClass =
              level === 0
                ? ''
                : level === 1
                ? 'pl-5'
                : level === 2
                ? 'pl-10'
                : 'pl-14';
            return (
              <li
                key={idx}
                className={`flex items-start gap-2.5 leading-relaxed ${padClass}`}
              >
                <span
                  aria-hidden="true"
                  className={
                    item.marker
                      ? 'font-mono text-xs tabular-nums text-ash mt-1 shrink-0 min-w-[1.25rem]'
                      : 'mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ash'
                  }
                >
                  {item.marker ?? ''}
                </span>
                <span className="min-w-0 flex-1">
                  {renderInline(
                    item.text,
                    repoFullName,
                    defaultBranch,
                    `li-${i}-${idx}`
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      );
      continue;
    }

    // Regular paragraph (merge consecutive non-special lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const l = lines[i];
      const t = l.trim();
      if (
        !t ||
        /^(#{1,6}\s|```|>\s?|<p\b|<div\b|<\/|-{3,}$|\*{3,}$)/.test(t) ||
        /^(\s*)([-*+]|\d+\.)\s+/.test(l) ||
        (t.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(t);
      i += 1;
    }

    blocks.push(
      <p
        key={`p-${i}`}
        className="my-3.5 text-[15px] sm:text-base text-silver leading-relaxed"
      >
        {renderInline(
          paraLines.join(' '),
          repoFullName,
          defaultBranch,
          `p-${i}`
        )}
      </p>
    );
  }

  return <div className="readme-prose min-w-0">{blocks}</div>;
}
