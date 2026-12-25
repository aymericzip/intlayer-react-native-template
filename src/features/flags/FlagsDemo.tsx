import type { FC } from 'react';
import {
  type FlagRegistryValues,
  type FlagValueOf,
  useFlag,
  useFlags,
} from 'react-intlayer/flags';
import { View, type ViewStyle } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { Button } from '../../components/ui/Button';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { Columns } from '../../components/ui/Columns';
import { Panel } from '../../components/ui/Panel';
import { Text } from '../../components/ui/Text';
import { createStyles } from '../../theme/createStyles';
import { forceFlags, resetForcedFlags, useForcedFlags } from './forcedFlags';

/** Values each flag can take, as declared in `intlayer.config.ts`. */
const FLAG_OPTIONS: {
  [Key in keyof FlagRegistryValues]: readonly FlagRegistryValues[Key][];
} = {
  'new-checkout': [false, true],
  'card-accent': ['framework', 'emerald', 'amber'],
  'cta-copy': ['default', 'urgent'],
};

const useStyles = createStyles((colors) => ({
  checkout: { gap: 12, padding: 24, borderWidth: 1, borderRadius: 12 },
  flags: { gap: 12, marginVertical: 12 },
  flag: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  flagKey: { width: 110 },
  framework: {
    borderColor: colors.accentBorder,
    backgroundColor: colors.accentSoft,
  },
  emerald: {
    borderColor: colors.success,
    backgroundColor: colors.successSoft,
  },
  amber: {
    borderColor: colors.warning,
    backgroundColor: colors.warningSoft,
  },
}));

/** Reads typed flags with `useFlag`, and forces their values. */
export const FlagsDemo: FC = () => {
  const styles = useStyles();
  const { checkout, valuesTitle, forceDescription, reset } =
    useIntlayer('flags-card');

  useForcedFlags();
  const isNewCheckout = useFlag('new-checkout'); // boolean
  const cardAccent = useFlag('card-accent'); // 'framework' | 'emerald' | 'amber'
  const flagValues = useFlags();

  const accentStyles: Record<FlagValueOf<'card-accent'>, ViewStyle> = {
    framework: styles.framework,
    emerald: styles.emerald,
    amber: styles.amber,
  };

  return (
    <Columns>
      <View style={[styles.checkout, accentStyles[cardAccent]]}>
        <CodeBlock
          code={`useFlag('new-checkout') // ${isNewCheckout}\nuseFlag('card-accent')  // '${cardAccent}'`}
        />
        <View>
          <Text size="lg" weight="medium">
            {isNewCheckout ? checkout.newTitle : checkout.classicTitle}
          </Text>
          <Text color="neutral">
            {isNewCheckout
              ? checkout.newDescription
              : checkout.classicDescription}
          </Text>
        </View>
        <Button variant="primary">{checkout.pay}</Button>
      </View>

      <Panel title={valuesTitle}>
        <Text color="neutral">{forceDescription}</Text>
        <View style={styles.flags}>
          {Object.entries(FLAG_OPTIONS).map(([flagKey, options]) => (
            <View key={flagKey} style={styles.flag}>
              <Text size="xs" mono style={styles.flagKey}>
                {flagKey}
              </Text>
              {options.map((option) => (
                <Button
                  key={String(option)}
                  mono
                  isActive={
                    flagValues[flagKey as keyof FlagRegistryValues] === option
                  }
                  onPress={() =>
                    forceFlags({ ...flagValues, [flagKey]: option })
                  }
                >
                  {String(option)}
                </Button>
              ))}
            </View>
          ))}
        </View>
        <Button onPress={resetForcedFlags}>{reset}</Button>
      </Panel>
    </Columns>
  );
};
