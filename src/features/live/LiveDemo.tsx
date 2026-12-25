import { type FC, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { useDate } from 'react-native-intlayer/format';
import { Columns } from '../../components/ui/Columns';
import { Panel } from '../../components/ui/Panel';
import { SetupSteps } from '../../components/ui/SetupSteps';
import { StatusLine } from '../../components/ui/StatusLine';
import { Text } from '../../components/ui/Text';
import { createStyles } from '../../theme/createStyles';
import { LIVE_URL } from './liveUrl';

/** `.env` of the project: the access key, and the computer running the server. */
const ENVIRONMENT_SNIPPET = `INTLAYER_CLIENT_ID=…
INTLAYER_CLIENT_SECRET=…
INTLAYER_LIVE_URL=http://192.168.1.20:4000`;

const useStyles = createStyles((colors) => ({
  demo: { gap: 12 },
  content: {
    gap: 8,
    padding: 24,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  updatedContent: { borderColor: colors.accentBorder },
}));

/** Whether `intlayer live` answers at the URL of the configuration. */
const useIsLiveServerReachable = (): boolean => {
  const [isReachable, setIsReachable] = useState(false);

  useEffect(() => {
    if (!LIVE_URL) return;

    const abortController = new AbortController();

    fetch(`${LIVE_URL}/_intlayer/state`, { signal: abortController.signal })
      .then((response) => setIsReachable(response.ok))
      .catch(() => setIsReachable(false));

    return () => abortController.abort();
  }, []);

  return isReachable;
};

/** Counts the times `value` changes after the first render. */
const useChangeCount = (value: string) => {
  const [changeCount, setChangeCount] = useState(0);
  const [lastChangeDate, setLastChangeDate] = useState<Date>();
  const previousValue = useRef(value);

  useEffect(() => {
    if (previousValue.current === value) return;

    previousValue.current = value;
    setChangeCount((count) => count + 1);
    setLastChangeDate(new Date());
  }, [value]);

  return { changeCount, lastChangeDate };
};

/** Shows the `live-demo` dictionary, updated when it is edited in Studio. */
export const LiveDemo: FC = () => {
  const styles = useStyles();
  const content = useIntlayer('live-card');
  const liveDemo = useIntlayer('live-demo');
  const formatDate = useDate();
  const isConnected = useIsLiveServerReachable();
  const { changeCount, lastChangeDate } = useChangeCount(
    `${liveDemo.headline.value}${liveDemo.message.value}`
  );

  return (
    <Columns>
      <View style={styles.demo}>
        <StatusLine isActive={isConnected}>
          {isConnected ? content.connected : content.disconnected}
        </StatusLine>
        <View
          style={[styles.content, changeCount > 0 && styles.updatedContent]}
        >
          <Text size="xl" weight="medium">
            {liveDemo.headline}
          </Text>
          <Text color="neutral">{liveDemo.message}</Text>
        </View>
        <Text size="xs" color="neutral">
          {content.updates(changeCount)}
          {lastChangeDate &&
            `, ${
              content.lastUpdate({
                time: formatDate(lastChangeDate, { timeStyle: 'medium' }),
              }).value
            }`}
        </Text>
      </View>

      <Panel title={content.setup.title}>
        <SetupSteps
          steps={[
            {
              id: 'enable',
              label: content.setup.enable,
              code: ENVIRONMENT_SNIPPET,
              language: 'plain',
            },
            {
              id: 'start',
              label: content.setup.start,
              code: 'npm run live\nnpm start',
              language: 'shellscript',
            },
            { id: 'open', label: content.setup.open },
          ]}
        />
      </Panel>
    </Columns>
  );
};
