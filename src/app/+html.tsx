import { ScrollViewStyleReset } from 'expo-router/html';
import type { FC, PropsWithChildren } from 'react';

/** Applies the saved theme, else the system one, before the first paint. */
const THEME_SCRIPT = `try {
  const savedTheme = localStorage.getItem('theme');
  document.documentElement.dataset.theme =
    savedTheme === 'light' || savedTheme === 'dark'
      ? savedTheme
      : matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
} catch {}`;

/** HTML document of every pre-rendered page. Web only, runs at build time. */
const Document: FC<PropsWithChildren> = ({ children }) => (
  // `ShowcaseHead` adds `lang` and `dir`. Expo writes them only if the tag has
  // an attribute here
  <html data-theme="light" suppressHydrationWarning>
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      />
      <link
        rel="preload"
        href="/Geist-VariableFont_wght.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <ScrollViewStyleReset />
      <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
    </head>
    <body>{children}</body>
  </html>
);

export default Document;
