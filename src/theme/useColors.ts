import { type Colors, darkColors, lightColors } from './colors';
import { useTheme } from './useTheme';

/** Colors of the current theme. On the web, `useColors.web.ts` is used. */
export const useColors = (): Colors =>
  useTheme().theme === 'dark' ? darkColors : lightColors;
