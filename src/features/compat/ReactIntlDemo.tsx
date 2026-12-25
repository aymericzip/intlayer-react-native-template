import { FormattedMessage, useIntl } from '@intlayer/react-intl';
import type { FC } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { DemoRow } from '../../components/ui/DemoRow';
import { Text } from '../../components/ui/Text';

/**
 * react-intl code, unchanged: `useIntl()` and `<FormattedMessage>`. The first
 * segment of the id is the key of the dictionary.
 */
export const ReactIntlDemo: FC<{ count: number }> = ({ count }) => {
  const { rows } = useIntlayer('compat-card');
  const intl = useIntl();

  return (
    <View>
      <DemoRow
        api={rows.interpolation}
        call="intl.formatMessage({ id: 'compat-demo.greeting' }, { name: 'Ada' })"
      >
        {intl.formatMessage({ id: 'compat-demo.greeting' }, { name: 'Ada' })}
      </DemoRow>
      <DemoRow
        api={rows.plural}
        call={'<FormattedMessage id="compat-demo.clicks" values={{ count }} />'}
      >
        <FormattedMessage id="compat-demo.clicks" values={{ count }} />
      </DemoRow>
      <DemoRow
        api={rows.richText}
        call={
          '<FormattedMessage id="compat-demo.rich"\n  values={{ bold: (chunks) => <Text>{chunks}</Text> }} />'
        }
      >
        <FormattedMessage
          id="compat-demo.rich"
          values={{
            bold: (chunks) => <Text weight="semibold">{chunks}</Text>,
          }}
        />
      </DemoRow>
    </View>
  );
};
