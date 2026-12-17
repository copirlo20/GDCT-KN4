import { importDatabaseFromAssetAsync, openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

import { CONTENT_DB_ASSET, CONTENT_VERSION } from '@/generated/content-meta';

import { clearContentCache } from './content/cache';
import { CONTENT_SCHEMA_VERSION } from './content-schema';
import { MIGRATIONS_TABLE_DDL, pendingMigrations } from './user-migrations';

export const CONTENT_DB_NAME = 'content.db';
export const USER_DB_NAME = 'user.db';
const INSTALLED_VERSION_KEY = 'installed_content_version';

export type BootstrapErrorCode =
  'E-USER-DB' | 'E-CONTENT-INSTALL' | 'E-SCHEMA' | 'E-CONTENT-VERSION';

export class BootstrapError extends Error {
  code: BootstrapErrorCode;
  constructor(code: BootstrapErrorCode, message: string) {
    super(message);
    this.code = code;
  }
}

export type Databases = {
  content: SQLiteDatabase;
  user: SQLiteDatabase;
  /** true nếu lần khởi động này vừa cài/ghi đè content.db. */
  installedNow: boolean;
};

/** Chạy các migration còn thiếu của user.db (docs/04 §3, CR-10). */
export async function migrateUserDb(db: SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync(MIGRATIONS_TABLE_DDL);
  const rows = await db.getAllAsync<{ version: number }>('SELECT version FROM schema_migrations');
  for (const m of pendingMigrations(rows.map((r) => r.version))) {
    await db.withExclusiveTransactionAsync(async (tx) => {
      await tx.execAsync(m.sql);
      await tx.runAsync('INSERT INTO schema_migrations(version, applied_at) VALUES (?, ?)', [
        m.version,
        new Date().toISOString(),
      ]);
    });
  }
}

async function readMeta(db: SQLiteDatabase, key: string): Promise<string | null> {
  const row = await db.getFirstAsync<{ value: string }>('SELECT value FROM meta WHERE key = ?', [
    key,
  ]);
  return row?.value ?? null;
}

/**
 * Luồng khởi động (docs/03 §4):
 *   mở user.db → migration → so installed_content_version với CONTENT_VERSION
 *   → ghi đè content.db từ asset nếu khác → kiểm tra schema/phiên bản → trả về 2 kết nối.
 */
export async function bootstrapDatabases(
  options: { forceReinstall?: boolean } = {},
): Promise<Databases> {
  // Kết quả truy vấn cũ có thể thuộc content.db trước khi cài lại.
  clearContentCache();
  let user: SQLiteDatabase;
  try {
    user = await openDatabaseAsync(USER_DB_NAME);
    await migrateUserDb(user);
  } catch (e) {
    throw new BootstrapError('E-USER-DB', `Không mở được dữ liệu người dùng: ${String(e)}`);
  }

  const installed = await user.getFirstAsync<{ value: string }>(
    'SELECT value FROM settings WHERE key = ?',
    [INSTALLED_VERSION_KEY],
  );
  const mustInstall = options.forceReinstall === true || installed?.value !== CONTENT_VERSION;

  let content: SQLiteDatabase;
  try {
    // forceOverwrite=false vẫn tự sao chép khi file content.db chưa tồn tại.
    await importDatabaseFromAssetAsync(CONTENT_DB_NAME, {
      assetId: CONTENT_DB_ASSET,
      forceOverwrite: mustInstall,
    });
    content = await openDatabaseAsync(CONTENT_DB_NAME, { useNewConnection: mustInstall });
    await content.execAsync('PRAGMA query_only = ON;');
  } catch (e) {
    throw new BootstrapError('E-CONTENT-INSTALL', `Không cài được dữ liệu nội dung: ${String(e)}`);
  }

  const schema = Number(await readMeta(content, 'schema_version'));
  if (schema !== CONTENT_SCHEMA_VERSION) {
    throw new BootstrapError(
      'E-SCHEMA',
      `content.db schema ${schema} không khớp app (${CONTENT_SCHEMA_VERSION})`,
    );
  }
  const version = await readMeta(content, 'content_version');
  if (version !== CONTENT_VERSION) {
    throw new BootstrapError(
      'E-CONTENT-VERSION',
      `content.db phiên bản ${version}, app cần ${CONTENT_VERSION}`,
    );
  }

  if (mustInstall) {
    await user.runAsync('INSERT OR REPLACE INTO settings(key, value) VALUES (?, ?)', [
      INSTALLED_VERSION_KEY,
      CONTENT_VERSION,
    ]);
  }
  return { content, user, installedNow: mustInstall };
}
