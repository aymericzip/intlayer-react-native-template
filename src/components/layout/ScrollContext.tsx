import {
  createContext,
  type FC,
  type PropsWithChildren,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  type ScrollViewInstance,
} from 'react-native';
import { useTracker } from 'react-intlayer/analytics';
import type { FeatureCardId } from '../ui/FeatureCard';

/** Goal of a card: `contentFiles` → `section_content_files_viewed`. */
const getSectionGoal = (cardId: FeatureCardId): string =>
  `section_${cardId.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)}_viewed`;

type ScrollContextValue = {
  /** Card crossing the upper third of the screen. */
  activeCardId: FeatureCardId | undefined;
  scrollToCard: (cardId: FeatureCardId) => void;
  /** `onLayout` handler of a card, which gives its position. */
  registerCard: (cardId: FeatureCardId) => (event: LayoutChangeEvent) => void;
  /** `onLayout` handler of the element holding the cards. */
  registerContainer: (event: LayoutChangeEvent) => void;
};

const ScrollContext = createContext<ScrollContextValue | null>(null);

export const useScroll = (): ScrollContextValue => {
  const scrollContext = useContext(ScrollContext);

  if (!scrollContext) throw new Error('useScroll needs a ScrollProvider');

  return scrollContext;
};

/**
 * Scrolls the page and knows which card is on screen. Tracks a goal the first
 * time each card is reached: the funnels show where visitors stop scrolling.
 */
export const ScrollProvider: FC<PropsWithChildren> = ({ children }) => {
  const scrollViewRef = useRef<ScrollViewInstance>(null);
  const cardPositions = useRef(new Map<FeatureCardId, number>());
  const containerPosition = useRef(0);
  const viewedCardIds = useRef(new Set<FeatureCardId>());
  const { track } = useTracker();
  const [activeCardId, setActiveCardId] = useState<FeatureCardId>();

  /** Tracks the cards whose top left the bottom quarter of the screen. */
  const trackViewedCards = ({
    nativeEvent: { contentOffset, layoutMeasurement },
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const viewLine =
      contentOffset.y +
      layoutMeasurement.height * 0.75 -
      containerPosition.current;
    const reachedCards = [...cardPositions.current]
      .filter(([, position]) => position <= viewLine)
      .sort(([, positionA], [, positionB]) => positionA - positionB);

    for (const [cardId] of reachedCards) {
      if (viewedCardIds.current.has(cardId)) continue;

      viewedCardIds.current.add(cardId);
      track(getSectionGoal(cardId));
    }
  };

  const updateActiveCard = ({
    nativeEvent: { contentOffset, layoutMeasurement },
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const readingLine =
      contentOffset.y +
      layoutMeasurement.height / 3 -
      containerPosition.current;
    const [passedCardId] =
      [...cardPositions.current]
        .filter(([, position]) => position <= readingLine)
        .sort(([, positionA], [, positionB]) => positionB - positionA)[0] ?? [];

    setActiveCardId(passedCardId);
  };

  const scrollActions = useMemo(
    (): Omit<ScrollContextValue, 'activeCardId'> => ({
      scrollToCard: (cardId) =>
        scrollViewRef.current?.scrollTo({
          y:
            containerPosition.current +
            (cardPositions.current.get(cardId) ?? 0),
          animated: true,
        }),
      registerCard:
        (cardId) =>
        ({ nativeEvent }) => {
          cardPositions.current.set(cardId, nativeEvent.layout.y);
        },
      registerContainer: ({ nativeEvent }) => {
        containerPosition.current = nativeEvent.layout.y;
      },
    }),
    []
  );

  const scrollContext = useMemo(
    () => ({ ...scrollActions, activeCardId }),
    [scrollActions, activeCardId]
  );

  return (
    <ScrollContext.Provider value={scrollContext}>
      <ScrollView
        ref={scrollViewRef}
        onScroll={(event) => {
          updateActiveCard(event);
          trackViewedCards(event);
        }}
        scrollEventThrottle={100}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1 }}
      >
        {children}
      </ScrollView>
    </ScrollContext.Provider>
  );
};
