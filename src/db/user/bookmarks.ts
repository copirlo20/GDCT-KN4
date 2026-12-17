import type { SQLiteDatabase } from 'expo-sqlite';

import type { ContentTarget } from '@/db/content/types';

export type Bookmark = {
  target_type: ContentTarget;
  target_key: string;
  title_snapshot: string;
  context_label: string | null;
  created_at: string;
};

export function listBookmarks(db: SQLiteDatabase): Promise<Bookmark[]> {
  return db.getAllAsync<Bookmark>('SELECT * FROM bookmarks ORDER BY created_at DESC');
}

export async function saveBookmark(db: SQLiteDatabase, b: Bookmark): Promise<void> {
  await db.runAsync(
    `INSERT OR REPLACE INTO bookmarks(target_type, target_key, title_snapshot, context_label, created_at)
     VALUES (?, ?, ?, ?, ?)`,
    [b.target_type, b.target_key, b.title_snapshot, b.context_label, b.created_at],
  );
}

export async function deleteBookmark(
  db: SQLiteDatabase,
  type: ContentTarget,
  key: string,
): Promise<void> {
  await db.runAsync('DELETE FROM bookmarks WHERE target_type = ? AND target_key = ?', [type, key]);
}
