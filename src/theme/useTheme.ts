import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appearance, useColorScheme } from 'react-native';

export type Theme = 'light' | 'dark';

const THEME_STORAGE_KEY = 'theme';

/** Applies the theme chosen in an earlier session. Follows the system if none. */
export const restoreTheme = async (): Promise<void> => {
  const storedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);

  if (storedTheme === 'light' || storedTheme === 'dark') {
    Appearance.setColorScheme(storedTheme);
  }
};

const setTheme = (theme: Theme) => {
  Appearance.setColorScheme(theme);
  void AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
};

/** Current theme and its setter. On the web, `useTheme.web.ts` is used. */
export const useTheme = (): {
  theme: Theme;
  setTheme: (theme: Theme) => void;
} => ({ theme: useColorScheme() === 'dark' ? 'dark' : 'light', setTheme });
