# 07 — Kiểm thử và phát hành

Để chạy toàn bộ kiểm tra tự động: `npm test && npm run lint && npm run typecheck`.

## 1. Chiến lược kiểm thử

| Tầng | Công cụ | Phạm vi | Trạng thái |
|------|---------|---------|------------|
| Tiện ích và migration | `node --test` (`src/utils/__tests__`, `src/db/__tests__`) | `normalizeVi`, `markdown-lite`, `snippet`, `format`, `headings`, `routes`, `shareText`, migration `user.db` (CR-15) | ✅ |
| Gói nội dung | `node --test` (`src/db/__tests__/content-db.test.ts`) | `assets/db/content.db`: integrity, khóa ngoại, schema khớp `CONTENT_DDL`, `content_version` khớp `CONTENT_VERSION`, loại mục/icon/loại nút hợp lệ, Markdown rút gọn, chỉ mục tìm kiếm khớp nội dung, bài hát có lời và có nhạc trong `AUDIO_MAP` | ✅ |
| Component | Jest (`jest-expo`) + `@testing-library/react-native` | Đã cấu hình (`npm test` chạy `jest --passWithNoTests`); chưa có test component. Nên bổ sung: `ModuleGrid` (số cột, ô lẻ trải ngang), `RichText`, `BookmarkButton` | ⬜ |
| Thủ công trên thiết bị thật | Checklist §2 | Giao diện, âm thanh, hiệu năng, nâng cấp phiên bản | ⬜ chưa chạy đủ |

## 2. Checklist kiểm thử thủ công

**Thiết bị tối thiểu:**
- Android màn nhỏ (360 dp, Android 8–10, RAM 2–3 GB);
- Android tầm trung (Android 13+);
- iPhone SE (màn nhỏ) và iPhone đời mới (có Dynamic Island);
- một máy tính bảng.

- [ ] Trang chủ đúng thiết kế, không có mục Biển đảo; số cột đúng ở mỗi thiết bị; ô lẻ trải ngang trên điện thoại
- [ ] Mở cả 4 mục hiển thị (ô "Ôn tập trắc nghiệm" đang ẩn); mục lục và màn đọc đúng nguyên văn (đối chiếu ngẫu nhiên 5 điều với file gốc)
- [ ] Không còn chữ "(x điểm)" trong mục Quy tắc ứng xử chung
- [ ] Nút Trước/Sau đi đúng thứ tự và ẩn ở đầu/cuối văn bản
- [ ] Tìm "bi mat", "BÍ MẬT", "dang", "livestream" ra đúng kết quả có tô sáng
- [ ] Đánh dấu/bỏ đánh dấu; tab Đã lưu cập nhật; "Hoàn tác" hoạt động
- [ ] Đổi cỡ chữ 5 mức: màn đọc, lời bài hát, trắc nghiệm đều đổi, bố cục không vỡ
- [ ] Đặt cỡ chữ hệ thống lớn nhất: trang chủ không vỡ
- [ ] Sáng/Tối/Theo hệ thống đổi ngay; tương phản đạt
- [ ] Chia sẻ qua Zalo/Messenger/sao chép đúng mẫu FR-10.1
- [ ] Nhạc: phát, tạm dừng, tua, bài trước/sau, tự chuyển bài, thanh phát thu gọn khi chuyển màn; iOS phát được khi bật nút im lặng; có cuộc gọi đến thì tạm dừng
- [ ] Bài giữ chỗ hiện nhãn "Chờ bổ sung" và nút phát bị vô hiệu
- [ ] *(Khi có tính năng trắc nghiệm)* đủ số câu, không trùng câu, xáo đáp án, `fixedOrder` giữ thứ tự, giải thích và liên kết điều khoản, điểm và nhận xét đúng BR-11, lịch sử lưu được
- [ ] Bật chế độ máy bay từ lúc cài đặt: mọi tính năng vẫn chạy
- [ ] **Nâng cấp:** cài bản nội dung v1, đánh dấu vài mục, cài đè bản v2 → nội dung mới hiển thị, đánh dấu còn nguyên, mục bị xóa hiện "Nội dung không còn tồn tại"
- [ ] Trình đọc màn hình (TalkBack/VoiceOver) đọc được trang chủ và các nút icon
- [ ] Mở nguội ≤ 2,5 s trên máy Android tầm trung

## 3. Đánh số phiên bản

| Thông số | Quy tắc |
|----------|---------|
| `version` (app.config) | `MAJOR.MINOR`, hiện là `1.0`. Tăng MINOR khi có tính năng mới hoặc cập nhật nội dung (`1.1`); bản chỉ sửa lỗi thì thêm số thứ ba (`1.0.1`) |
| `android.versionCode` / `ios.buildNumber` | Khai báo trong `app.config.ts` (`appVersionSource: local`), tăng tay mỗi bản phát hành (số nguyên tăng dần) |
| `CONTENT_VERSION` / `meta.content_version` | Chuỗi `MAJOR.MINOR`, hiện là `1.0`; đổi mỗi lần nội dung thay đổi (tài liệu 04 §1); hiển thị trong Cài đặt |

## 4. Cấu hình app

```ts
// app.config.ts (trích)
name: 'GDCT KN4',
slug: 'gdct-kn4',
scheme: 'gdctkn4',
orientation: 'portrait',
userInterfaceStyle: 'automatic',
ios:     { bundleIdentifier: 'vn.kiemngu.cd4.gdct', supportsTablet: true },
android: { package: 'vn.kiemngu.cd4.gdct', adaptiveIcon: { ... } },
```

> Mã định danh `vn.kiemngu.cd4.gdct` đã được xác nhận (tài liệu 08 D18). Sau khi đã đưa lên cửa hàng thì không đổi được nữa.

## 5. Build bằng EAS

Kênh phân phối chưa chốt (tài liệu 08 §4), nên `eas.json` cấu hình sẵn cả hai hướng:

```json
// eas.json
{
  "cli": { "appVersionSource": "local" },
  "build": {
    "development": { "developmentClient": true, "distribution": "internal" },
    "preview": { "distribution": "internal", "android": { "buildType": "apk" } },
    "production": { "android": { "buildType": "app-bundle" } }
  },
  "submit": { "production": {} }
}
```

- `appVersionSource: local`: `version`, `android.versionCode`, `ios.buildNumber` lấy từ `app.config.ts`. Vì `app.config.ts` là file động nên EAS không tự tăng được — **tăng tay** `versionCode`/`buildNumber` trước mỗi bản phát hành.
- Nội dung đóng gói là file `assets/db/content.db` đã build sẵn (tài liệu 05); trước khi build cần chắc `CONTENT_VERSION` khớp `meta.content_version` (bước 2 ở §6).
- Profile `development` cần cài thêm `expo-dev-client` (`npx expo install expo-dev-client`) — chưa cài vì hiện thử trên Expo Go.
- Lệnh EAS chạy qua `npx eas-cli@latest <lệnh>` (cần đăng nhập tài khoản Expo).

### 5.1 Build APK trên máy (không cần tài khoản Expo)

Dùng khi cần APK thử nhanh trên máy thật (D36). Thư mục `android/` do `expo prebuild` sinh ra, không sửa tay, không commit (đã nằm trong `.gitignore`); có thể xóa bất cứ lúc nào và sinh lại.

```bash
npx expo prebuild --platform android --no-install
cd android
ANDROID_HOME="$LOCALAPPDATA/Android/Sdk" NODE_ENV=production \
  ./gradlew app:assembleRelease -PreactNativeArchitectures=armeabi-v7a,arm64-v8a
# → android/app/build/outputs/apk/release/app-release.apk
```

> `prebuild` đổi script `android`/`ios` trong `package.json` thành `expo run:*`; đổi lại `expo start --android`/`--ios` nếu vẫn dùng Expo Go.
>
> **Windows — lỗi "Filename longer than 260 characters"**: `ninja` 1.10 đi kèm CMake 3.22.1 của SDK không đọc được đường dẫn dài. Cài CMake 3.31 + ninja ≥ 1.12 vào thư mục riêng và trỏ Gradle tới đó (file `android/local.properties`, chỉ trên máy này):
>
> ```bash
> T="$LOCALAPPDATA/gdct-kn4-buildtools"
> python -m pip install --target "$T" "cmake>=3.31,<4" "ninja>=1.12"
> cp "$T/bin/ninja.exe" "$T/cmake/data/bin/"
> # android/local.properties
> # sdk.dir=C:/Users/<tên>/AppData/Local/Android/Sdk
> # cmake.dir=C:/Users/<tên>/AppData/Local/gdct-kn4-buildtools/cmake/data
> ```
>
> Cần bật `LongPathsEnabled` trong Windows (máy này đã bật). Sau `prebuild --clean` phải tạo lại `local.properties`.
>
> APK chỉ có ABI ARM nên **không chạy trên emulator x86_64** (lỗi `couldn't find DSO to load: libreactnative.so` dù emulator có dịch ARM). Muốn thử trên emulator thì build riêng với `-PreactNativeArchitectures=x86_64` và đặt tên `dist/GDCT-KN4-<version>-emulator-x86_64.apk` (chỉ để thử, không phát hành). Thư mục `dist/` cũng không được commit.
>
> APK này **ký bằng khóa debug** của mẫu Expo: cài thử được nhưng không đưa lên Google Play và không cập nhật đè được bản ký bằng khóa khác (phải gỡ bản cũ). Bản phát hành thật dùng EAS (khóa do EAS quản lý) hoặc tự tạo keystore.

| Hướng | Android | iOS | Yêu cầu |
|-------|---------|-----|---------|
| Nội bộ | Profile `preview` → file APK gửi trực tiếp | Profile `preview` (Ad Hoc, phải đăng ký UDID từng máy) hoặc `production` + TestFlight | Tài khoản Apple Developer (99 USD/năm). Android không cần tài khoản |
| Công khai | Profile `production` → AAB lên Google Play | Profile `production` → App Store | Google Play Console (25 USD một lần), Apple Developer, chính sách quyền riêng tư, ảnh chụp màn hình |

**Lưu ý khi phát hành công khai:**
- Apple có thể từ chối app chỉ chứa nội dung tĩnh (Guideline 4.2). Tìm kiếm, đánh dấu, trắc nghiệm và trình phát nhạc giúp giảm rủi ro này.
- Mục Data Safety (Google) và App Privacy (Apple) khai báo "Không thu thập dữ liệu" (BR-09).
- Logo, tên đơn vị và nội dung văn bản cần được cơ quan chủ quản đồng ý cho phát hành công khai.

## 6. Quy trình phát hành

1. Nếu có thay đổi nội dung: cập nhật `content.db` theo tài liệu 05 §6 và đổi phiên bản nội dung; đổi `version` nếu cần.
2. Kiểm tra `PRAGMA integrity_check` / `foreign_key_check` và `meta.content_version` = `CONTENT_VERSION`.
3. Chạy `npm test`, `npm run lint` và `npx tsc --noEmit`.
4. Chạy `eas build --profile preview` (hoặc build APK trên máy — §5.1), rồi đi hết checklist §2 trên thiết bị thật.
5. Chạy `eas build --profile production` (và `eas submit` nếu phát hành công khai).
6. Commit kèm thẻ `v<version>-c<CONTENT_VERSION>`, ví dụ `v1.0-c1.0`.

## 7. Trạng thái phát hành và lộ trình

### 7.1 Đã hoàn thành (ứng dụng 1.0, nội dung 1.0)

| Hạng mục | Kết quả |
|----------|---------|
| Nền tảng kỹ thuật | Expo SDK 58, SQLite FTS5, nạp/ghi đè `content.db`, phát MP3 đóng gói — kiểm chứng trên Android (tài liệu 03 §8) |
| Nội dung | `content.db` (nội dung 1.0, schema 4) và 15 file nhạc đóng gói sẵn (tài liệu 05) |
| Giao diện | Trang chủ, tabs, theme sáng/tối, font nhúng, tranh SVG |
| Đọc văn bản | Mục lục, màn đọc, Trước/Sau, Tủ sách |
| Bài hát | Danh sách, lời bài hát, trình phát, thanh phát thu gọn |
| Tiện ích | Tìm kiếm không dấu, đánh dấu, cỡ chữ, chế độ tối, chia sẻ, Cài đặt/Thông tin |
| Phát hành | `eas.json` (3 profile), APK preview Android build trên máy (D36) |

### 7.2 Chưa làm (xem chi tiết ở tài liệu 08 §4)

| Hạng mục | Ghi chú |
|----------|---------|
| Trắc nghiệm (F11) | Soạn bộ câu hỏi, đơn vị duyệt, làm giao diện và test `shuffle`/rút đề |
| Kiểm chứng trên iOS | FTS5 và phát nhạc khi bật nút im lặng; build preview iOS cần tài khoản Apple Developer |
| Chạy đủ checklist §2 trên thiết bị thật | Gồm kiểm thử nâng cấp nội dung giữ nguyên đánh dấu |
| Toàn văn 6 văn bản của Tủ sách | Đang là văn bản giữ chỗ |
| Chốt kênh phân phối | Nội bộ hay công khai (D05) |
