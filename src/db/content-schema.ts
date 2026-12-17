/**
 * Schema của content.db (docs/04 §2). Dùng cho app và test Node.
 * Đổi cấu trúc bảng ⇒ tăng CONTENT_SCHEMA_VERSION và cập nhật code đọc dữ liệu (docs/04 §1).
 * Không import gì; chỉ cú pháp TypeScript xóa được kiểu.
 */

export const CONTENT_SCHEMA_VERSION = 4;

export const MODULE_TYPES = ['document', 'library', 'songs', 'quiz'] as const;
export type ModuleType = (typeof MODULE_TYPES)[number];

/** Icon có sẵn trong app (docs/05 §2). Thêm icon mới cần sửa src/components/icons. */
export const MODULE_ICONS = [
  'rules-shield',
  'laptop-globe',
  'law-books',
  'music-notes',
  'quiz-check',
  'book',
  'flag',
  'anchor',
  'star',
] as const;
export type ModuleIcon = (typeof MODULE_ICONS)[number];

export const NODE_KINDS = ['part', 'chapter', 'section', 'article', 'subsection'] as const;
export type NodeKind = (typeof NODE_KINDS)[number];

export const CONTENT_DDL = `
PRAGMA foreign_keys = ON;

CREATE TABLE meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE modules (
  key          TEXT PRIMARY KEY,
  type         TEXT NOT NULL,
  title        TEXT NOT NULL,
  tile_label   TEXT NOT NULL,
  icon         TEXT NOT NULL,
  accent_color TEXT,
  sort_order   INTEGER NOT NULL,
  is_active    INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0,1)),
  description  TEXT
);

CREATE TABLE documents (
  key            TEXT PRIMARY KEY,
  title          TEXT NOT NULL,
  subtitle       TEXT,
  doc_type       TEXT,
  doc_number     TEXT,
  issuer         TEXT,
  issued_date    TEXT,
  description    TEXT,
  is_placeholder INTEGER NOT NULL DEFAULT 0 CHECK (is_placeholder IN (0,1))
);

CREATE TABLE module_documents (
  module_key   TEXT NOT NULL REFERENCES modules(key),
  document_key TEXT NOT NULL REFERENCES documents(key),
  sort_order   INTEGER NOT NULL,
  PRIMARY KEY (module_key, document_key)
);

CREATE TABLE nodes (
  key          TEXT PRIMARY KEY,
  document_key TEXT NOT NULL REFERENCES documents(key),
  parent_key   TEXT REFERENCES nodes(key),
  kind         TEXT NOT NULL,
  label        TEXT,
  title        TEXT,
  body         TEXT,
  depth        INTEGER NOT NULL,
  sort_order   INTEGER NOT NULL,
  is_readable  INTEGER NOT NULL CHECK (is_readable IN (0,1))
);
CREATE INDEX idx_nodes_doc    ON nodes(document_key, sort_order);
CREATE INDEX idx_nodes_parent ON nodes(parent_key, sort_order);

CREATE TABLE songs (
  key            TEXT PRIMARY KEY,
  module_key     TEXT NOT NULL REFERENCES modules(key),
  number         INTEGER NOT NULL,
  title          TEXT NOT NULL,
  composer       TEXT,
  key_signature  TEXT,
  lyrics         TEXT,
  audio_key      TEXT,
  audio_url      TEXT,
  duration_sec   INTEGER,
  is_placeholder INTEGER NOT NULL DEFAULT 0 CHECK (is_placeholder IN (0,1)),
  sort_order     INTEGER NOT NULL
);
CREATE INDEX idx_songs_module ON songs(module_key, sort_order);

CREATE TABLE quiz_sets (
  key         TEXT PRIMARY KEY,
  module_key  TEXT NOT NULL REFERENCES modules(key),
  title       TEXT NOT NULL,
  description TEXT,
  draw_count  INTEGER NOT NULL DEFAULT 10,
  sort_order  INTEGER NOT NULL
);

CREATE TABLE quiz_questions (
  key             TEXT PRIMARY KEY,
  set_key         TEXT NOT NULL REFERENCES quiz_sets(key),
  prompt          TEXT NOT NULL,
  explanation     TEXT,
  source_node_key TEXT REFERENCES nodes(key),
  fixed_order     INTEGER NOT NULL DEFAULT 0 CHECK (fixed_order IN (0,1)),
  sort_order      INTEGER NOT NULL
);

CREATE TABLE quiz_options (
  question_key TEXT NOT NULL REFERENCES quiz_questions(key),
  idx          INTEGER NOT NULL,
  text         TEXT NOT NULL,
  is_correct   INTEGER NOT NULL CHECK (is_correct IN (0,1)),
  PRIMARY KEY (question_key, idx)
);

CREATE VIRTUAL TABLE search_index USING fts5(
  target_type UNINDEXED,
  target_key  UNINDEXED,
  title_plain,
  body_plain,
  tokenize = 'unicode61'
);
`;
