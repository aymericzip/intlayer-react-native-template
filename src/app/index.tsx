import type { Metadata } from 'expo-router/server';
import { defaultLocale } from 'intlayer';
import { getShowcaseMetadata } from '../utils/pageMetadata';

export { Showcase as default } from '../components/layout/Showcase';

/** SEO tags of `/`, in the web build. */
export const generateMetadata = (): Metadata =>
  getShowcaseMetadata(defaultLocale);
