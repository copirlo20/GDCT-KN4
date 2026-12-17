/**
 * Migration của user.db (docs/04 §3). Migration ĐÃ PHÁT HÀNH thì không được sửa — chỉ thêm mới (CR-10).
 * Không import gì; được kiểm thử bằng node:sqlite.
 */

export type Migration = { version: number; name: string; sql: string };

export const USER_MIGRATIONS: Migration[] = [
  {
    version: 1,
    name: 'init',
    sql: `
CREATE TABLE settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE bookmarks (
  target_type    TEXT NOT NULL,
  target_key     TEXT NOT NULL,
  title_snapshot TEXT NOT NULL,
  context_label  TEXT,
  created_at     TEXT NOT NULL,
  PRIMARY KEY (target_type, target_key)
);

CREATE TABLE quiz_attempts (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  set_key     TEXT NOT NULL,
  started_at  TEXT NOT NULL,
  finished_at TEXT NOT NULL,
  total       INTEGER NOT NULL,
  correct     INTEGER NOT NULL
);
CREATE INDEX idx_attempts_set ON quiz_attempts(set_key, finished_at);
`,
  },
];

export const MIGRATIONS_TABLE_DDL = `
CREATE TABLE IF NOT EXISTS schema_migrations (
  version    INTEGER PRIMARY KEY,
  applied_at TEXT NOT NULL
);`;

/** Các migration còn thiếu, theo thứ tự tăng dần. */
export function pendingMigrations(appliedVersions: number[]): Migration[] {
  const applied = new Set(appliedVersions);
  return USER_MIGRATIONS.filter((m) => !applied.has(m.version)).sort(
    (a, b) => a.version - b.version,
  );
}
