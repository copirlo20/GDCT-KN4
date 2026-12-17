import type { SongRow } from '@/db/content/types';
import type { QueueItem } from '@/stores/playerStore';

/** Hàng đợi phát = toàn bộ bài hát của mục, theo thứ tự hiển thị. */
export function songsToQueue(songs: SongRow[]): QueueItem[] {
  return songs.map((s) => ({
    key: s.key,
    number: s.number,
    title: s.title,
    composer: s.composer,
    audioKey: s.is_placeholder === 1 ? null : s.audio_key,
    audioUrl: s.is_placeholder === 1 ? null : s.audio_url,
  }));
}
