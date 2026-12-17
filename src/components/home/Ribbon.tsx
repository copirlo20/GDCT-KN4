import { StyleSheet, Text, View } from 'react-native';

import { MAX_SCALE_DISPLAY, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

/** Dải "★ TIỆN ÍCH ★" với hai đường kẻ hai bên. */
export function Ribbon({ title }: { title: string }) {
  const { colors, type } = useTheme();
  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel={title}>
      <View style={[styles.line, { backgroundColor: colors.navy }]} />
      <View
        style={[styles.pill, { backgroundColor: colors.navyFill, borderColor: colors.tileBorder }]}
      >
        <Text style={[type.ribbon, { color: colors.gold }]} maxFontSizeMultiplier={1}>
          ★
        </Text>
        <Text
          style={[type.ribbon, { color: colors.textOnPrimary }]}
          maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
        >
          {title}
        </Text>
        <Text style={[type.ribbon, { color: colors.gold }]} maxFontSizeMultiplier={1}>
          ★
        </Text>
      </View>
      <View style={[styles.line, { backgroundColor: colors.navy }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  line: { flex: 1, height: 2 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 2,
  },
});
