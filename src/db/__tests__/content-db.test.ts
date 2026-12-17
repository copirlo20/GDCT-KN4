/**
 * Kiểm tra gói nội dung assets/db/content.db (docs/05 §6): đúng schema, đúng phiên bản app cần,
 * nội dung chỉ dùng cú pháp và icon app hỗ trợ, bài hát có nhạc đóng gói.
 * Chạy sau mỗi lần sửa content.db.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { DatabaseSync } from 'node:sqlite';

import { findUnsupportedSyntax, toPlainText } from '../../utils/markdown-lite.ts';
import { isLengthPreserving, normalizeVi } from '../../utils/normalizeVi.ts';
import {
  CONTENT_DDL,
  CONTENT_SCHEMA_VERSION,
  MODULE_ICONS,
  MODULE_TYPES,
  NODE_KINDS,
} from '../content-schema.ts';

const root = new URL('../../../', import.meta.url);
const read = (rel: string) => fs.readFileSync(new URL(rel, root), 'utf8');

const db = new DatabaseSync(new URL('assets/db/content.db', root), { readOnly: true });

type Row = Record<string, string | number | null>;
const all = (sql: string) => db.prepare(sql).all() as Row[];
const meta = Object.fromEntries(all('SELECT key, value FROM meta').map((r) => [r.key, r.value]));

/** Hằng chuỗi trong file TypeScript sinh sẵn (không import được vì có `require` asset). */
function stringConstantIn(file: string, name: string): string | undefined {
  return new RegExp(`export const ${name}\\b[^=]*= '([^']*)';`).exec(read(file))?.[1];
}

test('file nguyên vẹn, khóa ngoại hợp lệ', () => {
  assert.equal(db.prepare('PRAGMA integrity_check').get()?.integrity_check, 'ok');
  assert.deepEqual(all('PRAGMA foreign_key_check'), []);
});

test('phiên bản schema và nội dung khớp app', () => {
  assert.equal(Number(meta.schema_version), CONTENT_SCHEMA_VERSION);
  assert.equal(
    meta.content_version,
    stringConstantIn('src/generated/content-meta.ts', 'CONTENT_VERSION'),
  );
});

test('cấu trúc bảng đúng CONTENT_DDL', () => {
  const ref = new DatabaseSync(':memory:');
  ref.exec(CONTENT_DDL);
  const columns = (d: DatabaseSync) => {
    const tables = d
      .prepare(
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'search_index_%' ORDER BY name",
      )
      .all()
      .map((r) => String(r.name));
    return Object.fromEntries(
      tables.map((t) => [
        t,
        d
          .prepare(`PRAGMA table_info(${t})`)
          .all()
          .map((c) => `${c.name} ${c.type}`),
      ]),
    );
  };
  assert.deepEqual(columns(db), columns(ref));
  ref.close();
});

test('mục tiện ích chỉ dùng loại và icon app hỗ trợ', () => {
  for (const m of all('SELECT key, type, icon FROM modules')) {
    assert.ok(MODULE_TYPES.includes(m.type as never), `${m.key}: loại ${m.type}`);
    assert.ok(MODULE_ICONS.includes(m.icon as never), `${m.key}: icon ${m.icon}`);
  }
});

test('nội dung văn bản chỉ dùng Markdown rút gọn và giữ độ dài khi bỏ dấu', () => {
  for (const n of all('SELECT key, kind, label, title, body FROM nodes')) {
    assert.ok(NODE_KINDS.includes(n.kind as never), `${n.key}: loại nút ${n.kind}`);
    const body = String(n.body ?? '');
    assert.deepEqual(findUnsupportedSyntax(body), [], String(n.key));
    for (const text of [n.label, n.title, body]) {
      if (text) assert.ok(isLengthPreserving(String(text)), `${n.key}: ${text}`);
    }
  }
});

test('chỉ mục tìm kiếm khớp nội dung', () => {
  const index = new Map(
    all('SELECT target_type, target_key, title_plain, body_plain FROM search_index').map((r) => [
      `${r.target_type}:${r.target_key}`,
      r,
    ]),
  );
  const expected = [
    ...all('SELECT key, label, title, body FROM nodes WHERE is_readable = 1').map((n) => ({
      id: `node:${n.key}`,
      title: [n.label, n.title].filter(Boolean).join(' '),
      body: String(n.body ?? ''),
    })),
    ...all('SELECT key, title, lyrics FROM songs').map((s) => ({
      id: `song:${s.key}`,
      title: String(s.title),
      body: String(s.lyrics ?? ''),
    })),
  ];
  assert.equal(index.size, expected.length);
  for (const e of expected) {
    const row = index.get(e.id);
    assert.ok(row, `thiếu ${e.id}`);
    assert.equal(row.title_plain, normalizeVi(e.title), e.id);
    assert.equal(row.body_plain, normalizeVi(toPlainText(e.body)), e.id);
  }
});

test('bài hát có lời và có file nhạc đóng gói', () => {
  const audioMap = read('src/generated/audio-map.ts');
  for (const s of all('SELECT key, audio_key, lyrics FROM songs WHERE is_placeholder = 0')) {
    assert.ok(String(s.lyrics ?? '').trim(), `${s.key}: chưa có lời`);
    if (s.audio_key) {
      assert.ok(audioMap.includes(`'${s.audio_key}': require(`), `${s.key}: thiếu trong AUDIO_MAP`);
      assert.ok(
        fs.existsSync(new URL(`assets/audio/${s.audio_key}.mp3`, root)),
        `${s.key}: thiếu MP3`,
      );
    }
  }
});
