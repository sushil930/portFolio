export type ColorSchemePreference = 'dark' | 'light' | 'system';

const STORAGE_KEY = 'portfolio-scheme';

export function resolveTheme(pref: ColorSchemePreference): 'dark' | 'light' {
  if (pref === 'light') return 'light';
  if (pref === 'dark') return 'dark';
  const prefersLight =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: light)').matches;
  return prefersLight ? 'light' : 'dark';
}

export function getStoredScheme(): ColorSchemePreference {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'light' || val === 'dark' || val === 'system') return val;
  } catch {
    // Storage access may be restricted
  }
  return 'dark';
}

export function applyColorScheme(pref: ColorSchemePreference): 'dark' | 'light' {
  const resolved = resolveTheme(pref);
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute(
      'content',
      pref === 'system' ? 'light dark' : resolved
    );
  }
  document.documentElement.dataset.scheme = pref;
  document.documentElement.dataset.resolvedTheme = resolved;

  try {
    if (pref === 'dark') {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, pref);
    }
  } catch {
    // Ignore storage failures
  }
  return resolved;
}
