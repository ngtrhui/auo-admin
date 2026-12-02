export const THEME_COOKIE_NAME = 'hrcv-theme';

/** One year. The cookie is read on the server so the first paint matches the saved mode. */
export const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export type ThemeMode = 'light' | 'dark';

export function parseThemeMode(value: string | null | undefined): ThemeMode {
  return value === 'dark' ? 'dark' : 'light';
}

export function buildThemeCookie(theme: ThemeMode): string {
  return `${THEME_COOKIE_NAME}=${theme}; Path=/; Max-Age=${THEME_COOKIE_MAX_AGE}; SameSite=Lax`;
}

export function applyThemeMode(theme: ThemeMode) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.cookie = buildThemeCookie(theme);
}
