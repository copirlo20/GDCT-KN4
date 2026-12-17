import type { SQLiteDatabase } from 'expo-sqlite';

import { cached } from './cache';
import type { SongRow } from './types';

export function getSongs(db: SQLiteDatabase, moduleKey: string): Promise<SongRow[]> {
  return cached(`songs:${moduleKey}`, () =>
    db.getAllAsync<SongRow>('SELECT * FROM songs WHERE module_key = ? ORDER BY sort_order', [
      moduleKey,
    ]),
  );
}

export function getSong(db: SQLiteDatabase, key: string): Promise<SongRow | null> {
  return cached(`song:${key}`, () =>
    db.getFirstAsync<SongRow>('SELECT * FROM songs WHERE key = ?', [key]),
  );
}
