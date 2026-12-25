import { Geist_400Regular } from '@expo-google-fonts/geist/400Regular';
import { Geist_500Medium } from '@expo-google-fonts/geist/500Medium';
import { Geist_600SemiBold } from '@expo-google-fonts/geist/600SemiBold';
import { useFonts } from 'expo-font';
import { Platform, type TextStyle } from 'react-native';

export type FontWeight = 'regular' | 'medium' | 'semibold';

/** On iOS and Android, each weight of a custom font is its own family. */
export const sansFonts: Record<FontWeight, TextStyle> = {
  regular: { fontFamily: 'Geist_400Regular' },
  medium: { fontFamily: 'Geist_500Medium' },
  semibold: { fontFamily: 'Geist_600SemiBold' },
};

export const monoFont: TextStyle = {
  fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
};

/** Geist has no italic, and a custom font is never slanted: the system font. */
export const italicFont: TextStyle = {
  fontFamily: 'System',
  fontStyle: 'italic',
};

/** Loads Geist. `true` once ready, or if it failed: system fonts are used. */
export const useAppFonts = (): boolean => {
  const [isLoaded, error] = useFonts({
    Geist_400Regular,
    Geist_500Medium,
    Geist_600SemiBold,
  });

  return isLoaded || error !== null;
};
