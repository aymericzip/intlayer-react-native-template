import type { FC } from 'react';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { ColorName } from '../../theme/colors';
import { useColors } from '../../theme/useColors';

type IconProps = { size?: number; color?: ColorName };

type StrokeIconProps = IconProps & { path: string };

/** An outlined 24 × 24 icon. Decorative: the button around it has the label. */
const StrokeIcon: FC<StrokeIconProps> = ({
  size = 16,
  color = 'foreground',
  path,
}) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={useColors()[color]}
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <Path d={path} />
  </Svg>
);

export const ArrowUpRightIcon: FC<IconProps> = (props) => (
  <StrokeIcon {...props} path="M7 17 17 7M7 7h10v10" />
);

export const ArrowDownIcon: FC<IconProps> = (props) => (
  <StrokeIcon {...props} path="M12 5v14M6 13l6 6 6-6" />
);

export const ChevronDownIcon: FC<IconProps> = (props) => (
  <StrokeIcon {...props} path="m6 9 6 6 6-6" />
);

export const CheckIcon: FC<IconProps> = (props) => (
  <StrokeIcon {...props} path="M20 6 9 17l-5-5" />
);

export const MoonIcon: FC<IconProps> = (props) => (
  <StrokeIcon {...props} path="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
);

export const SunIcon: FC<IconProps> = (props) => (
  <StrokeIcon
    {...props}
    path="M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
  />
);

export const GlobeIcon: FC<IconProps> = (props) => (
  <StrokeIcon
    {...props}
    path="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"
  />
);

export const InfoIcon: FC<IconProps> = (props) => (
  <StrokeIcon
    {...props}
    path="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 16v-4M12 8h.01"
  />
);

/** The Intlayer mark: three bars, as on intlayer.org. */
export const IntlayerMark: FC<IconProps> = ({
  size = 18,
  color = 'foreground',
}) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 480 448"
    fill={useColors()[color]}
    aria-hidden
  >
    <Rect x="5" y="1" width="335" height="90" rx="45" />
    <Rect x="5" y="176" width="470" height="90" rx="45" />
    <Rect x="5" y="349" width="270" height="90" rx="45" />
  </Svg>
);

/** The React mark, which React Native shares. */
export const ReactMark: FC<IconProps> = ({ size = 16, color = 'accent' }) => {
  const markColor = useColors()[color];

  return (
    <Svg
      width={size}
      height={size}
      viewBox="-11.5 -10.232 23 20.463"
      aria-hidden
    >
      <Circle r="2.05" fill={markColor} />
      <G fill="none" stroke={markColor} strokeWidth={1}>
        <Ellipse rx="11" ry="4.2" />
        <Ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <Ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </G>
    </Svg>
  );
};
