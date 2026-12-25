import { openBrowserAsync } from 'expo-web-browser';
import type { ComponentProps, FC } from 'react';
import { Platform } from 'react-native';
import { webProps } from '../../utils/webProps';
import { PressableBox } from './PressableBox';

type ExternalLinkProps = Omit<
  ComponentProps<typeof PressableBox>,
  'onPress' | 'role'
> & { href: string };

/** A new tab on the web, the in-app browser on iOS and Android. */
export const ExternalLink: FC<ExternalLinkProps> = ({ href, ...props }) => (
  <PressableBox
    {...props}
    role="link"
    {...webProps({ href, hrefAttrs: { target: '_blank', rel: 'noopener' } })}
    onPress={
      Platform.OS === 'web' ? undefined : () => void openBrowserAsync(href)
    }
  />
);
