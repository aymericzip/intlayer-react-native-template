import { type FC, type ReactNode, useState } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { CodeBlock, InlineCode } from '../../components/ui/CodeBlock';
import { Notice } from '../../components/ui/Notice';
import { Panel } from '../../components/ui/Panel';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { Stepper } from '../../components/ui/Stepper';
import { TabPanel } from '../../components/ui/TabPanel';
import { Text } from '../../components/ui/Text';
import { createStyles } from '../../theme/createStyles';
import { LinguiDemo } from './LinguiDemo';
import { ReactI18nextDemo } from './ReactI18nextDemo';
import { ReactIntlDemo } from './ReactIntlDemo';
import { UseIntlDemo } from './UseIntlDemo';

const ADAPTERS = ['reactI18next', 'reactIntl', 'useIntl', 'lingui'] as const;

type Adapter = (typeof ADAPTERS)[number];

type AdapterSetup = {
  /** Name of the original library, shown in the switch. */
  library: string;
  Demo: FC<{ count: number }>;
  /** The import that changes when an app moves to the adapter. */
  importCode: string;
  /** Content file holding the messages. */
  messagesFile: string;
};

const ADAPTER_SETUPS: Record<Adapter, AdapterSetup> = {
  reactI18next: {
    library: 'react-i18next',
    Demo: ReactI18nextDemo,
    importCode:
      "// import { Trans, useTranslation } from 'react-i18next';\nimport { Trans, useTranslation } from '@intlayer/react-i18next';",
    messagesFile: 'compatDemoI18next.content.ts',
  },
  reactIntl: {
    library: 'react-intl',
    Demo: ReactIntlDemo,
    importCode:
      "// import { FormattedMessage, useIntl } from 'react-intl';\nimport { FormattedMessage, useIntl } from '@intlayer/react-intl';",
    messagesFile: 'compatDemo.content.ts',
  },
  useIntl: {
    library: 'use-intl',
    Demo: UseIntlDemo,
    importCode:
      "// import { useTranslations } from 'use-intl';\nimport { useTranslations } from '@intlayer/use-intl';",
    messagesFile: 'compatDemo.content.ts',
  },
  lingui: {
    library: 'Lingui',
    Demo: LinguiDemo,
    importCode:
      "// import { Trans, useLingui } from '@lingui/react';\nimport { Trans, useLingui } from '@intlayer/lingui';",
    messagesFile: 'compatDemo.content.ts',
  },
};

const useStyles = createStyles(() => ({
  demo: { gap: 20 },
  controls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 8 },
}));

/**
 * The same messages read through four i18n libraries, with their own API.
 * The adapters follow the Intlayer locale, so the language switch of the
 * page translates every tab.
 */
export const CompatDemo: FC = () => {
  const styles = useStyles();
  const content = useIntlayer('compat-card');
  const [adapter, setAdapter] = useState<Adapter>('reactI18next');
  const [count, setCount] = useState(0);

  const descriptions: Record<Adapter, ReactNode> = content.libraries;

  return (
    <View style={styles.demo}>
      <View style={styles.controls}>
        <SegmentedControl
          label={content.libraryLabel.value}
          value={adapter}
          onChange={setAdapter}
          options={ADAPTERS.map((adapterName) => ({
            value: adapterName,
            label: ADAPTER_SETUPS[adapterName].library,
          }))}
        />
        <View style={styles.counter}>
          <Text color="neutral">{content.counter.label}</Text>
          <Stepper
            value={count}
            onChange={setCount}
            decrementLabel={content.counter.decrement.value}
            incrementLabel={content.counter.increment.value}
          />
        </View>
      </View>

      {ADAPTERS.map((adapterName) => {
        const { Demo, importCode, messagesFile } = ADAPTER_SETUPS[adapterName];

        return (
          <TabPanel
            key={adapterName}
            isActive={adapterName === adapter}
            style={styles.demo}
          >
            <Text color="neutral">{descriptions[adapterName]}</Text>
            <Demo count={count} />
            <Panel title={content.importTitle}>
              <CodeBlock code={importCode} />
            </Panel>
            <Text color="neutral">
              <InlineCode>{messagesFile}</InlineCode> ·{' '}
              {content.messagesDescription}
            </Text>
          </TabPanel>
        );
      })}

      <Notice>{content.directImportNote}</Notice>
    </View>
  );
};
