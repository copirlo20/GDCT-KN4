import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Waves } from '@/components/art/Waves';
import { ModuleIcon } from '@/components/icons/module-icons';
import type { ModuleRow } from '@/db/content/types';
import { MAX_SCALE_DISPLAY, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

const GAP = spacing.md;

/** Số cột theo chiều rộng màn hình (docs/02 §5.1). */
export function columnsFor(width: number): number {
  if (width < 600) return 2;
  if (width < 900) return 4;
  return 5;
}

function ModuleTile({
  module,
  width,
  horizontal,
  onPress,
}: {
  module: ModuleRow;
  width: number;
  horizontal: boolean;
  onPress: () => void;
}) {
  const { colors, type } = useTheme();
  const label = horizontal ? module.tile_label.replace(/\n/g, ' ') : module.tile_label;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={module.title}
      onPress={onPress}
      style={({ pressed }) => [{ width, transform: [{ scale: pressed ? 0.97 : 1 }] }]}
    >
      <LinearGradient
        colors={colors.tileGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[
          styles.tile,
          horizontal ? styles.horizontal : styles.vertical,
          { borderColor: colors.tileBorder, shadowColor: colors.shadow },
        ]}
      >
        <View style={[styles.iconWrap, { backgroundColor: colors.iconBackdrop }]}>
          <ModuleIcon name={module.icon} size={colors.scheme === 'dark' ? 48 : 56} />
        </View>
        <Text
          style={[
            type.tileLabel,
            { color: colors.navy },
            horizontal ? styles.labelH : styles.labelV,
          ]}
          numberOfLines={3}
          maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
        >
          {label}
        </Text>
        <View style={styles.wave} pointerEvents="none">
          <Waves variant="tile" height={14} dark={colors.waveDark} light={colors.waveLight} />
        </View>
      </LinearGradient>
    </Pressable>
  );
}

/** Lưới ô tiện ích. Điện thoại 2 cột, ô lẻ cuối trải hết chiều ngang và nằm ngang. */
export function ModuleGrid({
  modules,
  horizontalPadding,
  onPress,
}: {
  modules: ModuleRow[];
  horizontalPadding: number;
  onPress: (m: ModuleRow) => void;
}) {
  const { width } = useWindowDimensions();
  const cols = columnsFor(width);
  const avail = width - horizontalPadding * 2;
  const tileWidth = Math.floor((avail - GAP * (cols - 1)) / cols);
  const lastOdd = cols === 2 && modules.length % 2 === 1;
  return (
    <View style={styles.grid}>
      {modules.map((m, i) => {
        const wide = lastOdd && i === modules.length - 1;
        return (
          <ModuleTile
            key={m.key}
            module={m}
            width={wide ? avail : tileWidth}
            horizontal={wide}
            onPress={() => onPress(m)}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: GAP },
  tile: {
    borderWidth: 1.5,
    borderRadius: radius.md,
    overflow: 'hidden',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  vertical: {
    minHeight: 156,
    alignItems: 'center',
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.sm,
    gap: spacing.sm,
  },
  horizontal: {
    minHeight: 88,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.sm,
    gap: spacing.lg,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelV: { textAlign: 'center' },
  labelH: { flex: 1 },
  wave: { position: 'absolute', left: 0, right: 0, bottom: 0 },
});
