import type { FC, ReactNode } from 'react';
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

/** React Native Web adds `hovered` to the state of a `Pressable`. */
type InteractionState = { pressed: boolean; hovered?: boolean };

type PressableBoxProps = Omit<PressableProps, 'style' | 'children'> & {
  style?: StyleProp<ViewStyle>;
  /** Added under the mouse pointer, on the web. */
  hoverStyle?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** A `Pressable` with a hover style, dimmed while pressed. */
export const PressableBox: FC<PressableBoxProps> = ({
  style,
  hoverStyle,
  disabled,
  ...props
}) => (
  <Pressable
    role="button"
    disabled={disabled}
    style={({ pressed, hovered }: InteractionState) => [
      style,
      hovered && !disabled && hoverStyle,
      pressed && { opacity: 0.7 },
      disabled && { opacity: 0.4 },
    ]}
    {...props}
  />
);
