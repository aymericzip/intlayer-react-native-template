import type { FC } from 'react';
import { Platform } from 'react-native';
import type { FeatureCardId } from '../components/ui/FeatureCard';
import { AnalyticsDemo } from './analytics/AnalyticsDemo';
import { CollectionsDemo } from './collections/CollectionsDemo';
import { CompatDemo } from './compat/CompatDemo';
import { ContentFilesDemo } from './contentFiles/ContentFilesDemo';
import { DatabaseDemo } from './database/DatabaseDemo';
import { ExperimentsDemo } from './experiments/ExperimentsDemo';
import { FlagsDemo } from './flags/FlagsDemo';
import { FormattingDemo } from './formatting/FormattingDemo';
import { HtmlDemo } from './html/HtmlDemo';
import { LiveDemo } from './live/LiveDemo';
import { LocaleDemo } from './locale/LocaleDemo';
import { MarkdownDemo } from './markdown/MarkdownDemo';
import { ContentNodesDemo } from './nodes/ContentNodesDemo';
import { VariantsDemo } from './variants/VariantsDemo';

/** A card of the page. Its source files are in `cardSources.content.ts`. */
export type FeatureCardDefinition = {
  id: FeatureCardId;
  /** Path of the documentation page on intlayer.org. */
  docsPath: string;
  Demo: FC;
  /** Intlayer Analytics does not run on iOS and Android. */
  isWebOnly?: boolean;
};

const allFeatureCards: readonly FeatureCardDefinition[] = [
  { id: 'locale', docsPath: 'doc/locale-mapper', Demo: LocaleDemo },
  { id: 'nodes', docsPath: 'doc/concept/content', Demo: ContentNodesDemo },
  {
    id: 'markdown',
    docsPath: 'doc/concept/content/markdown',
    Demo: MarkdownDemo,
  },
  { id: 'html', docsPath: 'doc/concept/content/html', Demo: HtmlDemo },
  { id: 'formatting', docsPath: 'doc/formatters', Demo: FormattingDemo },
  { id: 'variants', docsPath: 'doc/concept/variants', Demo: VariantsDemo },
  {
    id: 'collections',
    docsPath: 'doc/concept/collections',
    Demo: CollectionsDemo,
  },
  { id: 'live', docsPath: 'doc/concept/live-sync', Demo: LiveDemo },
  { id: 'flags', docsPath: 'doc/concept/feature-flags', Demo: FlagsDemo },
  {
    id: 'experiments',
    docsPath: 'doc/concept/ab-testing',
    Demo: ExperimentsDemo,
  },
  {
    id: 'analytics',
    docsPath: 'doc/concept/analytics',
    Demo: AnalyticsDemo,
    isWebOnly: true,
  },
  { id: 'database', docsPath: 'doc/concept/database', Demo: DatabaseDemo },
  {
    id: 'contentFiles',
    docsPath: 'doc/concept/content-rules',
    Demo: ContentFilesDemo,
  },
  { id: 'compat', docsPath: 'doc/compatibility', Demo: CompatDemo },
];

/** The cards of the current platform, in the order of the page. */
export const featureCards = allFeatureCards.filter(
  ({ isWebOnly }) => !isWebOnly || Platform.OS === 'web'
);
