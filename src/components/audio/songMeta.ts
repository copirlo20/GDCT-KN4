import type { SongRow } from '@/db/content/types';
import { vi } from '@/strings/vi';
import { formatTime } from '@/utils/format';

/** Dòng phụ của bài hát: "Tác giả · Giọng …", kèm thời lượng nếu cần (danh sách bài). */
export function songMetaLine(
  song: Pick<SongRow, 'composer' | 'key_signature' | 'duration_sec'>,
  { withDuration = false } = {},
): string {
  return [
    song.composer,
    song.key_signature ? vi.songs.keySignature(song.key_signature) : null,
    withDuration && song.duration_sec ? formatTime(song.duration_sec) : null,
  ]
    .filter(Boolean)
    .join(' · ');
}
