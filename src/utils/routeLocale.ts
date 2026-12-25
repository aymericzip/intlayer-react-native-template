import { defaultLocale, type LocalesValues, locales } from 'intlayer';

/** Locale of the `[locale]` route segment. English has no prefix. */
export const toRouteLocale = (
  routeSegment: string | string[] | undefined
): LocalesValues =>
  locales.find((locale) => locale === routeSegment) ?? defaultLocale;
