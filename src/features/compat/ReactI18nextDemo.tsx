import { Trans, useTranslation } from '@intlayer/react-i18next';
import type { FC } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { DemoRow } from '../../components/ui/DemoRow';
import { Text } from '../../components/ui/Text';

/**
 * react-i18next code, unchanged: `useTranslation()` and `<Trans>`. The
 * namespace is the key of the dictionary, and the locale is Intlayer's.
 */
export const ReactI18nextDemo: FC<{ count: number }> = ({ count }) => {
  const { rows } = useIntlayer('compat-card');
  const { t } = useTranslation('compat-demo-i18next');

  return (
    <View>
      <DemoRow api={rows.interpolation} call="t('greeting', { name: 'Ada' })">
        {t('greeting', { name: 'Ada' })}
      </DemoRow>
      <DemoRow api={rows.plural} call="t('clicks', { count })">
        {t('clicks', { count })}
      </DemoRow>
      <DemoRow
        api={rows.richText}
        call={
          '<Trans t={t} i18nKey="rich"\n  components={{ bold: <Text /> }} />'
        }
      >
        <Trans
          t={t}
          i18nKey="rich"
          components={{ bold: <Text weight="semibold" /> }}
        />
      </DemoRow>
    </View>
  );
};
