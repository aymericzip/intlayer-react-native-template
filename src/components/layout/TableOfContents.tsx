import type { FC } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { createStyles } from '../../theme/createStyles';
import type { FeatureCardId } from '../ui/FeatureCard';
import { PressableBox } from '../ui/PressableBox';
import { Text } from '../ui/Text';
import { useScroll } from './ScrollContext';

const useStyles = createStyles((colors) => ({
  title: { marginBottom: 8, paddingHorizontal: 12 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 32,
    marginBottom: 2,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  activeItem: { backgroundColor: colors.cardHover },
  position: { flexShrink: 0, width: 20 },
}));

/** List of the cards, with the one on screen highlighted. Wide screens only. */
export const TableOfContents: FC<{ cardIds: readonly FeatureCardId[] }> = ({
  cardIds,
}) => {
  const styles = useStyles();
  const { cards, tableOfContents } = useIntlayer('showcase');
  const { activeCardId = cardIds[0], scrollToCard } = useScroll();

  return (
    <View role="navigation" aria-label={tableOfContents.value}>
      <Text size="xs" color="neutral" style={styles.title}>
        {tableOfContents}
      </Text>
      {cardIds.map((cardId, index) => {
        const isActive = cardId === activeCardId;

        return (
          <PressableBox
            key={cardId}
            onPress={() => scrollToCard(cardId)}
            style={[styles.item, isActive && styles.activeItem]}
          >
            <Text
              size="xs"
              mono
              color={isActive ? 'accent' : 'neutral'}
              style={styles.position}
            >
              {String(index + 1).padStart(2, '0')}
            </Text>
            <Text
              numberOfLines={1}
              color={isActive ? 'foreground' : 'neutral'}
              style={{ flexShrink: 1 }}
            >
              {cards[cardId].title}
            </Text>
          </PressableBox>
        );
      })}
    </View>
  );
};
