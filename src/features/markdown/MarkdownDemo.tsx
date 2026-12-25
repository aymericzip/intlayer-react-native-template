import { type FC, isValidElement, type ReactNode, useState } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import {
  MarkdownProvider,
  MarkdownRenderer,
} from 'react-native-intlayer/markdown';
import { Callout } from '../../components/markdown/Callout';
import {
  Blocks,
  RichTextLink,
  richTextComponents,
} from '../../components/markdown/richText';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { Columns } from '../../components/ui/Columns';
import { Heading } from '../../components/ui/Heading';
import { Panel } from '../../components/ui/Panel';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { TabPanel } from '../../components/ui/TabPanel';
import { Text } from '../../components/ui/Text';
import { TextField } from '../../components/ui/TextField';
import { createStyles } from '../../theme/createStyles';

const RENDERING_MODES = [
  'auto',
  'provider',
  'use',
  'raw',
  'renderer',
  'metadata',
] as const;

type RenderingMode = (typeof RENDERING_MODES)[number];

/** Code of each mode, shown above its output. */
const MODE_SNIPPETS: Record<RenderingMode, string> = {
  auto: '{content.article}',
  provider:
    '<MarkdownProvider components={{ ...richText, h2, a, Callout }}>\n  {content.article}\n</MarkdownProvider>',
  use: '{content.article.use({ h2, blockquote })}',
  raw: '{content.article.value}',
  renderer: '<MarkdownRenderer>{markdown}</MarkdownRenderer>',
  metadata: '{content.article.metadata.title}',
};

const useStyles = createStyles((colors) => ({
  demo: { gap: 16 },
  quote: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.accentSoft,
  },
}));

type MarkdownComponentProps = { children?: ReactNode };

const AccentHeading: FC<MarkdownComponentProps> = ({ children }) => (
  <Heading level={3} size="xl" color="accent">
    {children}
  </Heading>
);

const MonoHeading: FC<MarkdownComponentProps> = ({ children }) => (
  <Heading level={3} size="lg" mono color="accent">
    {children}
  </Heading>
);

const FilledQuote: FC<MarkdownComponentProps> = ({ children }) => (
  <View style={useStyles().quote}>
    <Blocks>{children}</Blocks>
  </View>
);

/** Components of a nested provider: they replace the ones of the app root. */
const providerComponents = {
  ...richTextComponents,
  h2: AccentHeading,
  a: RichTextLink,
  Callout,
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

/** Shows a front matter value: a node as is, anything else as text. */
const toReactNode = (value: unknown): ReactNode =>
  isValidElement(value) ||
  typeof value === 'string' ||
  typeof value === 'number'
    ? value
    : JSON.stringify(value);

/** Renders the same Markdown node in every mode. */
export const MarkdownDemo: FC = () => {
  const styles = useStyles();
  const content = useIntlayer('markdown-card');
  const [mode, setMode] = useState<RenderingMode>('auto');
  const [markdown, setMarkdown] = useState<string>(
    content.rendererSample.value
  );
  const article = content.article;

  const renderOutput = (renderingMode: RenderingMode): ReactNode => {
    switch (renderingMode) {
      case 'auto':
        return article;
      case 'provider':
        return (
          <MarkdownProvider components={providerComponents}>
            {article}
          </MarkdownProvider>
        );
      case 'use':
        return article.use({ h2: MonoHeading, blockquote: FilledQuote });
      case 'raw':
        return <CodeBlock code={article.value} language="markdown" />;
      case 'renderer':
        return (
          <Columns>
            <TextField
              isCode
              aria-label={content.modes.renderer.label.value}
              value={markdown}
              onChangeText={setMarkdown}
            />
            <MarkdownRenderer>{markdown}</MarkdownRenderer>
          </Columns>
        );
      case 'metadata':
        return Object.entries(
          isRecord(article.metadata) ? article.metadata : {}
        ).map(([field, value]) => (
          <Text key={field}>
            <Text size="xs" mono color="neutral">
              metadata.{field}
            </Text>
            {'  '}
            {toReactNode(value)}
          </Text>
        ));
    }
  };

  return (
    <View style={styles.demo}>
      <SegmentedControl
        label={content.modeLabel.value}
        value={mode}
        onChange={setMode}
        options={RENDERING_MODES.map((renderingMode) => ({
          value: renderingMode,
          label: content.modes[renderingMode].label,
        }))}
      />
      {RENDERING_MODES.map((renderingMode) => (
        <TabPanel
          key={renderingMode}
          isActive={renderingMode === mode}
          style={styles.demo}
        >
          <Text color="neutral">
            {content.modes[renderingMode].description}
          </Text>
          <CodeBlock code={MODE_SNIPPETS[renderingMode]} isFramed />
          <Panel>{renderOutput(renderingMode)}</Panel>
        </TabPanel>
      ))}
    </View>
  );
};
