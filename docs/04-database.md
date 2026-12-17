# 04 — Cơ sở dữ liệu

DDL gốc nằm ở `src/db/content-schema.ts` (`content.db`) và `src/db/user-migrations.ts` (`user.db`); tài liệu này giải thích ý nghĩa các bảng. Phiên bản hiện tại: schema `content.db` = 4, nội dung `1.0`, `user.db` = migration 1. Schema 4 bỏ cột `songs.lyric_cues` của schema 3 (D42).

## 1. Phiên bản

| Khái niệm | Lưu ở | Khi nào tăng |
|-----------|-------|--------------|
| `schema_version` (số nguyên) | bảng `meta` của `content.db`; hằng `CONTENT_SCHEMA_VERSION` trong `src/db/content-schema.ts` | Khi cấu trúc bảng của `content.db` thay đổi (thêm bảng/cột, đổi ý nghĩa). Đổi giá trị này **bắt buộc** phải sửa code |
| `content_version` (chuỗi dạng `1.0`, `1.1`…, hiển thị ở Cài đặt) | bảng `meta` của `content.db`; hằng `CONTENT_VERSION` trong `src/generated/content-meta.ts` (hai giá trị phải giống hệt nhau) | Mỗi lần phát hành có thay đổi nội dung. App so sánh bằng/khác, không so lớn/nhỏ: chỉ cần chuỗi mới khác chuỗi cũ |
| Migration `user.db` | `src/db/user-migrations.ts` (mảng `USER_MIGRATIONS`, đánh số tăng dần) | Khi đổi cấu trúc dữ liệu người dùng |

Ràng buộc: app chỉ mở `content.db` có `schema_version` **bằng đúng** `SCHEMA_VERSION`. Vì DB và app luôn được đóng gói cùng nhau, lệch phiên bản nghĩa là lỗi build và bị bắt trong kiểm thử.

## 2. `content.db` (chỉ đọc)

```sql
PRAGMA foreign_keys = ON;

-- Thông tin chung và chữ hiển thị trên trang chủ
CREATE TABLE meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
-- Khóa bắt buộc:
--   schema_version, content_version, release_date (YYYY-MM-DD), release_note,
--   build_mode ('development' | 'production')
--   home.unit_name      = 'CHI ĐỘI KIỂM NGƯ SỐ 4'
--   home.title_line1    = 'CÁC QUY TẮC ỨNG XỬ'
--   home.title_line2    = 'TRONG CHI ĐỘI KIỂM NGƯ SỐ 4'
--   home.section_title  = 'TIỆN ÍCH'
--   about.publisher     = đơn vị biên soạn

-- Các ô tiện ích trên trang chủ
CREATE TABLE modules (
  key          TEXT PRIMARY KEY,                 -- 'general-conduct'
  type         TEXT NOT NULL,                    -- 'document' | 'library' | 'songs' | 'quiz'
  title        TEXT NOT NULL,                    -- tiêu đề trên header
  tile_label   TEXT NOT NULL,                    -- nhãn trên ô (có thể có '\n' để ngắt dòng)
  icon         TEXT NOT NULL,                    -- key trong bộ icon của app
  accent_color TEXT,                             -- '#RRGGBB' hoặc NULL
  sort_order   INTEGER NOT NULL,
  is_active    INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0,1)),
  description  TEXT
);

-- Văn bản (dùng cho cả document và library)
CREATE TABLE documents (
  key            TEXT PRIMARY KEY,               -- 'decision-2775'
  title          TEXT NOT NULL,
  subtitle       TEXT,
  doc_type       TEXT,                           -- 'Luật' | 'Quyết định' | 'Thông tư' | 'Bài giảng' ...
  doc_number     TEXT,                           -- '2775/QĐ-BQP'
  issuer         TEXT,
  issued_date    TEXT,                           -- 'YYYY-MM-DD' hoặc NULL
  description    TEXT,
  is_placeholder INTEGER NOT NULL DEFAULT 0 CHECK (is_placeholder IN (0,1))
);

-- Văn bản thuộc mục nào (nhiều–nhiều)
CREATE TABLE module_documents (
  module_key   TEXT NOT NULL REFERENCES modules(key),
  document_key TEXT NOT NULL REFERENCES documents(key),
  sort_order   INTEGER NOT NULL,
  PRIMARY KEY (module_key, document_key)
);

-- Cây nội dung của văn bản
CREATE TABLE nodes (
  key          TEXT PRIMARY KEY,                 -- 'decision-2775/article-08'
  document_key TEXT NOT NULL REFERENCES documents(key),
  parent_key   TEXT REFERENCES nodes(key),
  kind         TEXT NOT NULL,                    -- 'part' | 'chapter' | 'section' | 'article' | 'subsection'
  label        TEXT,                             -- 'Chương II', 'Điều 8', '2.', 'a)'
  title        TEXT,                             -- 'Quy tắc bảo vệ bí mật quân sự'
  body         TEXT,                             -- Markdown rút gọn, NULL nếu chỉ là nhóm
  depth        INTEGER NOT NULL,                 -- 1 = cấp cao nhất
  sort_order   INTEGER NOT NULL,                 -- thứ tự duyệt theo chiều sâu trong cả văn bản
  is_readable  INTEGER NOT NULL CHECK (is_readable IN (0,1))  -- 1 khi body khác rỗng
);
CREATE INDEX idx_nodes_doc    ON nodes(document_key, sort_order);
CREATE INDEX idx_nodes_parent ON nodes(parent_key, sort_order);

-- Bài hát
CREATE TABLE songs (
  key            TEXT PRIMARY KEY,               -- 'song-01'
  module_key     TEXT NOT NULL REFERENCES modules(key),
  number         INTEGER NOT NULL,
  title          TEXT NOT NULL,
  composer       TEXT,
  key_signature  TEXT,                           -- giọng hát: 'G', 'Am', 'Cm'… (schema 2)
  lyrics         TEXT,                           -- Markdown rút gọn
  audio_key      TEXT,                           -- khóa trong audio-map (MP3 đóng gói); NULL = không đóng gói
  audio_url      TEXT,                           -- link https phát trực tuyến (schema 2, D30); app ưu tiên audio_key
  duration_sec   INTEGER,
  is_placeholder INTEGER NOT NULL DEFAULT 0 CHECK (is_placeholder IN (0,1)),
  sort_order     INTEGER NOT NULL
);
CREATE INDEX idx_songs_module ON songs(module_key, sort_order);

-- Trắc nghiệm (schema đã sẵn sàng; chưa có dữ liệu và giao diện ở 1.0)
CREATE TABLE quiz_sets (
  key         TEXT PRIMARY KEY,                  -- 'quiz-digital-environment'
  module_key  TEXT NOT NULL REFERENCES modules(key),
  title       TEXT NOT NULL,
  description TEXT,
  draw_count  INTEGER NOT NULL DEFAULT 10,
  sort_order  INTEGER NOT NULL
);

CREATE TABLE quiz_questions (
  key             TEXT PRIMARY KEY,              -- 'gen-001'
  set_key         TEXT NOT NULL REFERENCES quiz_sets(key),
  prompt          TEXT NOT NULL,
  explanation     TEXT,
  source_node_key TEXT REFERENCES nodes(key),
  fixed_order     INTEGER NOT NULL DEFAULT 0 CHECK (fixed_order IN (0,1)),
  sort_order      INTEGER NOT NULL
);

CREATE TABLE quiz_options (
  question_key TEXT NOT NULL REFERENCES quiz_questions(key),
  idx          INTEGER NOT NULL,                 -- 0..n-1 theo thứ tự gốc
  text         TEXT NOT NULL,
  is_correct   INTEGER NOT NULL CHECK (is_correct IN (0,1)),
  PRIMARY KEY (question_key, idx)
);

-- Chỉ mục tìm kiếm (FTS5). Cột *_plain đã bỏ dấu + chữ thường.
CREATE VIRTUAL TABLE search_index USING fts5(
  target_type UNINDEXED,   -- 'node' | 'song'
  target_key  UNINDEXED,
  title_plain,
  body_plain,
  tokenize = 'unicode61'
);
```

Sau khi sửa dữ liệu, chạy `PRAGMA integrity_check`, `PRAGMA foreign_key_check`, rồi `VACUUM`; **không** đặt `journal_mode = WAL` cho file asset (tài liệu 05 §6).

### 2.1 Truy vấn mẫu

```sql
-- Trang chủ
SELECT * FROM modules WHERE is_active = 1 ORDER BY sort_order;

-- Mục lục
SELECT key, parent_key, kind, label, title, depth, is_readable
FROM nodes WHERE document_key = ? ORDER BY sort_order;

-- Mục trước / sau (chỉ các mục đọc được)
SELECT key, label FROM nodes
WHERE document_key = ? AND is_readable = 1 AND sort_order < ?
ORDER BY sort_order DESC LIMIT 1;

-- Tìm kiếm
SELECT target_type, target_key, bm25(search_index, 0, 0, 3.0, 1.0) AS rank
FROM search_index WHERE search_index MATCH ?   -- ví dụ: '"bi"* "mat"*'
ORDER BY rank LIMIT 50;
```

## 3. `user.db` (đọc/ghi)

```sql
-- Migration 1 (init)
CREATE TABLE schema_migrations (
  version    INTEGER PRIMARY KEY,
  applied_at TEXT NOT NULL
);

CREATE TABLE settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
-- font_scale_index           '0'..'4' (mặc định '1')
-- theme                      'system' | 'light' | 'dark'
-- installed_content_version  phiên bản nội dung đã cài, ví dụ '1.0'

CREATE TABLE bookmarks (
  target_type    TEXT NOT NULL,                  -- 'node' | 'song'
  target_key     TEXT NOT NULL,
  title_snapshot TEXT NOT NULL,                  -- để vẫn hiện được tên khi nội dung bị xóa
  context_label  TEXT,                           -- tên văn bản / 'Bài hát'
  created_at     TEXT NOT NULL,
  PRIMARY KEY (target_type, target_key)
);

-- Lịch sử trắc nghiệm: bảng đã tạo sẵn, chưa dùng ở 1.0
CREATE TABLE quiz_attempts (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  set_key     TEXT NOT NULL,
  started_at  TEXT NOT NULL,
  finished_at TEXT NOT NULL,
  total       INTEGER NOT NULL,
  correct     INTEGER NOT NULL
);
CREATE INDEX idx_attempts_set ON quiz_attempts(set_key, finished_at);
```

- Migration chạy trong transaction theo thứ tự số và ghi vào `schema_migrations`. Migration đã phát hành thì **không sửa**, chỉ thêm migration mới (CR-10).
- `user.db` bật `journal_mode = WAL`.

## 4. Quy ước khóa

Mọi khóa viết bằng tiếng Anh, `kebab-case`, chỉ gồm `[a-z0-9-/]`.

| Thực thể | Mẫu | Ví dụ |
|----------|-----|-------|
| Mục | `kebab-case` | `general-conduct`, `digital-environment`, `legal-library`, `songs`, `quiz` |
| Văn bản | `kebab-case`, có số hiệu nếu có | `decision-2775`, `conduct-lecture`, `cybersecurity-law-116-2025` |
| Nút | `<document_key>/<id>`, trong đó `id` được khai báo tường minh trong file nguồn: `chapter-N`, `article-NN`, `section-N`, `section-Nx` | `decision-2775/chapter-2`, `decision-2775/article-08`, `conduct-lecture/section-2a` |
| Bài hát | `song-NN` | `song-01` … `song-15` |
| Bộ đề / câu hỏi | `quiz-<chủ đề>` / `<tiền tố>-NNN` | `quiz-general` / `gen-001` |

Khóa đã phát hành là **bất biến** (BR-07): sửa tiêu đề, nội dung hay thứ tự thì được, đổi khóa thì không. Bộ khóa hiện tại được chốt ở phiên bản 1.0 (nội dung 1.0, xem tài liệu 08 D38).
