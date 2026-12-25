import type { TextStyle } from 'react-native';

export type FontWeight = 'regular' | 'medium' | 'semibold';

const SANS_FAMILY =
  'Geist, ui-sans-serif, system-ui, -apple-system, sans-serif';

/** One variable font, declared in `global.css`. */
export const sansFonts: Record<FontWeight, TextStyle> = {
  regular: { fontFamily: SANS_FAMILY, fontWeight: '400' },
  medium: { fontFamily: SANS_FAMILY, fontWeight: '500' },
  semibold: { fontFamily: SANS_FAMILY, fontWeight: '600' },
};

export const monoFont: TextStyle = {
  fontFamily:
    "ui-monospace, 'SFMono-Regular', 'JetBrains Mono', Menlo, Consolas, monospace",
};

export const italicFont: TextStyle = { fontStyle: 'italic' };

export const useAppFonts = (): boolean => true;
