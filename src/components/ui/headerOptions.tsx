import type { NativeStackHeaderProps, NativeStackNavigationOptions } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { vi } from '@/strings/vi';
import { MAX_SCALE_DISPLAY, fonts, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

import { IconButton } from './primitives';

const BAR_HEIGHT = 56;

/**
 * Header các màn trong, vẽ bằng React (docs/02 §5.2): nền gradient, nút quay lại, tiêu đề giữa,
 * nút hành động bên phải. Không dùng `headerRight` của header gốc Android: react-native-screens
 * gắn lại các view con của nó vào toolbar khi cập nhật và có lúc văng lỗi "The specified child
 * already has a parent" làm app tự thoát (D37).
 */
export function AppHeader({
  navigation,
  options,
  back,
  actions,
}: NativeStackHeaderProps & { actions?: ReactNode }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  // Tiêu đề căn giữa màn hình: chừa hai bên bằng phần rộng hơn của cụm trái/phải.
  const [leftW, setLeftW] = useState(0);
  const [rightW, setRightW] = useState(0);
  const side = Math.max(leftW, rightW) + spacing.xs;
  const title = typeof options.title === 'string' ? options.title : '';

  return (
    <LinearGradient
      colors={colors.headerGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ paddingTop: insets.top }}
    >
      <View style={styles.bar}>
        <Text
          style={[styles.title, { color: colors.textOnPrimary, paddingHorizontal: side }]}
          numberOfLines={1}
          maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
          accessibilityRole="header"
        >
          {title}
        </Text>
        <View style={styles.left} onLayout={(e) => setLeftW(e.nativeEvent.layout.width)}>
          {back ? (
            <IconButton
              icon="arrow-back"
              label={vi.common.back}
              color={colors.textOnPrimary}
              onPress={() => navigation.goBack()}
            />
          ) : null}
        </View>
        <View style={styles.right} onLayout={(e) => setRightW(e.nativeEvent.layout.width)}>
          {actions}
        </View>
      </View>
    </LinearGradient>
  );
}

/** Tùy chọn chung cho Stack gốc: mọi màn trong dùng AppHeader. */
export const STACK_HEADER: NativeStackNavigationOptions = {
  header: function StackHeader(props) {
    return <AppHeader {...props} />;
  },
};

/** Header có nút hành động bên phải (thay cho `headerRight`). */
export function headerWithActions(actions: ReactNode): NativeStackNavigationOptions['header'] {
  return function StackHeaderWithActions(props) {
    return <AppHeader {...props} actions={actions} />;
  };
}

/** Header của các tab (header JS của thanh tab, không qua toolbar gốc): nền gradient, chữ trắng. */
export function useTabHeaderOptions() {
  const { colors } = useTheme();
  return useMemo(
    () => ({
      headerBackground: () => (
        <LinearGradient
          colors={colors.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      ),
      headerTintColor: colors.textOnPrimary,
      headerTitleStyle: { fontFamily: fonts.semibold, fontSize: 17, color: colors.textOnPrimary },
      headerTitleAlign: 'center' as const,
      headerShadowVisible: false,
    }),
    [colors],
  );
}

const styles = StyleSheet.create({
  bar: { height: BAR_HEIGHT, flexDirection: 'row', alignItems: 'center' },
  title: {
    ...StyleSheet.absoluteFill,
    fontFamily: fonts.semibold,
    fontSize: 17,
    lineHeight: BAR_HEIGHT,
    textAlign: 'center',
  },
  left: { flexDirection: 'row', alignItems: 'center', paddingLeft: spacing.xs },
  right: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: spacing.xs,
  },
});
