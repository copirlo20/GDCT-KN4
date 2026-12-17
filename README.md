<div align="center">

<img src="assets/images/logo.png" alt="GDCT KN4" width="96" />

<h1>GDCT KN4</h1>

**Ứng dụng di động tra cứu và học tập quy tắc ứng xử cho cán bộ, chiến sĩ Chi đội Kiểm ngư số 4.**
Chạy hoàn toàn offline — văn bản, lời và nhạc 15 bài hát quy định đều được đóng gói sẵn trong app.

<br />

![Expo](https://img.shields.io/badge/Expo_SDK-58-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite_FTS5-offline-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

![Version](https://img.shields.io/badge/phiên_bản-1.0-1556B8?style=flat-square)
![Platform](https://img.shields.io/badge/nền_tảng-Android_%7C_iOS-22c55e?style=flat-square)
![Offline](https://img.shields.io/badge/chạy-hoàn_toàn_offline-1F4E8C?style=flat-square)
![No tracking](https://img.shields.io/badge/không-thu_thập_dữ_liệu-7c3aed?style=flat-square)

<br />

[✨ Tính năng](#-tính-năng) •
[🚀 Bắt đầu nhanh](#-bắt-đầu-nhanh) •
[🧰 Công nghệ](#-công-nghệ) •
[📦 Phát hành](#-phát-hành) •
[🧪 Kiểm thử](#-kiểm-thử) •
[📚 Tài liệu](#-tài-liệu)

</div>

<br />

---

## ✨ Tính năng

|     | Tính năng | Mô tả |
| :-: | --------- | ----- |
| 📖 | **Đọc văn bản** | Quy tắc ứng xử chung (bài giảng), QĐ 2775/QĐ-BQP, Tủ sách pháp luật. Mục lục theo chương/điều, nút Trước/Sau |
| 🎵 | **Bài hát** | 15 bài hát quy định: lời bài hát, nhạc phát offline, thanh phát thu gọn khi chuyển màn |
| 🔍 | **Tìm kiếm toàn văn** | Gõ có dấu hay không dấu đều tìm được (FTS5); tô sáng từ khóa trong kết quả |
| 🔖 | **Tiện ích đọc** | Đánh dấu, 5 mức cỡ chữ, chế độ sáng/tối/theo hệ thống, chia sẻ kèm trích dẫn nguồn |
| 📲 | **Responsive** | Trang chủ điều chỉnh số cột theo kích thước màn; vùng chạm ≥ 44 dp |
| 🔒 | **Riêng tư** | Không có analytics, không gọi mạng, không thu thập dữ liệu — toàn bộ nằm trên thiết bị |
| 🔄 | **Mở rộng nội dung** | Thêm văn bản, bài hát, ô tiện ích bằng cách cập nhật `content.db`, không cần sửa code |

> Trắc nghiệm ôn tập đã có nền (schema và định dạng dữ liệu) nhưng giao diện chưa có ở bản 1.0.
> Xem [docs/08-decision-log.md §4](docs/08-decision-log.md).

---

## 💻 Yêu cầu hệ thống

**Máy phát triển:**

| Thành phần | Yêu cầu |
| ---------- | ------- |
| **Node.js** | ≥ 22.18 (công cụ nội dung dùng `node:sqlite` và TypeScript trực tiếp) |
| **npm** | đi kèm Node |
| **Expo Go** | để xem trực tiếp trên thiết bị thật; hoặc dùng emulator Android / Simulator iOS |
| **EAS CLI** | `npm install -g eas-cli` hoặc dùng `npx eas-cli@latest` — chỉ cần khi build |

**Thiết bị người dùng:**

| Nền tảng | Yêu cầu tối thiểu |
| -------- | ----------------- |
| Android | Android 8.0 (API 26), màn 360 dp, RAM 2 GB |
| iOS | iOS 16, iPhone SE trở lên, iPad được hỗ trợ |

---

## 🚀 Bắt đầu nhanh

```bash
# 1. Cài phụ thuộc
npm install

# 2. Khởi động dev server
npm start
```

Nội dung đã được đóng gói sẵn (`assets/db/content.db`, `assets/audio/`, `src/generated/`), chạy được ngay mà không cần bước build nội dung.

### Lệnh thường dùng

| Lệnh | Tác dụng |
| ---- | -------- |
| `npm start` | Khởi động Expo dev server |
| `npm run android` / `npm run ios` | Chạy trên emulator/simulator |
| `npm run typecheck` | Kiểm tra kiểu TypeScript |
| `npm run lint` | ESLint (Expo) |
| `npm run format` | Prettier |
| `npm test` | Test tiện ích, migration và gói `content.db` |

---

## 🧰 Công nghệ

<table>
  <tr>
    <th align="left" width="120">Tầng</th>
    <th align="left">Công nghệ</th>
    <th align="left">Dùng để</th>
  </tr>
  <tr>
    <td><b>📱 App</b></td>
    <td>
      <img src="https://img.shields.io/badge/Expo_SDK_58-000020?logo=expo&logoColor=white" alt="Expo" />
      <img src="https://img.shields.io/badge/React_Native_0.88-61DAFB?logo=react&logoColor=black" alt="React Native" />
      <img src="https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black" alt="React" />
    </td>
    <td>Nền tảng cross-platform; Continuous Native Generation (không có <code>ios/</code> hay <code>android/</code> trong repo)</td>
  </tr>
  <tr>
    <td><b>🔀 Điều hướng</b></td>
    <td>
      <img src="https://img.shields.io/badge/Expo_Router-000020?logo=expo&logoColor=white" alt="Expo Router" />
    </td>
    <td>File-based routing, tabs + stack; routes nằm trong <code>src/app/</code></td>
  </tr>
  <tr>
    <td><b>🗄️ Dữ liệu</b></td>
    <td>
      <img src="https://img.shields.io/badge/SQLite_FTS5-003B57?logo=sqlite&logoColor=white" alt="SQLite" />
      <img src="https://img.shields.io/badge/Zustand_5-433E38?logo=npm&logoColor=white" alt="Zustand" />
    </td>
    <td><code>content.db</code> chỉ đọc (văn bản, bài hát, trắc nghiệm); <code>user.db</code> đọc-ghi (đánh dấu, cài đặt); FTS5 tìm kiếm không dấu; Zustand cho state toàn app</td>
  </tr>
  <tr>
    <td><b>🎨 Giao diện</b></td>
    <td>
      <img src="https://img.shields.io/badge/TypeScript_strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
      <img src="https://img.shields.io/badge/React_Native_SVG-FF6B6B?logo=svg&logoColor=white" alt="SVG" />
    </td>
    <td>Design token trong <code>src/theme/</code>; chế độ sáng/tối; SVG icon; font Be Vietnam Pro + Roboto Condensed</td>
  </tr>
  <tr>
    <td><b>🔊 Âm thanh</b></td>
    <td>
      <img src="https://img.shields.io/badge/expo--audio-000020?logo=expo&logoColor=white" alt="expo-audio" />
    </td>
    <td>Phát 15 bài hát MP3 offline; thanh phát nổi thu gọn khi chuyển màn; iOS silent mode</td>
  </tr>
  <tr>
    <td><b>📦 Build</b></td>
    <td>
      <img src="https://img.shields.io/badge/EAS_Build-000020?logo=expo&logoColor=white" alt="EAS" />
    </td>
    <td>Build cloud không cần Xcode/Android Studio; <code>preview</code> → APK nội bộ; <code>production</code> → AAB/App Store</td>
  </tr>
</table>

### Kiến trúc

```
src/app/ (expo-router)
    └── tabs: home, library, songs, search, settings
    └── stacks: module, document, node (reader), song

src/db/        ← truy vấn SQLite (content.db + user.db)
src/stores/    ← Zustand: settings, bookmarks, player, notifications
src/utils/     ← normalizeVi (tìm không dấu), markdown-lite, snippet, shareText
src/generated/ ← CONTENT_VERSION, AUDIO_MAP (sinh lúc build nội dung)
```

**Khởi động lạnh:** Splash → nạp font → mở DB → kiểm tra phiên bản nội dung → bơm FTS5 nếu cần → render trang chủ.

---

## 📦 Phát hành

### Tăng phiên bản trước mỗi bản phát hành

```ts
// app.config.ts
version: '1.1',              // MAJOR.MINOR — tính năng mới; thêm .PATCH khi chỉ sửa lỗi
ios:     { buildNumber: '2' },  // chuỗi, tăng 1
android: { versionCode: 2 },    // số nguyên, tăng 1
```

> **Lưu ý:** `appVersionSource: local` → EAS không tự tăng; phải tăng tay trước khi build.

### Build

```bash
npm test && npm run lint && npm run typecheck   # bắt buộc qua trước khi build

npx eas-cli build --profile preview             # APK nội bộ (Android)
npx eas-cli build --profile production          # AAB / App Store bundle
```

Hướng dẫn đầy đủ (checklist kiểm thử, nâng cấp nội dung, phân phối): [docs/07-testing-and-release.md](docs/07-testing-and-release.md).

---

## 🧪 Kiểm thử

| Tầng | Quy mô | Nội dung |
| ---- | ------ | -------- |
| **Tiện ích** (`node --test`) | `src/utils/__tests__/` | `normalizeVi`, `markdown-lite`, `snippet`, `format`, `shareText` |
| **Migration** (`node --test`) | `src/db/__tests__/` | Schema `user.db`, migration, routes, headings |
| **Gói nội dung** (`node --test`) | `src/db/__tests__/content-db.test.ts` | Integrity `content.db`, khóa ngoại, schema, `CONTENT_VERSION`, FTS5 khớp nội dung, bài hát có lời và nhạc |
| **Component** (Jest) | chưa có | Đã cấu hình; nên bổ sung `ModuleGrid`, `RichText`, `BookmarkButton` |

```bash
npm test      # chạy toàn bộ
```

---

## 📁 Cấu trúc thư mục

```
gdct-kn4/
├── 📱 src/
│   ├── app/            Màn hình (expo-router): tabs, module, document, node, song
│   ├── components/     art (SVG), audio, home, icons, library, reader, ui
│   ├── db/             Truy vấn SQLite, schema, migration, bootstrap
│   ├── stores/         Zustand: settings, bookmarks, player, notifications
│   ├── theme/          Design token sáng/tối
│   ├── strings/        Chuỗi giao diện tiếng Việt
│   ├── utils/          normalizeVi, markdown-lite, snippet, format, shareText
│   └── generated/      content-meta.ts · audio-map.ts
├── 🗂️ assets/
│   ├── db/             content.db (SQLite chỉ đọc)
│   ├── audio/          song-01.mp3 … song-15.mp3
│   ├── fonts/          Be Vietnam Pro · Roboto Condensed (SIL OFL)
│   └── images/         icon · splash · logo · hero
├── 📚 docs/            Tài liệu thiết kế và vận hành
├── app.config.ts       Cấu hình Expo (version, bundle ID, plugin)
├── eas.json            Profile build EAS
├── CLAUDE.md           Hướng dẫn cho agent AI làm việc trong repo
└── AGENTS.md           Quy tắc Expo/React Native cho agent
```

---

## 📚 Tài liệu

| # | Tài liệu | Nội dung | Người đọc chính |
| - | -------- | -------- | --------------- |
| 1 | [Yêu cầu sản phẩm](docs/01-product-requirements.md) | Mục tiêu, phạm vi, FR/NFR | Tất cả |
| 2 | [Thiết kế giao diện](docs/02-ui-design.md) | Design token, bố cục màn hình, responsive, trợ năng | Dev, thiết kế |
| 3 | [Kiến trúc kỹ thuật](docs/03-technical-architecture.md) | Luồng khởi động, phân hệ, hiệu năng | Dev |
| 4 | [Cơ sở dữ liệu](docs/04-database.md) | Schema `content.db` và `user.db`, phiên bản | Dev |
| 5 | [Nội dung đóng gói](docs/05-content-workflow.md) | Cập nhật nội dung, tăng `CONTENT_VERSION` | Người quản trị nội dung |
| 6 | [Quy tắc và quy ước](docs/06-rules-and-conventions.md) | BR (nghiệp vụ) và CR (lập trình) | Dev, kiểm thử |
| 7 | [Kiểm thử và phát hành](docs/07-testing-and-release.md) | Checklist, build EAS, đánh số phiên bản | Dev, quản lý |
| 8 | [Nhật ký quyết định](docs/08-decision-log.md) | Quyết định thiết kế, đính chính, hạn chế | Tất cả |
| 9 | [Kế hoạch và lộ trình](docs/plan.md) | Các mốc đã xong và việc còn lại | Tất cả |

---

## 🔐 Bảo mật và riêng tư

- Không có network request — app không gọi bất kỳ server nào.
- Dữ liệu người dùng (đánh dấu, cài đặt) chỉ lưu trong `user.db` trên thiết bị.
- Không có analytics, crash reporting, quảng cáo hay tracking.
- Nội dung văn bản trong app giữ đúng nguyên văn nguồn gốc (BR-01).
- Font Be Vietnam Pro và Roboto Condensed dùng giấy phép SIL OFL.

---

## 🗺️ Lộ trình

Đã hoàn thành (v1.0):

- [x] Đọc văn bản: Quy tắc ứng xử chung, QĐ 2775, Tủ sách pháp luật
- [x] Phát nhạc 15 bài hát quy định, offline hoàn toàn
- [x] Tìm kiếm toàn văn không dấu (FTS5)
- [x] Đánh dấu, 5 mức cỡ chữ, chế độ sáng/tối, chia sẻ
- [x] Nâng cấp nội dung không mất đánh dấu người dùng
- [x] Responsive Android + iOS, hỗ trợ máy tính bảng
- [x] Tài liệu: yêu cầu, kiến trúc, DB, quy ước, kiểm thử

Có thể làm sau:

- [ ] Trắc nghiệm ôn tập (nền đã có, giao diện chưa xây)
- [ ] Phân phối qua CH Play / App Store
- [ ] Thêm mục Biển đảo khi nội dung được duyệt
- [ ] Khôi phục đánh dấu từ file sao lưu

---

## 👤 Tác giả

<div align="center">

<table>
  <tr>
    <td align="center" width="220">
      <a href="https://github.com/copirlo20">
        <img src="https://api.dicebear.com/9.x/initials/svg?seed=Nguy%E1%BB%85n%20Tr%E1%BB%8Dng%20%C4%90%E1%BA%A1t&backgroundColor=1556b8&textColor=ffffff&radius=50" width="96" alt="Nguyễn Trọng Đạt" />
      </a>
      <br />
      <b>Nguyễn Trọng Đạt</b>
      <br />
      <sub>Developer</sub>
    </td>
    <td align="left">
      <p>👋 Xin chào! Mình là người xây dựng <b>GDCT KN4</b>.</p>
      <p>
        🐙 GitHub: <a href="https://github.com/copirlo20">copirlo20</a><br />
        📧 Email: <a href="mailto:copirlo20@gmail.com">copirlo20@gmail.com</a><br />
        💜 Donate (TPBank): <code>050296 99999</code> · NGUYEN TRONG DAT
      </p>
    </td>
  </tr>
</table>

</div>

---
