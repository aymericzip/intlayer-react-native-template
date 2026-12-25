import { useGlobalSearchParams } from 'expo-router';
import {
  defaultLocale,
  getLocalizedUrl,
  type LocalesValues,
  locales,
} from 'intlayer';
import { useState } from 'react';
import { setLocaleInStorage } from 'react-native-intlayer';
import type { AppLocale } from './useAppLocale';

const toLocale = (value: string | undefined): LocalesValues =>
  locales.find((locale) => locale === value) ?? defaultLocale;

/**
 * Locale of the URL: `/` is English, `/fr` French. A switch rewrites the URL in
 * place, so the page keeps its scroll position and the state of its demos.
 */
export const useAppLocale = (): AppLocale => {
  const { locale: routeLocale } = useGlobalSearchParams<{ locale?: string }>();
  const [chosenLocale, setChosenLocale] = useState<LocalesValues>();

  return {
    locale: chosenLocale ?? toLocale(routeLocale),
    setLocale: (newLocale) => {
      const { pathname, search, hash } = window.location;

      setChosenLocale(newLocale);
      setLocaleInStorage(newLocale);
      window.history.replaceState(
        window.history.state,
        '',
        getLocalizedUrl(`${pathname}${search}${hash}`, newLocale)
      );
    },
  };
};
