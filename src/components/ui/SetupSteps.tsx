import type { FC, ReactNode } from 'react';
import { View } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { CodeBlock } from './CodeBlock';
import type { CodeLanguage } from './highlighter';
import { Text } from './Text';

/** One step of a setup: what to do, and the code or command it takes. */
export type SetupStep = {
  /** Stable key of the step, such as `install`. */
  id: string;
  label: ReactNode;
  code?: string;
  language?: CodeLanguage;
};

const useStyles = createStyles(() => ({
  steps: { gap: 16 },
  step: { flexDirection: 'row', gap: 8 },
  number: { width: 20, lineHeight: 22 },
  body: { flex: 1, gap: 8 },
}));

/** Numbered setup steps, each with its highlighted code. */
export const SetupSteps: FC<{ steps: readonly SetupStep[] }> = ({ steps }) => {
  const styles = useStyles();

  return (
    <View role="list" style={styles.steps}>
      {steps.map(({ id, label, code, language }, stepIndex) => (
        <View key={id} role="listitem" style={styles.step}>
          <Text size="xs" mono color="neutral" style={styles.number}>
            {stepIndex + 1}
          </Text>
          <View style={styles.body}>
            <Text>{label}</Text>
            {code && <CodeBlock code={code} language={language} isFramed />}
          </View>
        </View>
      ))}
    </View>
  );
};
