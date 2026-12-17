import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { MIGRATIONS_TABLE_DDL, USER_MIGRATIONS, pendingMigrations } from '../user-migrations.ts';

function migrate(db: DatabaseSync) {
  db.exec(MIGRATIONS_TABLE_DDL);
  const applied = db
    .prepare('SELECT version FROM schema_migrations')
    .all()
    .map((r) => Number(r.version));
  for (const m of pendingMigrations(applied)) {
    db.exec('BEGIN');
    db.exec(m.sql);
    db.prepare('INSERT INTO schema_migrations(version, applied_at) VALUES (?, ?)').run(
      m.version,
      new Date().toISOString(),
    );
    db.exec('COMMIT');
  }
}

test('số hiệu migration tăng dần, không trùng', () => {
  const versions = USER_MIGRATIONS.map((m) => m.version);
  assert.deepEqual(
    versions,
    [...new Set(versions)].sort((a, b) => a - b),
  );
  assert.equal(versions[0], 1);
});

test('chạy migration trên DB trống và chạy lại không lỗi', () => {
  const db = new DatabaseSync(':memory:');
  migrate(db);
  migrate(db);
  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
    .all()
    .map((r) => r.name);
  for (const t of ['bookmarks', 'quiz_attempts', 'schema_migrations', 'settings']) {
    assert.ok(tables.includes(t), t);
  }
  assert.equal(pendingMigrations([1]).length, USER_MIGRATIONS.length - 1);
});
