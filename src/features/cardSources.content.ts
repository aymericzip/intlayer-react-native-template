import { type Dictionary, file, Locales } from 'intlayer';

/**
 * Source files shown in the Code tab of each card. `file()` embeds them when
 * the dictionaries are built: Metro has no import for the text of a file.
 */
const cardSourcesContent = {
  key: 'card-sources',
  // One copy for every language: the other locales fall back to this one
  locale: Locales.ENGLISH,

  content: {
    locale: [
      { name: 'LocaleDemo.tsx', code: file('./locale/LocaleDemo.tsx') },
      { name: 'app/_layout.tsx', code: file('../app/_layout.tsx') },
      { name: 'useAppLocale.ts', code: file('../utils/useAppLocale.ts') },
      {
        name: 'useAppLocale.web.ts',
        code: file('../utils/useAppLocale.web.ts'),
      },
    ],
    nodes: [
      {
        name: 'contentNodes.content.ts',
        code: file('./nodes/contentNodes.content.ts'),
      },
      {
        name: 'ContentNodesDemo.tsx',
        code: file('./nodes/ContentNodesDemo.tsx'),
      },
    ],
    markdown: [
      {
        name: 'markdownCard.content.ts',
        code: file('./markdown/markdownCard.content.ts'),
      },
      { name: 'MarkdownDemo.tsx', code: file('./markdown/MarkdownDemo.tsx') },
      {
        name: 'richText.tsx',
        code: file('../components/markdown/richText.tsx'),
      },
    ],
    html: [
      { name: 'htmlCard.content.ts', code: file('./html/htmlCard.content.ts') },
      { name: 'HtmlDemo.tsx', code: file('./html/HtmlDemo.tsx') },
    ],
    formatting: [
      {
        name: 'FormattingDemo.tsx',
        code: file('./formatting/FormattingDemo.tsx'),
      },
      { name: 'polyfills.ts', code: file('../polyfills.ts') },
    ],
    variants: [
      { name: 'hero.content.ts', code: file('./variants/hero.content.ts') },
      {
        name: 'hero.promo.content.ts',
        code: file('./variants/hero.promo.content.ts'),
      },
      {
        name: 'product.headphones.content.ts',
        code: file('./variants/product.headphones.content.ts'),
      },
      { name: 'VariantsDemo.tsx', code: file('./variants/VariantsDemo.tsx') },
    ],
    collections: [
      {
        name: 'changelog.v3-0.content.ts',
        code: file('./collections/changelog.v3-0.content.ts'),
      },
      {
        name: 'CollectionsDemo.tsx',
        code: file('./collections/CollectionsDemo.tsx'),
      },
    ],
    live: [
      {
        name: 'liveDemo.content.ts',
        code: file('./live/liveDemo.content.ts'),
      },
      { name: 'LiveDemo.tsx', code: file('./live/LiveDemo.tsx') },
    ],
    flags: [
      { name: 'FlagsDemo.tsx', code: file('./flags/FlagsDemo.tsx') },
      { name: 'intlayer.config.ts', code: file('../../intlayer.config.ts') },
    ],
    experiments: [
      {
        name: 'experimentCta.urgent.content.ts',
        code: file('./experiments/experimentCta.urgent.content.ts'),
      },
      {
        name: 'ExperimentsDemo.tsx',
        code: file('./experiments/ExperimentsDemo.tsx'),
      },
    ],
    analytics: [
      {
        name: 'AnalyticsDemo.tsx',
        code: file('./analytics/AnalyticsDemo.tsx'),
      },
    ],
    database: [
      { name: 'reads.ts', code: file('./database/reads.ts') },
      { name: 'DatabaseDemo.tsx', code: file('./database/DatabaseDemo.tsx') },
      { name: 'intlayer.config.ts', code: file('../../intlayer.config.ts') },
    ],
    contentFiles: [
      {
        name: 'perLocale.fr.content.ts',
        code: file('./contentFiles/perLocale.fr.content.ts'),
      },
      {
        name: 'guide.en.content.md',
        code: file('./contentFiles/guide.en.content.md'),
      },
      {
        name: 'schemaProfile.content.ts',
        code: file('./contentFiles/schemaProfile.content.ts'),
      },
      {
        name: 'ContentFilesDemo.tsx',
        code: file('./contentFiles/ContentFilesDemo.tsx'),
      },
    ],
    compat: [
      {
        name: 'ReactI18nextDemo.tsx',
        code: file('./compat/ReactI18nextDemo.tsx'),
      },
      {
        name: 'compatDemoI18next.content.ts',
        code: file('./compat/compatDemoI18next.content.ts'),
      },
      { name: 'ReactIntlDemo.tsx', code: file('./compat/ReactIntlDemo.tsx') },
      { name: 'UseIntlDemo.tsx', code: file('./compat/UseIntlDemo.tsx') },
      { name: 'LinguiDemo.tsx', code: file('./compat/LinguiDemo.tsx') },
      {
        name: 'compatDemo.content.ts',
        code: file('./compat/compatDemo.content.ts'),
      },
    ],
  },
} satisfies Dictionary;

export default cardSourcesContent;
