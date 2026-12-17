import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MiniPlayer } from '@/components/audio/MiniPlayer';
import { useTheme } from '@/theme/useTheme';

/**
 * Khung màn hình: nền theo theme + thanh phát thu gọn ở đáy (FR-05.3).
 * Màn trong tab: thanh tab đã lo phần đệm đáy. Màn trong stack: cộng phần an toàn (CR-07).
 */
export function Screen({
  children,
  inTabs = false,
  showPlayer = true,
}: {
  children: ReactNode;
  inTabs?: boolean;
  showPlayer?: boolean;
}) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingBottom: inTabs ? 0 : insets.bottom,
      }}
    >
      <View style={{ flex: 1 }}>{children}</View>
      {showPlayer ? <MiniPlayer /> : null}
    </View>
  );
}
