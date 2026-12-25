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
import type { FeatureCardId } from '../ui/FeatureCard';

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

/** Scrolls the page and knows which card is on screen. */
export const ScrollProvider: FC<PropsWithChildren> = ({ children }) => {
  const scrollViewRef = useRef<ScrollViewInstance>(null);
  const cardPositions = useRef(new Map<FeatureCardId, number>());
  const containerPosition = useRef(0);
  const [activeCardId, setActiveCardId] = useState<FeatureCardId>();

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
        onScroll={updateActiveCard}
        scrollEventThrottle={100}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1 }}
      >
        {children}
      </ScrollView>
    </ScrollContext.Provider>
  );
};
