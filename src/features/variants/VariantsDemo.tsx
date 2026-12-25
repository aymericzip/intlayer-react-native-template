import { type FC, useState } from 'react';
import { View } from 'react-native';
import {
  IntlayerProviderContent,
  useIntlayer,
  useLocale,
} from 'react-native-intlayer';
import { useCurrency } from 'react-native-intlayer/format';
import { Button } from '../../components/ui/Button';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { Columns } from '../../components/ui/Columns';
import { Panel } from '../../components/ui/Panel';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { Text } from '../../components/ui/Text';
import { createStyles } from '../../theme/createStyles';

const HERO_VARIANTS = ['default', 'promo', 'holiday'] as const;
const PRODUCTS = [
  { id: 'headphones', category: 'audio' },
  { id: 'watch', category: 'wearables' },
  { id: 'keyboard', category: 'desk' },
] as const;
const TONES = ['default', 'casual'] as const;

type HeroVariant = (typeof HERO_VARIANTS)[number];
type ProductId = (typeof PRODUCTS)[number]['id'];
type Tone = (typeof TONES)[number];

const useStyles = createStyles((colors) => ({
  body: { gap: 12 },
  box: {
    gap: 8,
    padding: 16,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  promo: {
    borderColor: colors.accentBorder,
    backgroundColor: colors.accentSoft,
  },
  holiday: {
    borderColor: colors.success,
    backgroundColor: colors.successSoft,
  },
  product: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  productText: { flex: 1 },
}));

const NamedVariants: FC = () => {
  const styles = useStyles();
  const { named, variantLabel } = useIntlayer('variants-card');
  const [variant, setVariant] = useState<HeroVariant>('default');
  // The call-site selector picks one of the files declaring the `hero` key
  const hero = useIntlayer('hero', { variant });

  return (
    <Panel title={named.title}>
      <View style={styles.body}>
        <Text color="neutral">{named.description}</Text>
        <SegmentedControl
          label={variantLabel.value}
          value={variant}
          onChange={setVariant}
          options={HERO_VARIANTS.map((heroVariant) => ({
            value: heroVariant,
            label: heroVariant,
          }))}
        />
        <CodeBlock
          code={`useIntlayer('hero', {\n  variant: '${variant}',\n})`}
        />
        <View
          style={[
            styles.box,
            variant === 'promo' && styles.promo,
            variant === 'holiday' && styles.holiday,
          ]}
        >
          <Text size="xs" mono color="neutral">
            {hero.eyebrow}
          </Text>
          <Text size="lg" weight="medium">
            {hero.headline}
          </Text>
          <Button variant="primary">{hero.cta}</Button>
        </View>
      </View>
    </Panel>
  );
};

const ObjectVariants: FC = () => {
  const styles = useStyles();
  const { object, variantLabel } = useIntlayer('variants-card');
  const formatCurrency = useCurrency();
  const [productId, setProductId] = useState<ProductId>('headphones');
  const selectedProduct =
    PRODUCTS.find((product) => product.id === productId) ?? PRODUCTS[0];
  const product = useIntlayer('product', { variant: selectedProduct });

  return (
    <Panel title={object.title}>
      <View style={styles.body}>
        <Text color="neutral">{object.description}</Text>
        <SegmentedControl
          label={variantLabel.value}
          value={productId}
          onChange={setProductId}
          options={PRODUCTS.map(({ id }) => ({ value: id, label: id }))}
        />
        <CodeBlock
          code={`useIntlayer('product', {\n  variant: {\n    id: '${selectedProduct.id}',\n    category: '${selectedProduct.category}',\n  },\n})`}
        />
        {product && (
          <View style={[styles.box, styles.product]}>
            <View style={styles.productText}>
              <Text weight="medium">{product.name}</Text>
              <Text color="neutral">{product.pitch}</Text>
            </View>
            <Text size="lg" mono>
              {formatCurrency(product.price.value, { currency: 'EUR' })}
            </Text>
          </View>
        )}
      </View>
    </Panel>
  );
};

/** Reads `tone-message` without a selector: the provider's variant applies. */
const ToneMessage: FC = () => {
  const message = useIntlayer('tone-message');

  return (
    <View style={useStyles().box}>
      <Text>{message.greeting}</Text>
      <Button>{message.action}</Button>
    </View>
  );
};

const AmbientVariant: FC = () => {
  const { ambient, variantLabel } = useIntlayer('variants-card');
  const { locale } = useLocale();
  const [tone, setTone] = useState<Tone>('default');

  return (
    <Panel title={ambient.title}>
      <View style={useStyles().body}>
        <Text color="neutral">{ambient.description}</Text>
        <SegmentedControl
          label={variantLabel.value}
          value={tone}
          onChange={setTone}
          options={TONES.map((toneOption) => ({
            value: toneOption,
            label: toneOption,
          }))}
        />
        <CodeBlock
          code={`<IntlayerProvider variant="${tone}">\n  {/* useIntlayer('tone-message') */}\n</IntlayerProvider>`}
        />
        <IntlayerProviderContent locale={locale} variant={tone}>
          <ToneMessage />
        </IntlayerProviderContent>
      </View>
    </Panel>
  );
};

/** Named, object and ambient variants. */
export const VariantsDemo: FC = () => (
  <Columns minColumnWidth={280}>
    <NamedVariants />
    <ObjectVariants />
    <AmbientVariant />
  </Columns>
);
