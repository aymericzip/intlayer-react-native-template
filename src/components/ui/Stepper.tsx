import type { FC } from 'react';
import { View } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { PressableBox } from './PressableBox';
import { Text } from './Text';

const useStyles = createStyles((colors) => ({
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    padding: 4,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 28,
    borderRadius: 6,
  },
  buttonHover: { backgroundColor: colors.foregroundSoft },
  value: { minWidth: 28, textAlign: 'center' },
}));

type StepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  decrementLabel: string;
  incrementLabel: string;
};

/** A number with a minus and a plus button. */
export const Stepper: FC<StepperProps> = ({
  value,
  onChange,
  min = 0,
  max = Number.POSITIVE_INFINITY,
  decrementLabel,
  incrementLabel,
}) => {
  const styles = useStyles();

  return (
    <View style={styles.stepper}>
      <PressableBox
        aria-label={decrementLabel}
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
        style={styles.button}
        hoverStyle={styles.buttonHover}
      >
        <Text color="neutral">−</Text>
      </PressableBox>
      <Text mono aria-live="polite" style={styles.value}>
        {value}
      </Text>
      <PressableBox
        aria-label={incrementLabel}
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
        style={styles.button}
        hoverStyle={styles.buttonHover}
      >
        <Text color="neutral">+</Text>
      </PressableBox>
    </View>
  );
};
