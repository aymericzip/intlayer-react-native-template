import { openBrowserAsync } from 'expo-web-browser';
import { Children, type FC, type ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { italicFont } from '../../theme/fonts';
import { webProps } from '../../utils/webProps';
import { Heading } from '../ui/Heading';
import { Text } from '../ui/Text';

type RichTextProps = { children?: ReactNode };

const useStyles = createStyles((colors) => ({
  blocks: { gap: 8 },
  list: { gap: 4 },
  item: { flexDirection: 'row', gap: 8 },
  itemBody: { flex: 1, minWidth: 0 },
  quote: {
    paddingStart: 12,
    borderStartWidth: 2,
    borderColor: colors.border,
  },
  link: { textDecorationLine: 'underline' },
  code: { backgroundColor: colors.foregroundSoft },
}));

const isInline = (node: ReactNode): boolean =>
  typeof node === 'string' ||
  typeof node === 'number' ||
  (typeof node === 'object' &&
    node !== null &&
    'type' in node &&
    INLINE_COMPONENTS.has(node.type));

/**
 * Children of a block. React Native only accepts strings inside a `Text`, so
 * each run of inline nodes gets one, and the blank lines between two blocks
 * are dropped.
 */
export const Blocks: FC<RichTextProps> = ({ children }) => {
  const blocks: ReactNode[] = [];
  let inlineRun: ReactNode[] = [];

  const closeInlineRun = () => {
    const isBlank = inlineRun.every(
      (node) => typeof node === 'string' && node.trim() === ''
    );

    if (!isBlank) blocks.push(<Text key={blocks.length}>{inlineRun}</Text>);
    inlineRun = [];
  };

  for (const child of Children.toArray(children)) {
    if (isInline(child)) {
      inlineRun.push(child);
    } else {
      closeInlineRun();
      blocks.push(child);
    }
  }
  closeInlineRun();

  return blocks;
};

const BlockGroup: FC<RichTextProps> = ({ children }) => (
  <View style={useStyles().blocks}>
    <Blocks>{children}</Blocks>
  </View>
);

const Paragraph: FC<RichTextProps> = ({ children }) => <Text>{children}</Text>;

const createHeading =
  (level: 1 | 2 | 3 | 4, size: 'base' | 'lg' | '2xl'): FC<RichTextProps> =>
  ({ children }) => (
    <Heading level={level} size={size}>
      {children}
    </Heading>
  );

/** List of a Markdown or HTML node: a bullet or a number before each item. */
const createList =
  (isOrdered: boolean): FC<RichTextProps> =>
  ({ children }) => {
    const styles = useStyles();

    return (
      <View role="list" style={styles.list}>
        {Children.toArray(children)
          .filter((child) => typeof child !== 'string')
          .map((item, itemIndex) => (
            // Items never move: their position identifies them
            <View key={itemIndex} role="listitem" style={styles.item}>
              <Text color="neutral">
                {isOrdered ? `${itemIndex + 1}.` : '·'}
              </Text>
              <View style={styles.itemBody}>{item}</View>
            </View>
          ))}
      </View>
    );
  };

const Quote: FC<RichTextProps> = ({ children }) => (
  <View style={useStyles().quote}>
    <Blocks>{children}</Blocks>
  </View>
);

const Strong: FC<RichTextProps> = ({ children }) => (
  <Text weight="medium">{children}</Text>
);

const Emphasis: FC<RichTextProps> = ({ children }) => (
  <Text style={italicFont}>{children}</Text>
);

const Code: FC<RichTextProps> = ({ children }) => (
  <Text mono size="xs" style={useStyles().code}>
    {children}
  </Text>
);

const Span: FC<RichTextProps> = ({ children }) => <Text>{children}</Text>;

export const RichTextLink: FC<RichTextProps & { href?: string }> = ({
  href,
  children,
}) => (
  <Text
    role="link"
    color="accent"
    style={useStyles().link}
    {...webProps({ href, hrefAttrs: { target: '_blank', rel: 'noopener' } })}
    onPress={
      Platform.OS === 'web' || !href
        ? undefined
        : () => void openBrowserAsync(href)
    }
  >
    {children}
  </Text>
);

/**
 * React Native components of the tags Markdown and HTML nodes render. iOS and
 * Android have no `<p>` or `<strong>`: without them, a node cannot render.
 */
export const richTextComponents = {
  div: BlockGroup,
  p: Paragraph,
  h1: createHeading(3, '2xl'),
  h2: createHeading(3, 'lg'),
  h3: createHeading(4, 'base'),
  ul: createList(false),
  ol: createList(true),
  li: Blocks,
  blockquote: Quote,
  strong: Strong,
  em: Emphasis,
  code: Code,
  span: Span,
  a: RichTextLink,
};

const INLINE_COMPONENTS = new Set<unknown>([
  Strong,
  Emphasis,
  Code,
  Span,
  RichTextLink,
  Text,
]);
