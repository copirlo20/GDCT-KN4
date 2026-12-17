# 03 — Kiến trúc kỹ thuật

Tài liệu mô tả kiến trúc của phiên bản 1.0. Cấu trúc dữ liệu xem tài liệu 04, quy tắc lập trình xem tài liệu 06.

## 1. Công nghệ

| Lớp | Lựa chọn | Lý do |
|-----|----------|-------|
| Khung ứng dụng | **Expo SDK 58** (React Native 0.88, React 19.3), New Architecture, React Compiler, TypeScript strict | Build iOS trên cloud (EAS) không cần máy Mac, nâng cấp dễ |
| Điều hướng | `expo-router` (theo cấu trúc file trong `src/app/`): stack và tabs | Có deep link sẵn, cấu trúc rõ |
| CSDL | `expo-sqlite` (SQLite 3.53, **FTS5 bật mặc định**, đã kiểm chứng ở §8) | Mở DB đóng gói từ asset, tìm kiếm toàn văn |
| Âm thanh | `expo-audio` (đã tắt quyền micro và phát nền trong `app.config.ts`) | Phát file MP3 đóng gói, cập nhật trạng thái phát |
| Đồ họa | `react-native-svg`, `expo-linear-gradient`, `expo-image` | Sóng, cờ, icon vector; ảnh WebP |
| Font | File `.ttf` trong `assets/fonts/` (Be Vietnam Pro, Roboto Condensed, giấy phép OFL), đóng gói cùng app, nạp bằng `useFonts` lúc khởi động (D23) | Hỗ trợ tiếng Việt, offline, không phụ thuộc gói npm font |
| Trạng thái | `zustand` | Store nhỏ cho cài đặt và trình phát nhạc |
| Danh sách | `@shopify/flash-list` | Danh sách dài mượt trên máy yếu |
| Chia sẻ | `Share` của React Native | Không cần thêm thư viện |
| Quản lý nội dung | `content.db` build sẵn, cập nhật theo tài liệu 05 §6; Node ≥ 22.18 (có `node:sqlite`) để chạy test và sửa DB | Không cần máy chủ hay công cụ build riêng |
| Kiểm thử | `node --test` (tiện ích, migration, gói `content.db`); Jest (`jest-expo`) + `@testing-library/react-native` đã cấu hình cho test component | |
| Chất lượng mã | ESLint (`eslint-config-expo`, `eslint-config-prettier`), Prettier, `tsc --noEmit` | |

## 2. Hai cơ sở dữ liệu tách biệt

```
            ┌──────────────── Bản build app ────────────────┐
            │ assets/db/content.db  (đóng gói sẵn)         │
            │ assets/audio/*.mp3                            │
            └───────────────┬───────────────────────────────┘
                            │ copy lần đầu / khi CONTENT_VERSION đổi
                            ▼
  Thư mục dữ liệu app ──  SQLite/content.db   (CHỈ ĐỌC, có thể bị ghi đè)
                          SQLite/user.db      (ĐỌC/GHI, không bao giờ bị ghi đè)
```

- **`content.db`**: toàn bộ nội dung (mục, văn bản, bài hát, câu hỏi, chỉ mục tìm kiếm). App chỉ đọc file này. Mỗi bản phát hành mang một `CONTENT_VERSION`.
- **`user.db`**: đánh dấu, cài đặt, lịch sử trắc nghiệm. Schema được nâng cấp bằng migration đánh số.
- Hai DB chỉ liên kết với nhau qua **khóa chuỗi ổn định** (`node key`, `song key`…), không qua ID tự tăng (BR-07).

## 3. Cấu trúc thư mục

```
gdct-kn4/
├── src/
│   ├── app/                     # expo-router: mỗi file là một màn (quy ước của template SDK 58)
│   │   ├── _layout.tsx          # nạp font, DatabaseProvider, nạp cài đặt/đánh dấu, ThemeProvider, ToastHost, ErrorBoundary
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx      # 4 tab
│   │   │   ├── index.tsx        # Trang chủ
│   │   │   ├── search.tsx
│   │   │   ├── bookmarks.tsx
│   │   │   └── settings.tsx
│   │   ├── module/[key].tsx     # điều phối theo modules.type
│   │   ├── document/[key].tsx   # mục lục văn bản
│   │   ├── node/[doc]/[id].tsx  # màn đọc; khóa nút "decision-2775/article-08" = /node/decision-2775/article-08 (D27)
│   │   ├── song/[key].tsx
│   │   └── +not-found.tsx
│   ├── components/
│   │   ├── art/                 # Flag, Waves, Gulls, scenes, vignettes, palette, mapping (SVG, D35)
│   │   ├── icons/               # module-icons.tsx: bảng icon theo key
│   │   ├── home/                # HomeHeader, TitlePill, Ribbon, ModuleGrid
│   │   ├── reader/              # RichText (markdown rút gọn), BookmarkButton, FontScalePicker, share.ts
│   │   ├── audio/               # MiniPlayer, SongList, ProgressBar, NumberBadge, queue.ts, songMeta.ts
│   │   ├── library/             # DocumentList (Tủ sách)
│   │   ├── modules/registry.tsx # registry: type → màn hiển thị (xem §5)
│   │   └── ui/                  # primitives (Button, IconButton, Card, Badge, MessageView, Segmented), Screen, ToastHost, ErrorViews, headerOptions, Highlighted (tô sáng từ khóa)
│   ├── hooks/                   # useAsync (truy vấn bất đồng bộ theo deps), useReduceMotion
│   ├── db/
│   │   ├── content/             # truy vấn chỉ đọc: modules.ts, documents.ts, songs.ts, search.ts, targets.ts, cache.ts, types.ts
│   │   ├── user/                # bookmarks.ts, settings.ts
│   │   ├── content-schema.ts    # DDL + CONTENT_SCHEMA_VERSION, loại mục/icon/loại nút hợp lệ
│   │   ├── __tests__/           # user-migrations, content-db (kiểm tra gói assets/db/content.db)
│   │   ├── user-migrations.ts   # migration user.db (dùng chung với test Node)
│   │   ├── bootstrap.ts         # cài/ghi đè content.db, chạy migration
│   │   └── DatabaseProvider.tsx # context { content, user }, màn lỗi + "Thử lại"
│   ├── stores/                  # settingsStore, bookmarkStore, playerStore, toastStore (zustand)
│   ├── theme/                   # tokens.ts (màu sáng + tối, font, khoảng cách), useTheme.ts
│   ├── strings/vi.ts            # toàn bộ chuỗi giao diện
│   ├── utils/                   # normalizeVi, markdown-lite, snippet, shareText, format, headings (tiêu đề nút/bài), routes (đường dẫn màn hình)
│   └── generated/               # gắn với gói nội dung (CR-09)
│       ├── content-meta.ts      # CONTENT_VERSION ('1.0'), CONTENT_DB_ASSET
│       └── audio-map.ts         # { 'song-01': require('../../assets/audio/song-01.mp3'), ... }
├── assets/
│   ├── db/content.db            # nội dung đóng gói sẵn
│   ├── audio/                   # 15 file MP3 128 kbps (song-01 … song-15)
│   ├── fonts/                   # .ttf + giấy phép OFL
│   └── images/                  # logo, ảnh tàu, icon, splash
├── docs/
├── app.config.ts
├── eas.json
└── package.json
```

> Các file được test bằng Node (`src/utils/*.ts`, `src/db/content-schema.ts`, `src/db/user-migrations.ts`) **không được import gì ngoài nhau (đường dẫn tương đối có đuôi `.ts`) hoặc `import type`**, và chỉ dùng cú pháp TypeScript xóa được kiểu (`erasableSyntaxOnly`), để Node chạy trực tiếp được.
>
> Điều hướng luôn qua các hàm trong `src/utils/routes.ts` (`nodeHref`, `songHref`, `targetHref`…), không ghép chuỗi đường dẫn tại chỗ.

## 4. Luồng khởi động

```
SplashScreen.preventAutoHideAsync()
  │
  ├─ 1. Nạp font (đã nhúng nên gần như tức thì)
  ├─ 2. Mở user.db → chạy migration còn thiếu
  ├─ 3. Đọc settings.installed_content_version
  │      └─ nếu ≠ CONTENT_VERSION hoặc chưa có file content.db:
  │           ghi đè content.db từ asset → kiểm tra meta.content_version khớp
  │           → lưu installed_content_version
  ├─ 4. Mở content.db; kiểm tra meta.schema_version == SCHEMA_VERSION của app
  ├─ 5. Nạp settings vào settingsStore (cỡ chữ, giao diện)
  └─ 6. SplashScreen.hideAsync() → Trang chủ
Lỗi ở bất kỳ bước nào → màn "Không mở được dữ liệu" có nút Thử lại
(bấm Thử lại thì ép ghi đè content.db).
```

- Dùng `SQLiteProvider` của expo-sqlite cho cả hai DB (đặt tên `content` và `user`), có `onInit` để chạy bước 2–4.
- Ghi đè bằng `importDatabaseFromAssetAsync(..., { forceOverwrite: true })` hoặc API tương đương của phiên bản expo-sqlite đang dùng.

## 5. Registry loại mục (điểm mở rộng chính)

```ts
// src/components/modules/registry.tsx
type ModuleType = 'document' | 'library' | 'songs' | 'quiz';

const registry: Record<ModuleType, ModuleScreen> = {
  document: DocumentModuleScreen,  // 1 văn bản → mở thẳng mục lục; nhiều văn bản → danh sách
  library:  LibraryModuleScreen,   // danh sách thẻ văn bản
  songs:    SongsModuleScreen,
  quiz:     QuizModuleScreen,
};
```

- `src/app/module/[key].tsx` đọc `modules.type` rồi render màn tương ứng. Loại không có trong registry (do app cũ gặp DB mới) sẽ bị **bỏ qua ở trang chủ** chứ không làm crash app (BR-10).
- Thêm một loại mới (ví dụ `video`, `gallery`) = viết màn mới + đăng ký vào registry + tăng `SCHEMA_VERSION` nếu cần bảng mới.
- Loại `quiz` đã được đăng ký nhưng màn hiện chỉ báo "sắp có" (xem tài liệu 01 §3.2).

## 6. Các phân hệ

### 6.1 Truy cập dữ liệu
- Mọi truy vấn nằm trong `src/db/**` dưới dạng hàm có kiểu rõ ràng, ví dụ `getModules()` và `getNode(key)`. Component không viết SQL (CR-04).
- Nội dung không đổi khi app đang chạy, nên kết quả truy vấn `content.db` được cache trong bộ nhớ (Map theo khóa).
- Hook dùng chung: `useQuery(fn, deps)` trả về `{ data, loading, error }`.

### 6.2 Hiển thị văn bản
- `RichText` phân tích Markdown rút gọn (tài liệu 05 §3.3) thành các khối `paragraph | bullet | numbered | point` với các inline `bold | italic | highlight`, rồi render bằng `<Text>` lồng nhau. Không dùng WebView.
- Cùng bộ phân tích (`src/utils/markdown-lite.ts`) dùng để hiển thị và để tạo văn bản thuần cho chỉ mục/đoạn trích tìm kiếm, nên hai nơi cho kết quả giống nhau.

### 6.3 Tìm kiếm
- Khi dựng nội dung (đã làm sẵn trong `content.db`, cách làm ở tài liệu 05 §6): mỗi nút đọc được và mỗi bài hát có một dòng trong bảng FTS5 `search_index`, gồm `title_plain` và `body_plain` đã **bỏ dấu + chữ thường** bằng `normalizeVi()`.
- Lúc chạy: chuẩn hóa từ khóa bằng chính `normalizeVi()`, tách thành các từ, ghép truy vấn tiền tố `"bi"* "mat"*`, giới hạn 50 kết quả và sắp theo `bm25()`, trong đó cột tiêu đề có trọng số 3.
- **Đoạn trích có dấu:** `normalizeVi` giữ nguyên độ dài theo từng ký tự (mỗi ký tự NFC ánh xạ đúng 1 ký tự). Vì vậy vị trí khớp trên chuỗi đã bỏ dấu dùng được trực tiếp để cắt và tô sáng chuỗi gốc có dấu. Build kiểm tra điều kiện này (BR-06).

### 6.4 Âm thanh
- `playerStore` (zustand) giữ một đối tượng player toàn cục từ `expo-audio`, cùng hàng đợi (danh sách bài của mục), chỉ số bài hiện tại và trạng thái phát.
- `audio-map.ts` (sinh tự động) ánh xạ `audio_key → require(...)`, vì Metro chỉ đóng gói được các `require` tĩnh.
- Bật chế độ âm thanh `playsInSilentMode: true` (iOS). Phát nền chưa có trong v1. Muốn bật sau thì thêm `UIBackgroundModes: audio` và cấu hình phiên âm thanh.
- Hết bài thì phát bài tiếp theo có audio, bỏ qua bài chưa có file.

### 6.5 Giao diện sáng/tối và cỡ chữ
- `useTheme()` kết hợp `useColorScheme()` của hệ thống với `settings.theme`.
- `settingsStore` lưu `fontScaleIndex` và `theme`, ghi vào `user.db` mỗi khi đổi.

### 6.6 Trắc nghiệm (thiết kế cho phiên bản sau, chưa cài đặt)
- Mỗi lượt làm bài: chọn ngẫu nhiên `draw_count` câu bằng Fisher–Yates, xáo đáp án (trừ câu có `fixed_order`), giữ trạng thái làm bài trong state của màn.
- Làm xong thì ghi `quiz_attempts`. Danh sách câu sai được truyền sang màn kết quả qua store tạm.

## 7. Xử lý lỗi

| Tình huống | Hành vi |
|------------|---------|
| Không mở được hoặc không ghi đè được content.db | Màn lỗi toàn trang, nút "Thử lại" (ép ghi đè) |
| `schema_version` của content.db không khớp với app | Màn lỗi kèm mã lỗi `E-SCHEMA` (chỉ xảy ra khi build sai) |
| Khóa nội dung không tồn tại (deep link, đánh dấu cũ) | Màn "Nội dung không còn tồn tại" và nút quay lại |
| Thiếu file audio | Nút phát bị vô hiệu, ghi "Chưa có bản nhạc" |
| Loại mục chưa được hỗ trợ | Ẩn ô ở trang chủ, ghi `console.warn` (chỉ ở bản dev) |
| Lỗi render không lường trước | `ErrorBoundary` ở từng màn: "Đã có lỗi xảy ra" và nút về trang chủ |

## 8. Rủi ro kỹ thuật và kết quả kiểm chứng

Các rủi ro dưới đây được kiểm chứng trên emulator Android ngày 11/12/2026 trước khi xây dựng tính năng. Phần chưa kiểm được trên iOS nằm ở tài liệu 08 §4.

| Rủi ro | Kiểm chứng | Kết quả |
|--------|-----------|---------|
| SQLite trong expo-sqlite không bật FTS5 | Đọc cấu hình native: `android/build.gradle` và `ios/ExpoSQLite.podspec` bật `SQLITE_ENABLE_FTS5` trừ khi `expo.sqlite.enableFTS = false`. Chạy thật trên emulator Android 17: `PRAGMA compile_options` có `ENABLE_FTS5`, truy vấn "Bí MẬT" ra Điều 8 trong vài ms | ✅ Android. iOS dùng cùng cờ biên dịch (chưa chạy thật). Phương án dự phòng `LIKE` vẫn giữ |
| Ghi đè DB asset khi nâng cấp app | Trên emulator: cài v1 → build v2 → mở app: ghi đè sang v2; mở lại: dùng bản đã cài | ✅ Android. Dùng `importDatabaseFromAssetAsync(..., { forceOverwrite })` + `settings.installed_content_version` |
| `content.db` bị ghi nhầm | `PRAGMA query_only = ON` sau khi mở; thử `UPDATE` | ✅ ghi bị chặn |
| Phát MP3 đóng gói | expo-audio `createAudioPlayer(require(...mp3))` trên emulator | ✅ phát được. **Lưu ý:** khi `didJustFinish`, phải `pause()` rồi mới `seekTo(0)`, nếu không sẽ phát lặp vô hạn |
| Phát khi iOS bật nút im lặng | `setAudioModeAsync({ playsInSilentMode: true })` | ⏳ cần iPhone thật |
| Plugin expo-audio mặc định xin quyền micro, bật phát nền | Đọc `withAudio` của SDK 58 | ✅ đã tắt trong `app.config.ts` (NFR-07, D20) |
| Ảnh cắt từ ảnh mẫu bị mờ trên máy tính bảng | Giới hạn chiều rộng ảnh hero tối đa 720 dp và căn giữa | ✅ đã xử lý trong thiết kế |
| Dung lượng app lớn khi có đủ 15 MP3 | MP3 96–128 kbps; tổng nhạc khoảng 51 MB | ✅ APK preview 104 MB (hai ABI ARM) |
| Bản cài Android tự thoát khi header có nút bên phải | `IllegalStateException: The specified child already has a parent` trong react-native-screens 4.31 | ✅ đã thay bằng header React tự vẽ (D37); chạy 18.000 thao tác ngẫu nhiên không thoát |
