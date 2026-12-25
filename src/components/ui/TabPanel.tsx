import { createContext, type FC, type ReactNode, useContext } from 'react';
import { Platform, type StyleProp, View, type ViewStyle } from 'react-native';

/** Whether every tab panel around a component is the active one. */
const IsPanelActiveContext = createContext(true);

export const useIsPanelActive = (): boolean => useContext(IsPanelActiveContext);

type TabPanelProps = {
  isActive: boolean;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/**
 * One panel of a tab group. On the web, the inactive panels are rendered and
 * hidden, so their content is in the HTML for crawlers and AI agents. On iOS
 * and Android, they are not mounted.
 */
export const TabPanel: FC<TabPanelProps> = ({ isActive, style, children }) => {
  const isParentActive = useIsPanelActive();

  if (!isActive && Platform.OS !== 'web') return null;

  return (
    <IsPanelActiveContext.Provider value={isActive && isParentActive}>
      <View style={[style, !isActive && { display: 'none' }]}>{children}</View>
    </IsPanelActiveContext.Provider>
  );
};
