import type { SQLiteDatabase } from 'expo-sqlite';
import { create } from 'zustand';

import type { ContentTarget } from '@/db/content/types';
import { deleteBookmark, listBookmarks, saveBookmark, type Bookmark } from '@/db/user/bookmarks';

let userDb: SQLiteDatabase | null = null;

export const bookmarkId = (type: ContentTarget, key: string) => `${type}:${key}`;

type BookmarkState = {
  items: Bookmark[];
  ids: Set<string>;
  hydrate: (db: SQLiteDatabase) => Promise<void>;
  add: (b: Omit<Bookmark, 'created_at'>) => Promise<void>;
  remove: (type: ContentTarget, key: string) => Promise<Bookmark | null>;
  restore: (b: Bookmark) => Promise<void>;
};

function index(items: Bookmark[]): Pick<BookmarkState, 'items' | 'ids'> {
  const sorted = [...items].sort((a, b) => b.created_at.localeCompare(a.created_at));
  return {
    items: sorted,
    ids: new Set(sorted.map((b) => bookmarkId(b.target_type, b.target_key))),
  };
}

/** Đánh dấu (F07), đồng bộ giữa màn đọc, mục lục và tab Đã lưu. Lưu trong user.db (BR-08). */
export const useBookmarks = create<BookmarkState>((set, get) => ({
  items: [],
  ids: new Set(),
  hydrate: async (db) => {
    userDb = db;
    set(index(await listBookmarks(db)));
  },
  add: async (b) => {
    const full: Bookmark = { ...b, created_at: new Date().toISOString() };
    if (userDb) await saveBookmark(userDb, full);
    set(
      index([
        ...get().items.filter(
          (x) =>
            bookmarkId(x.target_type, x.target_key) !== bookmarkId(b.target_type, b.target_key),
        ),
        full,
      ]),
    );
  },
  remove: async (type, key) => {
    const found = get().items.find((x) => x.target_type === type && x.target_key === key) ?? null;
    if (userDb) await deleteBookmark(userDb, type, key);
    set(index(get().items.filter((x) => !(x.target_type === type && x.target_key === key))));
    return found;
  },
  restore: async (b) => {
    if (userDb) await saveBookmark(userDb, b);
    set(index([...get().items, b]));
  },
}));
