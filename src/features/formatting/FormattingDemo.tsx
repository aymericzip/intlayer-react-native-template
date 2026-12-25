import {
  compact,
  Intl as CachedIntl,
  currency,
  date,
  list,
  number,
  percentage,
  relativeTime,
  units,
} from 'intlayer';
import { type FC, type ReactNode, useState } from 'react';
import { View } from 'react-native';
import { useIntlayer, useLocale } from 'react-native-intlayer';
import {
  useCompact,
  useCurrency,
  useDate,
  useIntl,
  useList,
  useNumber,
  usePercentage,
  useRelativeTime,
  useUnit,
} from 'react-native-intlayer/format';
import { DemoRow } from '../../components/ui/DemoRow';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { TabPanel } from '../../components/ui/TabPanel';
import { Text } from '../../components/ui/Text';
import { TextField } from '../../components/ui/TextField';
import { createStyles } from '../../theme/createStyles';

const FORMATTING_APIS = [
  'hooks',
  'functions',
  'cachedIntl',
  'useIntl',
  'native',
] as const;

type FormattingApi = (typeof FORMATTING_APIS)[number];

type FormattingRow = {
  label: ReactNode;
  /** Code of the row, per API */
  snippets: Record<FormattingApi, string>;
  /** Output of the row, per API */
  results: Record<FormattingApi, string>;
};

const DAY_IN_MILLISECONDS = 864e5;
/**
 * Fixed date of the examples: the page is pre-rendered at build time, so a
 * clock read would differ between the HTML and the browser. Dates are
 * formatted in UTC, or the day would depend on the time zone of each side.
 */
const now = new Date('2026-12-21T10:30:00Z');
const STACK = ['TypeScript', 'React Native', 'Intlayer'];

const useStyles = createStyles(() => ({
  demo: { gap: 20 },
  controls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  amount: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  amountField: { width: 128 },
  panel: { gap: 12 },
}));

/** The same values formatted with each formatting API of Intlayer. */
export const FormattingDemo: FC = () => {
  const styles = useStyles();
  const content = useIntlayer('formatting-card');
  const { locale } = useLocale();
  const [api, setApi] = useState<FormattingApi>('hooks');
  const [amountText, setAmountText] = useState('1234.5');
  // Some keyboards type a decimal comma
  const amount = Number(amountText.replace(',', '.')) || 0;

  // Every hook is called on each render, whichever API is shown
  const formatNumber = useNumber();
  const formatCurrency = useCurrency();
  const formatPercentage = usePercentage();
  const formatCompact = useCompact();
  const formatDate = useDate();
  const formatRelativeTime = useRelativeTime();
  const formatUnit = useUnit();
  const formatList = useList();
  const intl = useIntl();

  const inThreeDays = new Date(now.getTime() + 3 * DAY_IN_MILLISECONDS);
  const ratio = 0.237;

  const rows: FormattingRow[] = [
    {
      label: content.rows.number,
      snippets: {
        hooks: `useNumber()(${amount})`,
        functions: `number(${amount}, { locale })`,
        cachedIntl: `new Intl.NumberFormat(locale).format(${amount})`,
        useIntl: `new intl.NumberFormat().format(${amount})`,
        native: `new globalThis.Intl.NumberFormat(locale).format(${amount})`,
      },
      results: {
        hooks: formatNumber(amount),
        functions: number(amount, { locale }),
        cachedIntl: new CachedIntl.NumberFormat(locale).format(amount),
        useIntl: new intl.NumberFormat().format(amount),
        native: new globalThis.Intl.NumberFormat(locale).format(amount),
      },
    },
    {
      label: content.rows.currency,
      snippets: {
        hooks: `useCurrency()(${amount}, { currency: 'EUR' })`,
        functions: `currency(${amount}, { locale, currency: 'EUR' })`,
        cachedIntl: `new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' })`,
        useIntl: `new intl.NumberFormat({ style: 'currency', currency: 'EUR' })`,
        native: `new globalThis.Intl.NumberFormat(locale, { style: 'currency', … })`,
      },
      results: {
        hooks: formatCurrency(amount, { currency: 'EUR' }),
        functions: currency(amount, { locale, currency: 'EUR' }),
        cachedIntl: new CachedIntl.NumberFormat(locale, {
          style: 'currency',
          currency: 'EUR',
        }).format(amount),
        useIntl: new intl.NumberFormat({
          style: 'currency',
          currency: 'EUR',
        }).format(amount),
        native: new globalThis.Intl.NumberFormat(locale, {
          style: 'currency',
          currency: 'EUR',
        }).format(amount),
      },
    },
    {
      label: content.rows.compact,
      snippets: {
        hooks: `useCompact()(${amount * 1000})`,
        functions: `compact(${amount * 1000}, { locale })`,
        cachedIntl: `new Intl.NumberFormat(locale, { notation: 'compact' })`,
        useIntl: `new intl.NumberFormat({ notation: 'compact' })`,
        native: `new globalThis.Intl.NumberFormat(locale, { notation: 'compact' })`,
      },
      results: {
        hooks: formatCompact(amount * 1000),
        functions: compact(amount * 1000, { locale }),
        cachedIntl: new CachedIntl.NumberFormat(locale, {
          notation: 'compact',
        }).format(amount * 1000),
        useIntl: new intl.NumberFormat({ notation: 'compact' }).format(
          amount * 1000
        ),
        native: new globalThis.Intl.NumberFormat(locale, {
          notation: 'compact',
        }).format(amount * 1000),
      },
    },
    {
      label: content.rows.percentage,
      snippets: {
        hooks: `usePercentage()(${ratio})`,
        functions: `percentage(${ratio}, { locale })`,
        cachedIntl: `new Intl.NumberFormat(locale, { style: 'percent' })`,
        useIntl: `new intl.NumberFormat({ style: 'percent' })`,
        native: `new globalThis.Intl.NumberFormat(locale, { style: 'percent' })`,
      },
      results: {
        hooks: formatPercentage(ratio),
        functions: percentage(ratio, { locale }),
        cachedIntl: new CachedIntl.NumberFormat(locale, {
          style: 'percent',
        }).format(ratio),
        useIntl: new intl.NumberFormat({ style: 'percent' }).format(ratio),
        native: new globalThis.Intl.NumberFormat(locale, {
          style: 'percent',
        }).format(ratio),
      },
    },
    {
      label: content.rows.date,
      snippets: {
        hooks: "useDate()(now, { dateStyle: 'full', timeZone: 'UTC' })",
        functions: "date(now, { locale, dateStyle: 'full', timeZone: 'UTC' })",
        cachedIntl:
          "new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' })",
        useIntl:
          "new intl.DateTimeFormat({ dateStyle: 'full', timeZone: 'UTC' })",
        native:
          "new globalThis.Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' })",
      },
      results: {
        hooks: formatDate(now, { dateStyle: 'full', timeZone: 'UTC' }),
        functions: date(now, { locale, dateStyle: 'full', timeZone: 'UTC' }),
        cachedIntl: new CachedIntl.DateTimeFormat(locale, {
          dateStyle: 'full',
          timeZone: 'UTC',
        }).format(now),
        useIntl: new intl.DateTimeFormat({
          dateStyle: 'full',
          timeZone: 'UTC',
        }).format(now),
        native: new globalThis.Intl.DateTimeFormat(locale, {
          dateStyle: 'full',
          timeZone: 'UTC',
        }).format(now),
      },
    },
    {
      label: content.rows.relativeTime,
      snippets: {
        hooks: "useRelativeTime()(now, inThreeDays, { unit: 'day' })",
        functions: "relativeTime(now, inThreeDays, { locale, unit: 'day' })",
        cachedIntl: "new Intl.RelativeTimeFormat(locale).format(3, 'day')",
        useIntl: "new intl.RelativeTimeFormat().format(3, 'day')",
        native:
          "new globalThis.Intl.RelativeTimeFormat(locale).format(3, 'day')",
      },
      results: {
        hooks: formatRelativeTime(now, inThreeDays, { unit: 'day' }),
        functions: relativeTime(now, inThreeDays, { locale, unit: 'day' }),
        cachedIntl: new CachedIntl.RelativeTimeFormat(locale).format(3, 'day'),
        useIntl: new intl.RelativeTimeFormat().format(3, 'day'),
        native: new globalThis.Intl.RelativeTimeFormat(locale).format(3, 'day'),
      },
    },
    {
      label: content.rows.unit,
      snippets: {
        hooks:
          "useUnit()(42, { unit: 'kilometer-per-hour', unitDisplay: 'long' })",
        functions: "units(42, { locale, unit: 'kilometer-per-hour', … })",
        cachedIntl: "new Intl.NumberFormat(locale, { style: 'unit', unit: … })",
        useIntl: "new intl.NumberFormat({ style: 'unit', unit: … })",
        native:
          "new globalThis.Intl.NumberFormat(locale, { style: 'unit', … })",
      },
      results: {
        hooks: formatUnit(42, {
          unit: 'kilometer-per-hour',
          unitDisplay: 'long',
        }),
        functions: units(42, {
          locale,
          unit: 'kilometer-per-hour',
          unitDisplay: 'long',
        }),
        cachedIntl: new CachedIntl.NumberFormat(locale, {
          style: 'unit',
          unit: 'kilometer-per-hour',
          unitDisplay: 'long',
        }).format(42),
        useIntl: new intl.NumberFormat({
          style: 'unit',
          unit: 'kilometer-per-hour',
          unitDisplay: 'long',
        }).format(42),
        native: new globalThis.Intl.NumberFormat(locale, {
          style: 'unit',
          unit: 'kilometer-per-hour',
          unitDisplay: 'long',
        }).format(42),
      },
    },
    {
      label: content.rows.list,
      snippets: {
        hooks: 'useList()(stack)',
        functions: 'list(stack, { locale })',
        cachedIntl: 'new Intl.ListFormat(locale).format(stack)',
        useIntl: 'new intl.ListFormat().format(stack)',
        native: 'new globalThis.Intl.ListFormat(locale).format(stack)',
      },
      results: {
        hooks: formatList(STACK),
        functions: list(STACK, { locale }),
        cachedIntl: new CachedIntl.ListFormat(locale).format(STACK),
        useIntl: new intl.ListFormat().format(STACK),
        native: new globalThis.Intl.ListFormat(locale).format(STACK),
      },
    },
  ];

  const apiLabels: Record<FormattingApi, ReactNode> = {
    hooks: content.apis.hooks.label,
    functions: content.apis.functions.label,
    cachedIntl: content.apis.cachedIntl.label,
    useIntl: content.apis.useIntl.label,
    native: content.apis.native.label,
  };
  const apiDescriptions: Record<FormattingApi, ReactNode> = {
    hooks: content.apis.hooks.description,
    functions: content.apis.functions.description,
    cachedIntl: content.apis.cachedIntl.description,
    useIntl: content.apis.useIntl.description,
    native: content.apis.native.description,
  };

  return (
    <View style={styles.demo}>
      <View style={styles.controls}>
        <SegmentedControl
          label={content.apiLabel.value}
          value={api}
          onChange={setApi}
          options={FORMATTING_APIS.map((formattingApi) => ({
            value: formattingApi,
            label: apiLabels[formattingApi],
          }))}
        />
        <View style={styles.amount}>
          <Text color="neutral">{content.amountLabel}</Text>
          <TextField
            aria-label={content.amountLabel.value}
            inputMode="decimal"
            value={amountText}
            onChangeText={setAmountText}
            style={styles.amountField}
          />
        </View>
      </View>

      {FORMATTING_APIS.map((formattingApi) => (
        <TabPanel
          key={formattingApi}
          isActive={formattingApi === api}
          style={styles.panel}
        >
          <Text color="neutral">{apiDescriptions[formattingApi]}</Text>
          <View>
            {rows.map((row) => (
              <DemoRow
                key={row.snippets.hooks}
                api={row.label}
                call={row.snippets[formattingApi]}
              >
                {row.results[formattingApi]}
              </DemoRow>
            ))}
          </View>
        </TabPanel>
      ))}
    </View>
  );
};
