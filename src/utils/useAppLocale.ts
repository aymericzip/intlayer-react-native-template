import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { type LocalesValues, localeResolver, locales } from 'intlayer';
import { useEffect, useState } from 'react';

const LOCALE_STORAGE_KEY = 'locale';

const isLocale = (value: unknown): value is LocalesValues =>
  locales.some((locale) => locale === value);

/** The declared locale closest to the languages of the device. */
const getDeviceLocale = (): LocalesValues =>
  localeResolver(
    getLocales().map(({ languageTag }) => languageTag as LocalesValues)
  );

export type AppLocale = {
  /** `undefined` until the stored choice is read. */
  locale: LocalesValues | undefined;
  setLocale: (locale: LocalesValues) => void;
};

/**
 * Locale of the app: the one chosen in an earlier session, else the language
 * of the device. On the web, `useAppLocale.web.ts` reads it from the URL.
 */
export const useAppLocale = (): AppLocale => {
  const [locale, setLocale] = useState<LocalesValues>();

  useEffect(() => {
    AsyncStorage.getItem(LOCALE_STORAGE_KEY)
      .catch(() => null)
      .then((storedLocale) =>
        setLocale(isLocale(storedLocale) ? storedLocale : getDeviceLocale())
      );
  }, []);

  return {
    locale,
    setLocale: (newLocale) => {
      setLocale(newLocale);
      void AsyncStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
    },
  };
};
