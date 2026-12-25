import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

const THEME_STORAGE_KEY = 'theme';

/** The inline script of `+html.tsx` has already set `data-theme`. */
export const restoreTheme = async (): Promise<void> => {};

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

/** Follows the changes of `data-theme` on `<html>`. */
const subscribeToTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  return () => observer.disconnect();
};

const setTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_STORAGE_KEY, theme);
};

/** Reads and sets the `data-theme` attribute of `<html>`. */
export const useTheme = (): {
  theme: Theme;
  setTheme: (theme: Theme) => void;
} => ({
  // The pre-rendered HTML has no theme: the icon follows it after hydration
  theme: useSyncExternalStore(subscribeToTheme, readTheme, () => 'dark'),
  setTheme,
});
