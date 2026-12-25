import type { ComponentProps, FC } from 'react';
import { webProps } from '../../utils/webProps';
import { Text } from './Text';

type HeadingProps = ComponentProps<typeof Text> & {
  /** On the web, the tag: 1 renders an `<h1>`. */
  level: 1 | 2 | 3 | 4;
};

/** A title, announced as such by screen readers. */
export const Heading: FC<HeadingProps> = ({ level, ...props }) => (
  <Text
    role="heading"
    weight="medium"
    {...webProps({ 'aria-level': level })}
    {...props}
  />
);
