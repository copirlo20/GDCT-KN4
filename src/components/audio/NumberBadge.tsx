import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme/useTheme';

/** Vòng tròn số thứ tự bài hát (danh sách bài, thanh phát thu gọn). */
export function NumberBadge({ value, compact = false }: { value: number; compact?: boolean }) {
  const { colors, type } = useTheme();
  const size = compact ? 32 : 36;
  return (
    <View
      style={[
        styles.badge,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: colors.navyFill },
      ]}
    >
      <Text
        style={[compact ? type.caption : type.button, { color: colors.textOnPrimary }]}
        maxFontSizeMultiplier={1}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignItems: 'center', justifyContent: 'center' },
});
