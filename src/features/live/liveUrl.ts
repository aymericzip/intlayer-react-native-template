import { liveContent } from '@intlayer/config/built';

/** `liveContent.url` of `intlayer.config.ts`, when Live Content is on. */
export const LIVE_URL: string | undefined = liveContent?.enabled
  ? liveContent.url
  : undefined;
