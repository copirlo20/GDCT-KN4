import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text } from 'react-native';

import { MAX_SCALE_DISPLAY, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

/** Khung tiêu đề dạng viên thuốc: dòng 1 đỏ (tự co về 1 dòng), dòng 2 xanh đậm. */
export function TitlePill({ line1, line2 }: { line1: string; line2: string }) {
  const { colors, type } = useTheme();
  return (
    <LinearGradient
      colors={colors.pillGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={[styles.pill, { borderColor: colors.surface, shadowColor: colors.shadow }]}
    >
      <Text
        style={[type.displayXL, styles.center, { color: colors.red }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
        accessibilityRole="header"
      >
        {line1}
      </Text>
      <Text
        style={[type.displayL, styles.center, { color: colors.navy }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
      >
        {line2}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderRadius: 36,
    borderWidth: 2,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    gap: 2,
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  center: { textAlign: 'center' },
});
