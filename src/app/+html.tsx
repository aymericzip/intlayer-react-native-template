import {
  ScrollViewStyleReset,
  useServerDocumentContext,
} from 'expo-router/html';
import { getHTMLTextDir, getLocaleLang } from 'intlayer';
import type { FC, PropsWithChildren } from 'react';
import { toRouteLocale } from '../utils/routeLocale';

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

type DocumentProps = PropsWithChildren<{
  /** Parameters of the rendered route. */
  params?: Record<string, string | string[]>;
}>;

/** HTML document of every pre-rendered page. Web only, runs at build time. */
const Document: FC<DocumentProps> = ({ children, params }) => {
  const locale = toRouteLocale(params?.locale);
  // Tags of `generateMetadata`, styles and scripts
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } =
    useServerDocumentContext();

  return (
    <html
      lang={getLocaleLang(locale)}
      dir={getHTMLTextDir(locale)}
      data-theme="light"
      suppressHydrationWarning
      {...htmlAttributes}
    >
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
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
};

export default Document;
