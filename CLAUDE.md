# CLAUDE.md — Hướng dẫn làm việc trong repo GDCT KN4

Ứng dụng Expo/React Native offline cho Chi đội Kiểm ngư số 4. Đọc tài liệu thiết kế tại [`docs/`](docs/) trước khi sửa bất kỳ luồng nghiệp vụ nào.

---

## Quy tắc bất biến

- **Không xóa dữ liệu người dùng.** `user.db` (đánh dấu, cài đặt) phải giữ nguyên qua mọi lần cập nhật nội dung.
- **Không sửa nguyên văn.** Văn bản trong `content.db` phải khớp nguồn gốc. Lỗi chính tả nghi ngờ → ghi vào `docs/08-decision-log.md §3`, chờ đơn vị xác nhận, không tự sửa.
- **Không dùng `innerHTML`.** Mọi dữ liệu động đưa vào DOM/React Native qua prop `children` hoặc `textContent`; không dùng `dangerouslySetInnerHTML`.
- **Không gọi mạng.** App chạy hoàn toàn offline (BR-09). Không thêm analytics, tracking, remote fetch dữ liệu nội dung.
- **Không sửa `ios/` và `android/`.** Các thư mục native được sinh ra bởi CNG — cấu hình native trong `app.config.ts` và config plugin.
- **Không thay đổi khóa đã phát hành.** `item_key`, `document_key`, `song_key`, `question_key` đã có trong bản phát hành là bất biến (BR-07).
- **Luôn chạy trước khi khai báo xong:** `npm test && npm run lint && npm run typecheck`.

---

## Lệnh thường dùng

```bash
npm install
npm start                        # dev server
npm run typecheck                # tsc --noEmit
npm run lint                     # expo lint
npm run format                   # prettier --write .
npm test                         # node --test utils/db + jest --passWithNoTests

npx expo install <package>       # LUÔN dùng thay npm add — giải quyết phiên bản tương thích SDK
npx expo-doctor                  # chuẩn đoán phụ thuộc
npx expo install --fix           # sửa phiên bản không tương thích

npx eas-cli build --profile preview     # APK nội bộ
npx eas-cli build --profile production  # AAB / App Store bundle
```

---

## Phát hành phiên bản mới

### Bước 1 — Tăng số phiên bản trong `app.config.ts`

| Trường hợp | `version` | `versionCode` (Android) | `buildNumber` (iOS) |
|------------|-----------|-------------------------|---------------------|
| Tính năng mới hoặc nội dung mới | `1.0` → `1.1` | tăng 1 | tăng 1 |
| Chỉ sửa lỗi | `1.0` → `1.0.1` | tăng 1 | tăng 1 |

```ts
// app.config.ts
version: '1.1',              // ← đổi
ios:     { buildNumber: '2' },  // ← tăng (chuỗi)
android: { versionCode: 2 },    // ← tăng (số nguyên)
```

> `appVersionSource: local` → EAS **không** tự tăng; phải tăng tay trước mỗi lần build.

### Bước 2 — Nếu nội dung thay đổi: cập nhật `CONTENT_VERSION`

Nội dung nằm trong `assets/db/content.db`. Khi thay đổi bất kỳ văn bản, bài hát, trắc nghiệm, danh mục:

1. Tăng `meta.content_version` trong `content.db` (theo [docs/05-content-workflow.md §6](docs/05-content-workflow.md)).
2. Cập nhật hằng số `CONTENT_VERSION` trong `src/generated/content-meta.ts`.
3. App sẽ tự bơm lại chỉ mục FTS5 khi phát hiện phiên bản nội dung đổi.

### Bước 3 — Kiểm tra

```bash
npm test && npm run lint && npm run typecheck
```

Phải qua toàn bộ — không có lỗi lint, không có lỗi kiểu, không có test fail.

### Bước 4 — Kiểm thử thủ công (tối thiểu)

Checklist đầy đủ ở [docs/07-testing-and-release.md §2](docs/07-testing-and-release.md). Điểm bắt buộc kiểm trước khi phát hành:

- [ ] Màn trang chủ hiển thị đúng, số cột đúng ở 360 dp và 414 dp
- [ ] Mở được tất cả mục hiển thị, nút Trước/Sau đúng thứ tự
- [ ] Tìm không dấu ra kết quả có tô sáng
- [ ] Âm nhạc: phát, tạm dừng, tua, chuyển bài, thanh phát thu gọn khi chuyển màn
- [ ] Đánh dấu không bị mất sau khi khởi động lại app
- [ ] Chế độ tối/sáng chuyển đúng, tương phản đạt
- [ ] Bật chế độ máy bay: mọi tính năng vẫn chạy

### Bước 5 — Build và phân phối

```bash
# APK nội bộ (Android)
npx eas-cli build --profile preview --platform android

# Bundle sản xuất (cả hai nền tảng)
npx eas-cli build --profile production
```

---

## Expo — không dùng kiến thức cũ

Expo thay đổi API mỗi SDK. Trước khi viết bất kỳ code nào liên quan đến Expo:

1. Đọc `"expo"` trong `package.json` → hiện là `~58.1.2`.
2. Lấy docs đúng phiên bản: `https://docs.expo.dev/versions/v58.0.0/`
3. Nếu không chắc: `https://docs.expo.dev/llms.txt` → đây là index đầy đủ kèm đính chính lỗi phổ biến.

---

## Cấu trúc thư mục

```
src/
├── app/            # Route màn hình (expo-router) — mỗi file là một màn
├── components/     # Component tái dùng: art, audio, home, icons, library, reader, ui
├── db/             # Truy vấn content.db / user.db, schema, migration, bootstrap
├── stores/         # Zustand: settings, bookmarks, player, notifications
├── theme/          # Design token (sáng/tối)
├── strings/        # Chuỗi giao diện tiếng Việt
├── utils/          # normalizeVi, markdown-lite, snippet, format, shareText
└── generated/      # content-meta.ts (CONTENT_VERSION) + audio-map.ts
assets/
├── db/content.db   # SQLite chỉ đọc, toàn bộ nội dung
├── audio/          # song-01.mp3 … song-15.mp3
├── fonts/          # Be Vietnam Pro, Roboto Condensed (SIL OFL)
└── images/         # icon, splash, favicon, logo, hero
docs/               # Tài liệu thiết kế và vận hành (01–08 + plan)
```

---

## Quy ước mã (tóm tắt — đầy đủ ở docs/06)

| Quy tắc | Nội dung |
|---------|---------|
| CR-01 | TypeScript strict; không `any`; prop của component phải có kiểu tường minh |
| CR-02 | Design token trong `src/theme/`; không dùng màu hay cỡ chữ magic number |
| CR-03 | Vùng chạm tối thiểu 44 dp (Button, Pressable, TouchableOpacity) |
| CR-04 | FlatList hoặc FlashList cho danh sách dài; không render toàn bộ trong ScrollView |
| CR-05 | Truy vấn DB không chạy trên JS thread nếu > 5 ms; dùng `expo-sqlite` async API |
| CR-06 | Không gọi `console.log` trong production build |
| CR-07 | Commit message tiếng Việt, ngắn, mỗi commit một việc |
| CR-08 | Không bình luận giải thích WHAT; chỉ bình luận WHY khi không hiển nhiên |

---

## Tài liệu tham chiếu

| Tài liệu | Nội dung |
|----------|---------|
| [docs/01-product-requirements.md](docs/01-product-requirements.md) | Mục tiêu, phạm vi, yêu cầu FR/NFR |
| [docs/03-technical-architecture.md](docs/03-technical-architecture.md) | Luồng khởi động, các phân hệ, hiệu năng |
| [docs/04-database.md](docs/04-database.md) | Schema content.db và user.db |
| [docs/05-content-workflow.md](docs/05-content-workflow.md) | Cách cập nhật nội dung, tăng CONTENT_VERSION |
| [docs/06-rules-and-conventions.md](docs/06-rules-and-conventions.md) | BR (nghiệp vụ) và CR (lập trình) đầy đủ |
| [docs/07-testing-and-release.md](docs/07-testing-and-release.md) | Checklist kiểm thử, build EAS, đánh số phiên bản |
| [docs/08-decision-log.md](docs/08-decision-log.md) | Quyết định thiết kế, đính chính, hạn chế |
| [docs/plan.md](docs/plan.md) | Lộ trình, các mốc đã xong, việc còn lại |
