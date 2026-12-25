import { type FC, useState } from 'react';
import { useTracker } from 'react-intlayer/analytics';
import { useFlag, useFlags } from 'react-intlayer/flags';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { Button } from '../../components/ui/Button';
import { InlineCode } from '../../components/ui/CodeBlock';
import { Columns } from '../../components/ui/Columns';
import { Panel } from '../../components/ui/Panel';
import { Text } from '../../components/ui/Text';
import { createStyles } from '../../theme/createStyles';
import { forceFlags, useForcedFlags } from '../flags/forcedFlags';

const ARMS = ['default', 'urgent'] as const;

const useStyles = createStyles((colors) => ({
  demo: { gap: 16 },
  cta: {
    gap: 16,
    padding: 24,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  arms: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  steps: { gap: 12 },
  step: { flexDirection: 'row', gap: 8 },
  stepNumber: { width: 14 },
  stepText: { flex: 1 },
}));

/** A call to action whose copy is A/B tested. */
export const ExperimentsDemo: FC = () => {
  const styles = useStyles();

  useForcedFlags();
  const content = useIntlayer('experiments-card');
  // The `cta-copy` flag picks the variant: no selector here
  const cta = useIntlayer('experiment-cta');
  const arm = useFlag('cta-copy');
  const flagValues = useFlags();
  const { track } = useTracker();
  const [clickCount, setClickCount] = useState(0);

  return (
    <Columns>
      <View style={styles.demo}>
        <View style={styles.cta}>
          <Text size="xs" mono color="neutral">
            {content.yourArm({ arm })}
          </Text>
          <Text size="2xl" weight="medium">
            {cta.headline}
          </Text>
          <Button
            variant="primary"
            onPress={() => {
              track('cta_click');
              setClickCount(clickCount + 1);
            }}
          >
            {cta.label}
          </Button>
          <Text size="xs" color="neutral">
            {content.clicks(clickCount)} ·{' '}
            <InlineCode language="typescript">
              {"track('cta_click')"}
            </InlineCode>
          </Text>
        </View>
        <View style={styles.arms}>
          <Text color="neutral">{content.forceArm}:</Text>
          {ARMS.map((armOption) => (
            <Button
              key={armOption}
              mono
              isActive={armOption === arm}
              onPress={() =>
                forceFlags({ ...flagValues, 'cta-copy': armOption })
              }
            >
              {armOption}
            </Button>
          ))}
        </View>
      </View>

      <Panel title={content.howTitle}>
        <View role="list" style={styles.steps}>
          {content.how.map((step, stepIndex) => (
            <View key={step.value} role="listitem" style={styles.step}>
              <Text color="neutral" style={styles.stepNumber}>
                {stepIndex + 1}.
              </Text>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>
      </Panel>
    </Columns>
  );
};
