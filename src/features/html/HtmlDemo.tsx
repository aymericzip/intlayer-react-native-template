import { type FC, type ReactNode, useState } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { HTMLProvider, HTMLRenderer } from 'react-native-intlayer/html';
import { richTextComponents } from '../../components/markdown/richText';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { Columns } from '../../components/ui/Columns';
import { Panel } from '../../components/ui/Panel';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { TabPanel } from '../../components/ui/TabPanel';
import { Text } from '../../components/ui/Text';
import { TextField } from '../../components/ui/TextField';
import { createStyles } from '../../theme/createStyles';

const RENDERING_MODES = ['auto', 'provider', 'use', 'raw', 'renderer'] as const;

type RenderingMode = (typeof RENDERING_MODES)[number];

const MODE_SNIPPETS: Record<RenderingMode, string> = {
  auto: '{content.notice}',
  provider:
    '<HTMLProvider components={{ ...richText, Badge, PlanLink }}>\n  {content.notice}\n</HTMLProvider>',
  use: '{content.notice.use({ strong, Badge })}',
  raw: '{content.notice.value}',
  renderer: '<HTMLRenderer>{html}</HTMLRenderer>',
};

const useStyles = createStyles((colors) => ({
  demo: { gap: 16 },
  badge: { backgroundColor: colors.accentSoft },
  highlight: { backgroundColor: colors.warningSoft },
  link: { textDecorationLine: 'underline' },
}));

type HTMLComponentProps = { children?: ReactNode };

const Badge: FC<HTMLComponentProps> = ({ children }) => (
  <Text size="xs" mono color="accent" style={useStyles().badge}>
    {` ${String(children)} `}
  </Text>
);

/** Renders a link to a plan. Its `plan` prop comes from the HTML attribute. */
const PlanLink: FC<HTMLComponentProps & { plan?: string }> = ({
  plan,
  children,
}) => (
  <Text
    weight="medium"
    color="accent"
    style={useStyles().link}
    aria-label={plan}
  >
    {children} →
  </Text>
);

const Highlight: FC<HTMLComponentProps> = ({ children }) => (
  <Text weight="medium" style={useStyles().highlight}>
    {children}
  </Text>
);

const QuietBadge: FC<HTMLComponentProps> = ({ children }) => (
  <Text size="xs" mono color="neutral">
    [{children}]
  </Text>
);

const providerComponents = { ...richTextComponents, Badge, PlanLink };

const SAMPLE_HTML =
  '<h3>Hello <Badge>beta</Badge></h3>\n<p>Edit this <strong>HTML</strong>.</p>\n<ul><li>One</li><li>Two</li></ul>';

/** Renders the same HTML node in every mode. */
export const HtmlDemo: FC = () => {
  const styles = useStyles();
  const content = useIntlayer('html-card');
  const [mode, setMode] = useState<RenderingMode>('auto');
  const [htmlSource, setHtmlSource] = useState(SAMPLE_HTML);
  const notice = content.notice;

  const renderOutput = (renderingMode: RenderingMode): ReactNode => {
    switch (renderingMode) {
      case 'auto':
        return notice;
      case 'provider':
        return (
          <HTMLProvider components={providerComponents}>{notice}</HTMLProvider>
        );
      case 'use':
        return notice.use({ strong: Highlight, Badge: QuietBadge });
      case 'raw':
        return <CodeBlock code={notice.value} language="html" />;
      case 'renderer':
        return (
          <Columns>
            <TextField
              isCode
              aria-label={content.modes.renderer.label.value}
              value={htmlSource}
              onChangeText={setHtmlSource}
            />
            <HTMLProvider components={providerComponents}>
              {/* The `div` puts the text typed outside a tag in a `Text` */}
              <HTMLRenderer>{`<div>${htmlSource}</div>`}</HTMLRenderer>
            </HTMLProvider>
          </Columns>
        );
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
