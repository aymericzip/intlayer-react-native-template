import type { ReactNode } from 'react';
import { View } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { PressableBox } from './PressableBox';
import { Text } from './Text';

/** One choice of a {@link SegmentedControl}. */
export type SegmentedOption<Value extends string> = {
  value: Value;
  label: ReactNode;
};

type SegmentedControlProps<Value extends string> = {
  /** Accessible name of the group. */
  label: string;
  options: readonly SegmentedOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
};

const useStyles = createStyles((colors) => ({
  group: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignSelf: 'flex-start',
    maxWidth: '100%',
    gap: 4,
    padding: 4,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  option: {
    justifyContent: 'center',
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  activeOption: { backgroundColor: colors.foregroundSoft },
}));

/** A row of mutually exclusive toggle buttons. */
export const SegmentedControl = <Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) => {
  const styles = useStyles();

  return (
    <View role="tablist" aria-label={label} style={styles.group}>
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <PressableBox
            key={option.value}
            role="tab"
            aria-selected={isActive}
            onPress={() => onChange(option.value)}
            style={[styles.option, isActive && styles.activeOption]}
          >
            <Text
              size="xs"
              weight="medium"
              color={isActive ? 'foreground' : 'neutral'}
            >
              {option.label}
            </Text>
          </PressableBox>
        );
      })}
    </View>
  );
};
