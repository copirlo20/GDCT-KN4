import { useState } from 'react';
import { StyleSheet, View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';

import { useTheme } from '@/theme/useTheme';

/** Thanh tua: chạm hoặc kéo để tua, nhả tay mới gửi lệnh tua (tránh tua liên tục). */
export function ProgressBar({
  value,
  max,
  disabled,
  onSeek,
  label,
}: {
  value: number;
  max: number;
  disabled?: boolean;
  onSeek: (seconds: number) => void;
  label: string;
}) {
  const { colors } = useTheme();
  const [width, setWidth] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const ratio = drag ?? (max > 0 ? Math.min(1, Math.max(0, value / max)) : 0);
  const usable = !disabled && max > 0 && width > 0;

  const toRatio = (e: GestureResponderEvent) =>
    Math.min(1, Math.max(0, e.nativeEvent.locationX / width));

  return (
    <View
      style={styles.touch}
      onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => usable}
      onMoveShouldSetResponder={() => usable}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(e) => setDrag(toRatio(e))}
      onResponderMove={(e) => setDrag(toRatio(e))}
      onResponderRelease={(e) => {
        onSeek(toRatio(e) * max);
        setDrag(null);
      }}
      onResponderTerminate={() => setDrag(null)}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: Math.round(max), now: Math.round(ratio * max) }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => {
        if (!usable) return;
        const step = e.nativeEvent.actionName === 'increment' ? 10 : -10;
        onSeek(Math.min(max, Math.max(0, value + step)));
      }}
    >
      <View pointerEvents="none" style={[styles.track, { backgroundColor: colors.divider }]}>
        <View
          style={[styles.fill, { width: `${ratio * 100}%`, backgroundColor: colors.primary }]}
        />
      </View>
      <View
        pointerEvents="none"
        style={[
          styles.thumb,
          {
            left: Math.max(0, ratio * width - 8),
            backgroundColor: usable ? colors.primary : colors.divider,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  touch: { height: 44, justifyContent: 'center' },
  track: { height: 4, borderRadius: 2, overflow: 'hidden' },
  fill: { height: 4 },
  thumb: { position: 'absolute', width: 16, height: 16, borderRadius: 8, top: 14 },
});
