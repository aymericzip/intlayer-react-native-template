import { Children, type FC, type ReactNode } from 'react';
import { View } from 'react-native';

type ColumnsProps = {
  /** Width under which the columns stack. */
  minColumnWidth?: number;
  gap?: number;
  children: ReactNode;
};

/**
 * Equal columns that stack when the screen is narrow. Flexbox does the
 * wrapping, so phones, tablets and the pre-rendered page need no breakpoint.
 */
export const Columns: FC<ColumnsProps> = ({
  minColumnWidth = 340,
  gap = 16,
  children,
}) => (
  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
    {Children.toArray(children).map((child, columnIndex) => (
      <View
        // The columns of a demo never change order
        key={columnIndex}
        style={{
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: minColumnWidth,
          minWidth: 0,
          maxWidth: '100%',
          gap,
        }}
      >
        {child}
      </View>
    ))}
  </View>
);
