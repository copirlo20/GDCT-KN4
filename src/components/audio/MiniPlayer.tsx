import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { IconButton } from '@/components/ui/primitives';
import { selectCurrent, usePlayer } from '@/stores/playerStore';
import { vi } from '@/strings/vi';
import { MAX_SCALE_DISPLAY, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { songHref } from '@/utils/routes';

import { NumberBadge } from './NumberBadge';

/** Thanh phát thu gọn, cao 56, nằm trên thanh tab (FR-05.3, docs/02 §5.6). */
export function MiniPlayer() {
  const item = usePlayer(selectCurrent);
  const playing = usePlayer((s) => s.playing);
  const loading = usePlayer((s) => s.loading);
  const error = usePlayer((s) => s.error);
  const progress = usePlayer((s) => (s.duration > 0 ? Math.min(1, s.currentTime / s.duration) : 0));
  const toggle = usePlayer((s) => s.toggle);
  const stop = usePlayer((s) => s.stop);
  const { colors, type } = useTheme();
  if (!item) return null;
  return (
    <View
      style={[styles.wrap, { backgroundColor: colors.surface, borderTopColor: colors.divider }]}
    >
      <View
        style={[styles.progress, { width: `${progress * 100}%`, backgroundColor: colors.primary }]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${vi.songs.nowPlaying}: ${item.title}`}
        onPress={() => router.push(songHref(item.key))}
        style={styles.info}
      >
        <NumberBadge value={item.number} compact />
        <View style={styles.texts}>
          <Text style={type.caption} numberOfLines={1} maxFontSizeMultiplier={MAX_SCALE_DISPLAY}>
            {error ? vi.songs[error] : loading ? vi.songs.loading : vi.songs.nowPlaying}
          </Text>
          <Text style={type.rowTitle} numberOfLines={1} maxFontSizeMultiplier={MAX_SCALE_DISPLAY}>
            {item.title}
          </Text>
        </View>
      </Pressable>
      <IconButton
        icon={error ? 'refresh' : playing ? 'pause' : 'play'}
        label={error ? vi.common.retry : playing ? vi.songs.pause : vi.songs.play}
        disabled={loading}
        onPress={toggle}
        color={colors.primary}
        size={28}
      />
      <IconButton
        icon="close"
        label={vi.songs.closePlayer}
        onPress={stop}
        color={colors.textSecondary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  progress: { position: 'absolute', top: 0, left: 0, height: 2 },
  info: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 44 },
  texts: { flex: 1 },
});
