import type { SQLiteDatabase } from 'expo-sqlite';
import { create } from 'zustand';

import { getAllSettings, setSetting } from '@/db/user/settings';
import { DEFAULT_FONT_SCALE_INDEX, FONT_SCALES } from '@/theme/tokens';

export type ThemeMode = 'system' | 'light' | 'dark';
const THEME_MODES: ThemeMode[] = ['system', 'light', 'dark'];

type SettingsState = {
  fontScaleIndex: number;
  themeMode: ThemeMode;
  hydrate: (db: SQLiteDatabase) => Promise<void>;
  setFontScaleIndex: (index: number) => void;
  setThemeMode: (mode: ThemeMode) => void;
};

let userDb: SQLiteDatabase | null = null;

function persist(key: string, value: string) {
  if (userDb) void setSetting(userDb, key, value).catch(() => undefined);
}

/** Cài đặt hiển thị (FR-08, FR-09), lưu trong user.db. */
export const useSettings = create<SettingsState>((set) => ({
  fontScaleIndex: DEFAULT_FONT_SCALE_INDEX,
  themeMode: 'system',
  hydrate: async (db) => {
    userDb = db;
    const s = await getAllSettings(db);
    const idx = Number(s.font_scale_index);
    const mode = s.theme as ThemeMode;
    set({
      fontScaleIndex:
        Number.isInteger(idx) && idx >= 0 && idx < FONT_SCALES.length
          ? idx
          : DEFAULT_FONT_SCALE_INDEX,
      themeMode: THEME_MODES.includes(mode) ? mode : 'system',
    });
  },
  setFontScaleIndex: (index) => {
    const clamped = Math.max(0, Math.min(FONT_SCALES.length - 1, Math.round(index)));
    set({ fontScaleIndex: clamped });
    persist('font_scale_index', String(clamped));
  },
  setThemeMode: (mode) => {
    set({ themeMode: mode });
    persist('theme', mode);
  },
}));
