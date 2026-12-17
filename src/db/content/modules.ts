import type { SQLiteDatabase } from 'expo-sqlite';

import { MODULE_TYPES, type ModuleType } from '../content-schema';
import { cached } from './cache';
import type { ModuleRow } from './types';

export type ContentMeta = Record<string, string>;

export function getMeta(db: SQLiteDatabase): Promise<ContentMeta> {
  return cached('meta', async () => {
    const rows = await db.getAllAsync<{ key: string; value: string }>(
      'SELECT key, value FROM meta',
    );
    return Object.fromEntries(rows.map((r) => [r.key, r.value]));
  });
}

/** Mục đang bật, chỉ gồm loại app hỗ trợ (BR-10). */
export function getActiveModules(db: SQLiteDatabase): Promise<ModuleRow[]> {
  return cached('modules', async () => {
    const rows = await db.getAllAsync<ModuleRow>(
      'SELECT key, type, title, tile_label, icon, accent_color, sort_order, description FROM modules WHERE is_active = 1 ORDER BY sort_order',
    );
    return rows.filter((m) => MODULE_TYPES.includes(m.type as ModuleType));
  });
}

export async function getModule(db: SQLiteDatabase, key: string): Promise<ModuleRow | null> {
  const all = await getActiveModules(db);
  return all.find((m) => m.key === key) ?? null;
}
