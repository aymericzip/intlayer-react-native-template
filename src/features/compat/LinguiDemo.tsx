import { Trans, useLingui } from '@intlayer/lingui';
import type { FC } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { DemoRow } from '../../components/ui/DemoRow';
import { Text } from '../../components/ui/Text';

/**
 * Lingui code, unchanged: `useLingui()` and `<Trans id>`, what the `t` and
 * `<Trans>` macros compile to. The first segment of the id is the key of the
 * dictionary.
 */
export const LinguiDemo: FC<{ count: number }> = ({ count }) => {
  const { rows } = useIntlayer('compat-card');
  const { _ } = useLingui();

  return (
    <View>
      <DemoRow
        api={rows.interpolation}
        call="_('compat-demo.greeting', { name: 'Ada' })"
      >
        {_('compat-demo.greeting', { name: 'Ada' })}
      </DemoRow>
      <DemoRow api={rows.plural} call="_('compat-demo.clicks', { count })">
        {_('compat-demo.clicks', { count })}
      </DemoRow>
      <DemoRow
        api={rows.richText}
        call={
          '<Trans id="compat-demo.rich"\n  components={{ bold: <Text /> }} />'
        }
      >
        <Trans
          id="compat-demo.rich"
          components={{ bold: <Text weight="semibold" /> }}
        />
      </DemoRow>
    </View>
  );
};
