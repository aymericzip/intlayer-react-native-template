import { isEnabled as isAnalyticsEnabled } from '@intlayer/analytics/isEnabled';
import { type FC, useEffect, useRef, useState } from 'react';
import { useTracker } from 'react-intlayer/analytics';
import { View } from 'react-native';
import { useIntlayer, useLocale } from 'react-native-intlayer';
import { useDate } from 'react-native-intlayer/format';
import { Button } from '../../components/ui/Button';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { Columns } from '../../components/ui/Columns';
import { Notice } from '../../components/ui/Notice';
import { Panel } from '../../components/ui/Panel';
import { Text } from '../../components/ui/Text';
import { createStyles } from '../../theme/createStyles';

type VisitEvent = {
  id: number;
  type: 'page_view' | 'goal';
  name: string;
  value?: number;
  date: Date;
};

const GOALS: { name: 'signup' | 'download' | 'purchase'; value?: number }[] = [
  { name: 'signup' },
  { name: 'download' },
  { name: 'purchase', value: 49 },
];

const useStyles = createStyles(() => ({
  demo: { gap: 16 },
  goals: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
}));

/**
 * Mirrors what the analytics provider records (page views on load and on
 * locale change) next to the goals tracked by the buttons.
 */
const useVisitEvents = () => {
  const { locale } = useLocale();
  const [events, setEvents] = useState<VisitEvent[]>([]);
  const lastViewedLocale = useRef<string>(undefined);

  const addEvent = (event: Omit<VisitEvent, 'id' | 'date'>) =>
    setEvents((previousEvents) => [
      { ...event, id: previousEvents.length, date: new Date() },
      ...previousEvents,
    ]);

  useEffect(() => {
    // Strict mode runs effects twice: record each locale once
    if (lastViewedLocale.current === locale) return;

    lastViewedLocale.current = locale;
    addEvent({ type: 'page_view', name: locale });
  }, [locale]);

  return { events, addEvent };
};

/** Goals tracked with `useTracker`, and the visit log. Web only. */
export const AnalyticsDemo: FC = () => {
  const styles = useStyles();
  const content = useIntlayer('analytics-card');
  const { track } = useTracker();
  const formatDate = useDate();
  const { events, addEvent } = useVisitEvents();
  // The pre-rendered page is never tracked: read the state once hydrated
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => setIsEnabled(isAnalyticsEnabled), []);

  return (
    <View style={styles.demo}>
      <Notice tone={isEnabled ? 'success' : 'warning'}>
        {isEnabled ? content.enabled : content.disabled}
      </Notice>

      <Columns>
        <Panel title={content.goalsTitle}>
          <View style={styles.goals}>
            {GOALS.map(({ name, value }) => (
              <Button
                key={name}
                onPress={() => {
                  track(name, { value });
                  addEvent({ type: 'goal', name, value });
                }}
              >
                {content.goals[name]}
              </Button>
            ))}
          </View>
          <CodeBlock
            code={
              "const { track } = useTracker();\ntrack('purchase', { value: 49 });"
            }
          />
        </Panel>

        <Panel title={content.logTitle}>
          {events.map((event) => (
            <Text key={event.id} size="xs" mono>
              <Text color="neutral">
                {formatDate(event.date, { timeStyle: 'medium' })}
              </Text>
              {'  '}
              <Text color={event.type === 'goal' ? 'accent' : 'foreground'}>
                {event.type}
              </Text>
              {'  '}
              {event.name}
              {event.value !== undefined && ` (${event.value})`}
            </Text>
          ))}
        </Panel>
      </Columns>
    </View>
  );
};
