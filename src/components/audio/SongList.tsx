import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ReactElement } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge, MessageView } from '@/components/ui/primitives';
import type { SongRow } from '@/db/content/types';
import { selectCurrentKey, usePlayer } from '@/stores/playerStore';
import { vi } from '@/strings/vi';
import { spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { songHeading } from '@/utils/headings';
import { songHref } from '@/utils/routes';

import { NumberBadge } from './NumberBadge';
import { songMetaLine } from './songMeta';

function SongRowView({ song, current }: { song: SongRow; current: boolean }) {
  const { colors, type } = useTheme();
  const sub = songMetaLine(song, { withDuration: true });
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={songHeading(song)}
      onPress={() => router.push(songHref(song.key))}
      style={({ pressed }) => [
        styles.row,
        { borderBottomColor: colors.divider, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      <NumberBadge value={song.number} />
      <View style={styles.body}>
        <Text style={type.rowTitle} numberOfLines={2}>
          {song.title}
        </Text>
        {sub ? <Text style={type.caption}>{sub}</Text> : null}
        {song.is_placeholder === 1 ? (
          <Badge text={vi.common.placeholder} tone="placeholder" />
        ) : null}
      </View>
      {current ? (
        <Ionicons
          name="volume-high"
          size={22}
          color={colors.primary}
          accessibilityLabel={vi.songs.nowPlaying}
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
      )}
    </Pressable>
  );
}

/** Danh sách bài hát (docs/02 §5.6). */
export function SongList({ songs, header }: { songs: SongRow[]; header?: ReactElement }) {
  const currentKey = usePlayer(selectCurrentKey);
  const { colors } = useTheme();
  return (
    <FlatList
      data={songs}
      keyExtractor={(s) => s.key}
      renderItem={({ item }) => <SongRowView song={item} current={item.key === currentKey} />}
      style={{ backgroundColor: colors.surface }}
      ListHeaderComponent={header}
      ListEmptyComponent={<MessageView art="ship" title={vi.songs.empty} />}
    />
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 64,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  body: { flex: 1, gap: 2 },
});
