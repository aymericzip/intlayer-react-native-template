import { type FC, Fragment, useMemo } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { useColors } from '../../theme/useColors';
import { webProps } from '../../utils/webProps';
import {
  type CodeLanguage,
  type CodeToken,
  highlightCode,
} from './highlighter';
import { useIsPanelActive } from './TabPanel';
import { Text } from './Text';

const useStyles = createStyles((colors) => ({
  // Code reads left to right, on Arabic and Hebrew pages too
  block: { direction: 'ltr' },
  framed: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  line: { writingDirection: 'ltr' },
  inline: { backgroundColor: colors.foregroundSoft, writingDirection: 'ltr' },
}));

const Tokens: FC<{ line: CodeToken[] }> = ({ line }) => {
  const colors = useColors();

  return line.map(({ text, color }, tokenIndex) =>
    color ? (
      // Tokens never move: the code and the index identify them
      <Text key={tokenIndex} style={{ color: colors[color] }}>
        {text}
      </Text>
    ) : (
      text
    )
  );
};

/** Highlighted lines, or plain ones while the block is in a hidden tab. */
const useCodeLines = (code: string, language: CodeLanguage): CodeToken[][] => {
  const isPanelActive = useIsPanelActive();
  const shownLanguage = isPanelActive ? language : 'plain';

  return useMemo(
    () => highlightCode(code, shownLanguage),
    [code, shownLanguage]
  );
};

type CodeBlockProps = {
  code: string;
  language?: CodeLanguage;
  /** Draws a border around the code. */
  isFramed?: boolean;
  /** Style of one line, such as a highlight on the current locale. */
  getLineStyle?: (lineIndex: number) => StyleProp<ViewStyle>;
};

/** Code in the GitHub colors. Long lines wrap. */
export const CodeBlock: FC<CodeBlockProps> = ({
  code,
  language = 'typescript',
  isFramed = false,
  getLineStyle,
}) => {
  const styles = useStyles();
  const lines = useCodeLines(code, language);

  return (
    <View
      {...webProps({ dir: 'ltr' })}
      style={[styles.block, isFramed && styles.framed]}
    >
      {getLineStyle ? (
        lines.map((line, lineIndex) => (
          <View key={lineIndex} style={getLineStyle(lineIndex)}>
            <Text
              size="xs"
              mono
              style={styles.line}
              {...webProps({ dir: 'ltr' })}
            >
              {line.length > 0 ? <Tokens line={line} /> : ' '}
            </Text>
          </View>
        ))
      ) : (
        // A single text: a file has hundreds of lines
        <Text size="xs" mono style={styles.line} {...webProps({ dir: 'ltr' })}>
          {lines.map((line, lineIndex) => (
            <Fragment key={lineIndex}>
              {lineIndex > 0 && '\n'}
              <Tokens line={line} />
            </Fragment>
          ))}
        </Text>
      )}
    </View>
  );
};

/** Code inside a text: a command, a file name or a URL. */
export const InlineCode: FC<{ children: string; language?: CodeLanguage }> = ({
  children,
  language = 'plain',
}) => {
  const styles = useStyles();
  const [line = []] = useCodeLines(children, language);

  return (
    <Text mono size="xs" style={styles.inline} {...webProps({ dir: 'ltr' })}>
      <Tokens line={line} />
    </Text>
  );
};
