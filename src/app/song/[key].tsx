import { Ionicons } from '@expo/vector-icons';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SceneBanner } from '@/components/art/scenes';
import { ProgressBar } from '@/components/audio/ProgressBar';
import { songsToQueue } from '@/components/audio/queue';
import { songMetaLine } from '@/components/audio/songMeta';
import { BookmarkButton } from '@/components/reader/BookmarkButton';
import { RichText } from '@/components/reader/RichText';
import { shareContent } from '@/components/reader/share';
import { NotFoundView } from '@/components/ui/ErrorViews';
import { Badge, IconButton, Loading } from '@/components/ui/primitives';
import { headerWithActions } from '@/components/ui/headerOptions';
import { Screen } from '@/components/ui/Screen';
import { getModule } from '@/db/content/modules';
import { getSong, getSongs } from '@/db/content/songs';
import { useDatabases } from '@/db/DatabaseProvider';
import { useAsync } from '@/hooks/useAsync';
import { hasAudio, isStreaming, selectCurrentKey, usePlayer } from '@/stores/playerStore';
import { vi } from '@/strings/vi';
import { MAX_SCALE_BODY, MAX_SCALE_DISPLAY, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { formatTime } from '@/utils/format';
import { songHeading } from '@/utils/headings';
import { queryTerms } from '@/utils/snippet';

/** Màn bài hát: lời + trình phát dính đáy (F05, docs/02 §5.6). */
export default function SongScreen() {
  const { key, q } = useLocalSearchParams<{ key: string; q?: string }>();
  const { dbs } = useDatabases();
  const { colors, type, reading } = useTheme();

  const { data, loading } = useAsync(async () => {
    const song = await getSong(dbs.content, key);
    if (!song) return null;
    const [songs, module] = await Promise.all([
      getSongs(dbs.content, song.module_key),
      getModule(dbs.content, song.module_key),
    ]);
    return { song, songs, module };
  }, [dbs.content, key]);

  const currentKey = usePlayer(selectCurrentKey);
  const playing = usePlayer((s) => s.playing);
  const currentTime = usePlayer((s) => s.currentTime);
  const duration = usePlayer((s) => s.duration);
  const playerLoading = usePlayer((s) => s.loading);
  const playerError = usePlayer((s) => (s.errorKey === key ? s.error : null));

  // Trình phát tự chuyển bài → màn hình đi theo bài đang phát.
  const lastCurrent = useRef(currentKey);
  useEffect(() => {
    const prev = lastCurrent.current;
    lastCurrent.current = currentKey;
    if (prev === key && currentKey && currentKey !== key)
      router.setParams({ key: currentKey, q: '' });
  }, [currentKey, key]);

  if (loading || !data) {
    return (
      <Screen showPlayer={false}>
        <Stack.Screen options={{ title: '' }} />
        {loading ? <Loading /> : <NotFoundView />}
      </Screen>
    );
  }

  const { song, songs, module } = data;
  const queue = songsToQueue(songs);
  const index = queue.findIndex((s) => s.key === song.key);
  const item = queue[index];
  const playable = hasAudio(item);
  const isCurrent = currentKey === song.key;
  const busy = isCurrent && playerLoading;
  const subtitle = songMetaLine(song);
  // Dòng trạng thái dưới thanh tua: lỗi > đang tải > chưa có nhạc > phát trực tuyến.
  const status = playerError
    ? { text: vi.songs[playerError], color: colors.red }
    : busy
      ? { text: vi.songs.loading, color: colors.textSecondary }
      : !playable
        ? { text: vi.songs.noAudio, color: colors.placeholderText }
        : isStreaming(item)
          ? { text: vi.songs.streaming, color: colors.textSecondary }
          : null;
  const shownTime = isCurrent ? currentTime : 0;
  const shownDuration = isCurrent && duration > 0 ? duration : (song.duration_sec ?? 0);
  const prevSong = songs[index - 1];
  const nextSong = songs[index + 1];
  const heading = songHeading(song);
  const terms = q ? queryTerms(q) : undefined;

  const onPlay = () => {
    const player = usePlayer.getState();
    if (isCurrent) player.toggle();
    else player.playQueue(queue, index);
  };
  const go = (dir: -1 | 1) => {
    if (isCurrent && playing) {
      const player = usePlayer.getState();
      if (dir === 1) player.next();
      else player.prev();
      return;
    }
    const target = dir === 1 ? nextSong : prevSong;
    if (target) router.setParams({ key: target.key, q: '' });
  };

  return (
    <Screen showPlayer={false}>
      <Stack.Screen
        options={{
          title: vi.songs.title,
          header: headerWithActions(
            <>
              <BookmarkButton
                type="song"
                targetKey={song.key}
                title={heading}
                context={module?.title ?? vi.songs.title}
                color={colors.textOnPrimary}
              />
              <IconButton
                icon="share-social-outline"
                label={vi.reader.share}
                color={colors.textOnPrimary}
                onPress={() =>
                  shareContent({
                    heading,
                    body: song.lyrics,
                    sourceTitle: module?.title ?? vi.songs.title,
                  })
                }
              />
            </>,
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <SceneBanner scene="music" maxHeight={120} />
        <Text
          style={[reading.h1, styles.center]}
          maxFontSizeMultiplier={MAX_SCALE_BODY}
          accessibilityRole="header"
        >
          {heading}
        </Text>
        {subtitle ? <Text style={[type.caption, styles.center]}>{subtitle}</Text> : null}
        {song.is_placeholder === 1 ? (
          <Badge text={vi.common.placeholder} tone="placeholder" style={styles.badge} />
        ) : null}
        {song.lyrics ? (
          <RichText source={song.lyrics} terms={terms} align="center" />
        ) : (
          <Text style={[type.text, styles.center, { color: colors.textSecondary }]}>
            {vi.songs.noLyrics}
          </Text>
        )}
      </ScrollView>

      <View
        style={[styles.player, { backgroundColor: colors.surface, borderTopColor: colors.divider }]}
      >
        <ProgressBar
          value={shownTime}
          max={shownDuration}
          disabled={!isCurrent || !playable || busy}
          onSeek={(s) => usePlayer.getState().seek(s)}
          label={heading}
        />
        <View style={styles.times}>
          <Text style={type.caption} maxFontSizeMultiplier={MAX_SCALE_DISPLAY}>
            {formatTime(shownTime)}
          </Text>
          <Text style={type.caption} maxFontSizeMultiplier={MAX_SCALE_DISPLAY}>
            {formatTime(shownDuration)}
          </Text>
        </View>
        {status ? (
          <Text
            style={[type.caption, styles.center, { color: status.color }]}
            maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
            accessibilityLiveRegion="polite"
          >
            {status.text}
          </Text>
        ) : null}
        <View style={styles.controls}>
          <IconButton
            icon="play-skip-back"
            label={vi.songs.prev}
            onPress={() => go(-1)}
            disabled={!prevSong && !(isCurrent && playing)}
            color={colors.text}
            size={28}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isCurrent && playing ? vi.songs.pause : vi.songs.play}
            accessibilityState={{ disabled: !playable }}
            disabled={!playable}
            onPress={onPlay}
            style={({ pressed }) => [
              styles.play,
              {
                backgroundColor: playable ? colors.primaryFill : colors.divider,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            {busy ? (
              <ActivityIndicator color={colors.textOnPrimary} />
            ) : (
              <Ionicons
                name={isCurrent && playing ? 'pause' : 'play'}
                size={32}
                color={colors.textOnPrimary}
              />
            )}
          </Pressable>
          <IconButton
            icon="play-skip-forward"
            label={vi.songs.next}
            onPress={() => go(1)}
            disabled={!nextSong}
            color={colors.text}
            size={28}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.xl, gap: spacing.md, paddingBottom: spacing.xxl },
  center: { textAlign: 'center' },
  badge: { alignSelf: 'center' },
  player: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  times: { flexDirection: 'row', justifyContent: 'space-between' },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xxl,
    marginTop: spacing.xs,
  },
  play: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
});
