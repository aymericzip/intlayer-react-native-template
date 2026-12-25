import type { FC, ReactNode } from 'react';
import type { ColorName } from '../../theme/colors';
import { createStyles } from '../../theme/createStyles';
import { PressableBox } from './PressableBox';
import { Text } from './Text';

type ButtonVariant = 'primary' | 'outline';

const useStyles = createStyles((colors) => ({
  button: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderWidth: 1,
    borderRadius: 8,
  },
  primary: {
    borderColor: colors.foreground,
    backgroundColor: colors.foreground,
  },
  outline: { borderColor: colors.border },
  active: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  primaryHover: { opacity: 0.85 },
  outlineHover: { backgroundColor: colors.cardHover },
}));

type ButtonProps = {
  variant?: ButtonVariant;
  /** Marks the selected option of a group. */
  isActive?: boolean;
  mono?: boolean;
  onPress?: () => void;
  children: ReactNode;
};

/** A small button of a demo. */
export const Button: FC<ButtonProps> = ({
  variant = 'outline',
  isActive = false,
  mono,
  onPress,
  children,
}) => {
  const styles = useStyles();
  const isPrimary = variant === 'primary';
  const textColor: ColorName = isPrimary
    ? 'background'
    : isActive
      ? 'accent'
      : 'foreground';

  return (
    <PressableBox
      onPress={onPress}
      aria-selected={isActive || undefined}
      style={[
        styles.button,
        isPrimary ? styles.primary : styles.outline,
        isActive && styles.active,
      ]}
      hoverStyle={
        isPrimary ? styles.primaryHover : !isActive && styles.outlineHover
      }
    >
      <Text size="xs" weight="medium" mono={mono} color={textColor}>
        {children}
      </Text>
    </PressableBox>
  );
};
