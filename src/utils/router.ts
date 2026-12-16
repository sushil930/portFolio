import type { MouseEvent } from 'react';

export type AppRoute =
  | { page: 'home' }
  | { page: 'projects' }
  | { page: 'project'; projectId: string };

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/projects') {
    return { page: 'projects' };
  }
  if (clean.startsWith('/projects/')) {
    const projectId = decodeURIComponent(clean.slice('/projects/'.length));
    if (projectId) {
      return { page: 'project', projectId };
    }
    return { page: 'projects' };
  }
  return { page: 'home' };
}

export function isPlainLeftClick(e: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    !e.defaultPrevented &&
    e.button === 0 &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.shiftKey &&
    !e.altKey
  );
}
