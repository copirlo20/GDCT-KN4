# 05 — Nội dung đóng gói và cách cập nhật

Toàn bộ nội dung của app (mục, văn bản, bài hát, chỉ mục tìm kiếm) nằm trong **một file SQLite đã build sẵn**: `assets/db/content.db`, cùng 15 file nhạc trong `assets/audio/`. Dự án **không còn thư mục nguồn nội dung hay công cụ build**: đây là bộ nội dung chính thức của phiên bản 1.0 (nội dung 1.0), được đóng gói thẳng vào app. Khi cần thay nội dung thì sửa trực tiếp các file trong `assets/` theo §6.

> Bản gốc của nội dung (Markdown/JSON, công cụ nhập Word, công cụ ước lượng lời chạy) đã được loại bỏ khi hoàn thiện 1.0 — xem tài liệu 08, D39. Mọi văn bản và lời bài hát vẫn đọc lại được từ `content.db` (bảng `nodes.body`, `songs.lyrics`).

## 1. Thành phần của gói nội dung

| Thành phần | Vị trí | Vai trò |
|------------|--------|---------|
| `content.db` | `assets/db/content.db` | CSDL chỉ đọc, cấu trúc ở tài liệu 04 |
| Nhạc | `assets/audio/song-01.mp3` … `song-15.mp3` | MP3 128 kbps, 44.1 kHz, tổng khoảng 51 MB |
| Bảng ánh xạ nhạc | `src/generated/audio-map.ts` | `audio_key → require(...)`; Metro chỉ đóng gói được `require` tĩnh |
| Phiên bản nội dung | `src/generated/content-meta.ts` | `CONTENT_VERSION` (hiện là `'1.0'`) phải giống hệt `meta.content_version` trong DB; app dùng nó để quyết định có ghi đè `content.db` đã cài hay không (tài liệu 03 §4) |
| Ảnh, font | `assets/images/`, `assets/fonts/` | Logo, ảnh tàu, icon, splash, font nhúng |

## 2. Các ô tiện ích (bảng `modules`)

Thứ tự `sort_order` là thứ tự hiển thị trên trang chủ. Hiện có 5 ô:

| `key` | `type` | Hiển thị | Nội dung |
|-------|--------|----------|----------|
| `general-conduct` | `document` | Có | `conduct-lecture` |
| `digital-environment` | `document` | Có | `decision-2775` |
| `legal-library` | `library` | Có | `decision-2775` và 6 văn bản giữ chỗ |
| `songs` | `songs` | Có | 15 bài hát |
| `quiz` | `quiz` | **Ẩn** (`is_active = 0`) | Chưa có bộ câu hỏi (tài liệu 01 §3.2) |

- `type` chỉ nhận `document`, `library`, `songs`, `quiz`. Một `document` có đúng 1 văn bản thì mở thẳng mục lục.
- `icon` chỉ nhận các giá trị có sẵn trong app: `rules-shield`, `laptop-globe`, `law-books`, `music-notes`, `quiz-check`, `book`, `flag`, `anchor`, `star`. Cần icon mới thì phải sửa `src/components/icons/module-icons.tsx` và danh sách `MODULE_ICONS` trong `src/db/content-schema.ts`. Icon lạ được thay bằng `book` (BR-10).
- `tile_label` có thể chứa `\n` để ngắt dòng trên ô.
- Muốn ẩn một ô thì đặt `is_active = 0`; muốn hiện lại thì đặt `1`.

## 3. Văn bản

Mỗi văn bản là một hàng trong `documents` và một cây trong `nodes`.

### 3.1 Thông tin văn bản

| Cột | Ví dụ |
|-----|-------|
| `key` | `decision-2775` |
| `title` / `subtitle` | "Quy tắc ứng xử văn hóa trên môi trường số trong Quân đội nhân dân Việt Nam" / "Ban hành kèm theo Quyết định số 2775/QĐ-BQP ngày 29/5/2026 của Bộ trưởng Bộ Quốc phòng" |
| `doc_type` | `Quyết định`, `Luật`, `Thông tư`, `Bài giảng` |
| `doc_number`, `issuer`, `issued_date` | `2775/QĐ-BQP`, `Bộ trưởng Bộ Quốc phòng`, `2026-05-29` |
| `is_placeholder` | `1` với văn bản chưa có toàn văn: app hiển thị nhãn "Chờ bổ sung toàn văn" và không mở được (BR-02) |

### 3.2 Cây nút

- `kind` ∈ `part`, `chapter`, `section`, `article`, `subsection`; `depth` bắt đầu từ 1; `sort_order` là thứ tự duyệt theo chiều sâu trong cả văn bản.
- `label` là phần nhãn ("Chương I", "Điều 8.", "2.", "a)"), `title` là tiêu đề, `body` là nội dung dạng Markdown rút gọn (§3.3). Nút chỉ làm nhóm (ví dụ chương) có `body` rỗng và `is_readable = 0`.
- Khóa nút có dạng `<document_key>/<id>`, `id` theo quy ước tài liệu 04 §4: `chapter-N`, `article-NN`, `section-N`, `section-Nx` (ví dụ `decision-2775/article-08`, `conduct-lecture/section-2a`).
- Với 29 trong 36 nút có `is_readable = 1`; nút Trước/Sau chỉ đi qua các nút đọc được.

### 3.3 Markdown rút gọn

Dùng trong `nodes.body` và `songs.lyrics`; bộ phân tích là `src/utils/markdown-lite.ts` (cùng bộ dùng để hiển thị và để tạo văn bản thuần cho tìm kiếm).

| Cú pháp | Hiển thị |
|---------|----------|
| Đoạn văn, cách nhau bằng một dòng trống | Đoạn văn |
| `- nội dung` | Gạch đầu dòng "•" |
| `1. nội dung` | Khoản đánh số, **giữ nguyên số gốc** (không tự đánh lại) |
| `a) nội dung` | Điểm a), b)… thụt lề một cấp |
| `**đậm**`, `*nghiêng*` | Chữ đậm, chữ nghiêng |
| `> trích dẫn` | Khung trích dẫn (lời dẫn, ghi chú; điệp khúc trong lời bài hát) |

**Không** hỗ trợ: bảng, hình ảnh, liên kết, HTML. Hàm `findUnsupportedSyntax()` trong cùng file dùng để kiểm tra một đoạn nội dung mới.

## 4. Bài hát

Mỗi bài là một hàng trong `songs` (cột xem tài liệu 04 §2):

- `key` = `song-NN`; `number`, `title`, `composer`, `key_signature` (giọng: `G`, `Am`, `Cm`, `F#`, `Bb`…).
- `lyrics`: mỗi câu hát một dòng, các khổ cách nhau một dòng trống; dòng điệp khúc có thể bắt đầu bằng `> `.
- `audio_key`: khóa trong `AUDIO_MAP` (phải có file `assets/audio/<audio_key>.mp3`). `audio_url`: link `https` trỏ thẳng tới file MP3 để phát trực tuyến (D30, chỉ dùng cho bài bổ sung sau; link chia sẻ thư mục OneDrive không dùng được). Có cả hai thì app ưu tiên file đóng gói.
- `duration_sec`: tùy chọn; để trống thì danh sách không hiện thời lượng, trình phát vẫn tự lấy thời lượng thật.
- File nhạc: MP3, 96–128 kbps, 44.1 kHz, ≤ 5 MB. Nén từ bản gốc:
  `ffmpeg -i goc.mp3 -map 0:a -map_metadata -1 -codec:a libmp3lame -b:a 128k -ar 44100 song-NN.mp3`

Lời hiển thị tĩnh ở màn bài hát, không chạy theo nhạc (D42).

## 5. Trắc nghiệm (chưa dùng ở 1.0)

Các bảng `quiz_sets`, `quiz_questions`, `quiz_options` đã có trong `content.db` nhưng để trống (tài liệu 04 §2). Khi làm tính năng, mỗi câu hỏi cần: đúng một đáp án đúng (`is_correct`), 2–4 đáp án, `source_node_key` trỏ tới một nút có thật (BR-05), `fixed_order = 1` với câu có đáp án kiểu "Cả A và B" hoặc "Tất cả các đáp án trên". Chỉ câu đã được đơn vị duyệt mới được đưa vào (BR-04).

## 6. Cập nhật nội dung

Vì không còn công cụ build, người cập nhật phải tự giữ các điều kiện sau. Nên làm trên một bản sao của `content.db` và dùng SQLite 3.35+ có FTS5 (hoặc Node ≥ 22.18 với `node:sqlite`).

1. **Sửa dữ liệu** trong các bảng ở tài liệu 04. Giữ nguyên văn tài liệu nguồn (BR-01); không đổi khóa đã phát hành (BR-07).
2. **Dựng lại chỉ mục tìm kiếm** cho mọi nút đọc được và mọi bài hát đã sửa. Mỗi hàng `search_index` gồm:
   - `target_type` = `node` hoặc `song`, `target_key` = khóa;
   - `title_plain` = `normalizeVi(label + ' ' + title)` với nút, `normalizeVi(title)` với bài hát;
   - `body_plain` = `normalizeVi(toPlainText(body))` (nút) hoặc `normalizeVi(toPlainText(lyrics))` (bài hát).
   Dùng đúng hai hàm `normalizeVi` và `toPlainText` trong `src/utils/` (chạy bằng Node được), và chỉ nhận văn bản đã chuẩn hóa Unicode NFC. Kết quả mẫu: nút `decision-2775/article-08` có `title_plain` = `dieu 8. quy tac bao ve bi mat quan su`.
3. **Đổi phiên bản:** đặt `meta.content_version` và `CONTENT_VERSION` trong `src/generated/content-meta.ts` về cùng một chuỗi phiên bản mới (ví dụ `1.0` → `1.1`), cập nhật `meta.release_date`, `meta.release_note`. Nếu quên đổi, máy đã cài sẽ không nhận DB mới.
4. **Thêm / đổi nhạc:** chép MP3 vào `assets/audio/`, đặt `songs.audio_key`, thêm dòng `'<key>': require('../../assets/audio/<key>.mp3'),` vào `src/generated/audio-map.ts`.
5. **Kiểm tra trước khi đóng gói:**
   - `PRAGMA integrity_check;` trả về `ok`, `PRAGMA foreign_key_check;` không có hàng nào;
   - không ghi `journal_mode = WAL` vào file asset; chạy `VACUUM;` sau khi sửa;
   - mỗi nút `is_readable = 1` có `body` khác rỗng và có đúng một hàng `search_index`;
   - `schema_version` trong `meta` bằng `CONTENT_SCHEMA_VERSION` (4) trong `src/db/content-schema.ts`; đổi cấu trúc bảng thì phải sửa schema và code đọc dữ liệu (tài liệu 04 §1).
6. Chạy `npm test` (test `content-db` tự kiểm các điều kiện ở bước 2–5, trừ WAL/VACUUM), `npm run lint`, `npm run typecheck`, mở app kiểm tra, rồi phát hành theo tài liệu 07.

### Thêm một văn bản vào Tủ sách
Thêm hàng vào `documents`, các nút vào `nodes` (cùng hàng `search_index`), rồi thêm hàng vào `module_documents` với `module_key = 'legal-library'`. Sau đó làm tiếp các bước 3, 5, 6.

### Thêm một ô tiện ích mới cùng loại (ví dụ "Quy tắc ứng xử nơi công sở")
Thêm một hàng `modules` (`type = 'document'`, chọn `icon` có sẵn, `sort_order` ở vị trí mong muốn), thêm văn bản như trên và liên kết qua `module_documents`. Không cần sửa code.

### Thay logo hoặc ảnh tàu
Chép đè `assets/images/logo.png` (vuông, ≥ 512 px, nền trong suốt) hoặc `assets/images/hero-ship.webp` (16:9, ≥ 1600 px chiều ngang), rồi build lại app.
