# 08 — Nhật ký quyết định

Tài liệu ghi các quyết định thiết kế đã chốt cùng lý do, các đính chính nguồn, hạn chế và việc tiếp theo. Mã `Dnn` được dẫn chiếu trong mã nguồn và các tài liệu khác nên **không đánh số lại**.

## 1. Quyết định về sản phẩm và kiến trúc

| Mã | Câu hỏi | Quyết định | Hệ quả |
|----|---------|-----------|--------|
| D01 | Dữ liệu SQLite mới đến người dùng bằng cách nào? | **Chỉ đóng gói trong app**; cập nhật nội dung bằng bản build mới | Không cần server; có `content_version` và cơ chế ghi đè `content.db` khi nâng cấp; dữ liệu người dùng nằm ở `user.db` riêng |
| D02 | Mục 15 bài hát hiển thị gì? | **Lời bài hát + phát MP3 offline** | Có `expo-audio`, trình phát và thanh phát thu gọn; app nặng thêm khoảng 45–75 MB khi có đủ nhạc |
| D03 | Tủ sách pháp luật dùng dạng nào? | **Văn bản có cấu trúc trong SQLite** | Dùng chung mô hình `documents`/`nodes` với 2 mục quy tắc; tìm kiếm được; không dùng PDF |
| D04 | Khung React Native? | **Expo** (expo-router, expo-sqlite, expo-audio, EAS Build) | Build iOS không cần máy Mac |
| D05 | Kênh phân phối? | **Chưa quyết định** | `eas.json` có sẵn cả profile nội bộ (APK/Ad Hoc) lẫn công khai (AAB/App Store) |
| D06 | Tính năng v1 ngoài việc đọc? | **Tìm kiếm toàn văn, đánh dấu + cỡ chữ, trắc nghiệm ôn tập, chế độ tối + chia sẻ** | F06–F11 |
| D07 | Gắn dữ liệu vào các mục thế nào? | Quy tắc ứng xử chung = **Bài giảng**; Môi trường số = **QĐ 2775/QĐ-BQP**; **ẩn ghi chú "(x điểm)"** | BR-01; kiểm tra V11 |
| D08 | Nguồn câu hỏi trắc nghiệm? | **Nhóm phát triển soạn nháp từ 2 tài liệu**, đơn vị duyệt | Trường `status: draft/approved`; BR-04 |
| D09 | Chưa có dữ liệu 15 bài hát thì sao? | **Dựng khung + dữ liệu giữ chỗ** | BR-02; sau đó đã bổ sung đủ 15 bài (D30a–D33) |
| D10 | Người quản trị soạn nội dung thế nào? | ~~File nguồn Markdown/JSON + script build~~ — **thay bằng D39**: nội dung đóng gói sẵn trong `content.db`, cập nhật theo tài liệu 05 §6 | Tài liệu 05 |
| D11 | Ô tiện ích có đọc từ DB không? | **Có, theo loại** (`document`/`library`/`songs`/`quiz`) | Bảng `modules` và module registry; thêm mục cùng loại không cần sửa code |
| D12 | Lấy hình ảnh ở đâu? | **Cắt logo và ảnh tàu từ ảnh mẫu, vẽ lại phần còn lại bằng SVG** | Muốn thay ảnh gốc thì chép đè file |
| D13 | Tên app? | **GDCT KN4** | Tên hiển thị dưới icon |

## 2. Quyết định kỹ thuật và thiết kế chi tiết

| Mã | Quyết định | Lý do | Có thể đổi? |
|----|-----------|-------|-------------|
| D14 | Thêm ô thứ 5 **"Ôn tập trắc nghiệm"** vào chỗ trống mà mục Biển đảo để lại | Trắc nghiệm cần một lối vào; bố cục giữ được 5 ô như ảnh mẫu | Có. Đặt `active: false` hoặc chuyển lối vào sang tab |
| D15 | Thanh tab dưới cùng gồm 4 tab: Trang chủ / Tìm kiếm / Đã lưu / Cài đặt | Tìm kiếm, đánh dấu và cài đặt là tính năng dùng chung cho mọi mục | Có |
| D16 | Điện thoại dùng lưới 2 cột, ô lẻ trải ngang; máy tính bảng 4–5 cột | 5 ô trên một hàng ở màn 360 dp thì chữ quá nhỏ | Có |
| D17 | Tủ sách v1 = QĐ 2775 + các văn bản **giữ chỗ** được viện dẫn trong nguồn | Chưa có toàn văn luật; không được bịa nội dung (BR-02) | Toàn văn sẽ bổ sung dần |
| D18 | Mã định danh `vn.kiemngu.cd4.gdct` (Android package và iOS bundle ID) | Đã được đơn vị xác nhận | ✅ Chốt — không đổi được sau khi lên store |
| D19 | Khóa màn hình ở chiều dọc | Đơn giản hóa bố cục v1 | Có |
| D20 | Không phát nhạc nền / khi khóa màn hình ở v1 | Giảm cấu hình native và rủi ro khi xét duyệt | Có, bật được ở bản sau |
| D21 | Route đặt trong `src/app/` (theo template Expo SDK 58), không phải `app/` | Giữ đúng quy ước mặc định của SDK | Không cần đổi |
| D22 | Test và công cụ dùng `node:sqlite` có sẵn trong Node và chạy TypeScript trực tiếp | Không phải biên dịch `better-sqlite3` trên Windows; không cần `tsx`. Công cụ build đã gỡ ở D39, test Node vẫn dùng | Có |
| D23 | Font được chép vào `assets/fonts/`, nạp bằng `useFonts` lúc khởi động với tên cố định (`BVP-Regular`, `RC-Bold`…); bỏ các gói `@expo-google-fonts/*` | Đường dẫn ổn định, ít phụ thuộc; tên font giống nhau trên Android và iOS (nhúng bằng plugin thì tên trên iOS là tên PostScript) | Có |
| D26 | Tắt `typedRoutes` | Route có tham số động sinh từ dữ liệu; kiểu sinh tự động đòi chạy dev server mới typecheck được | Có |
| D27 | Màn đọc dùng route `node/[doc]/[id]` thay cho `node/[key]` | Khóa nút có dạng `decision-2775/article-08`, chứa `/` nên tách thành hai đoạn đường dẫn, không cần mã hóa | Có |
| D28 | Stack gốc luôn có Trang chủ ở dưới cùng (`unstable_settings.anchor = "(tabs)"`) | Mở thẳng một màn trong (deep link, tải lại) vẫn quay về được Trang chủ | Có |
| D30 | Bài hát phát **trực tuyến khi có mạng** từ `audioUrl` (bản "nhạc nghe" có lời); bài có MP3 đóng gói vẫn phát offline. Mất mạng → báo "Cần kết nối mạng", không tải được sau 20 giây → báo lỗi, bấm phát để thử lại | Chủ dự án chọn ; app không phình thêm 45–75 MB. Nới CR-11 và NFR-01 đúng cho phần phát nhạc; thêm `expo-network` để kiểm tra mạng | Có |
| D30a | **Thay D30:** 15 bài nhạc nghe được **đóng gói vào app** (MP3 128 kbps, 44.1 kHz, tổng ~51 MB, `assets/audio/song-NN.mp3`), phát offline. Nguồn: bản MASTER 320 kbps do đơn vị cung cấp (thư mục `music/`, không nằm trong repo; ghép theo tên bài vì số thứ tự file khác thứ tự trong tài liệu). Phát trực tuyến qua `audioUrl` vẫn giữ làm tùy chọn, bài có file đóng gói luôn ưu tiên file | Chủ dự án chọn  | Có |
| D31 | Danh sách 15 bài lấy từ "Tài liệu dạy 15 bài hát quy định trong QĐ" (tên bài + giọng hát); tên bài được chuẩn hóa: "Tiến Quân ca" → "Tiến quân ca", "Vì nhân dân quên mình." → bỏ dấu chấm, "Tổ Quốc trong tim" → "Tổ quốc trong tim"; giọng hát hiển thị dưới tên bài ("Giọng G"). Schema `content.db` lên 2 (thêm `key_signature`, `audio_url`), nội dung lên v2 | Chủ dự án chọn  | Có |
| D32 | Lời và tác giả 15 bài chép từ bản nhạc PDF do đơn vị cung cấp: mỗi câu hát một dòng, các lời cách nhau một dòng trống, điệp khúc dùng `> `; bài nhiều lời ghi lần lượt theo thứ tự hát. Chỉ sửa khoảng cách chữ dính do dàn trang (vd. "phennày" → "phen này") và viết hoa đầu dòng; chính tả giữ nguyên (BR-01), các chỗ nghi lỗi được ghi ở §3 và đã sửa sau khi đơn vị xác nhận. Tên bài 7 giữ "Như có Bác trong ngày đại thắng" (khớp tài liệu và tiêu đề bản nhạc). Nội dung lên v3 | Chủ dự án chọn  | Có |
| D33 | Logo và ảnh tàu dùng bản cắt từ ảnh mẫu làm bản chính thức : `logo.png` 288×288 (đủ cho logo 64dp ở @3x = 192 px; icon app, adaptive icon, splash đã dựng từ logo này), `hero-ship.webp` 840×300. Đây đã là độ phân giải cao nhất ảnh mẫu (1024×1536) cho phép; không phóng to giả vì không thêm chi tiết. Khi có ảnh gốc nét hơn thì chép đè theo tài liệu 05 §8 "Thay ảnh logo hoặc ảnh tàu" | Đơn vị xác nhận | Có |
| D34 | *(Đã bỏ ở D42)* **Lời chạy theo câu hát**: mỗi bài có mốc `[giây, dòng]` (dòng -1 = nhạc dạo, một dòng có thể nhiều mốc khi hát lại) lưu ở cột `songs.lyric_cues` (schema 3, nội dung v5). Màn bài hát tô dòng đang hát, tự cuộn, chạm dòng để phát từ đó; trình phát cập nhật vị trí mỗi 250 ms. Mốc 15 bài ban đầu là bản nháp tự động (ước lượng từ file nhạc) rồi được chỉnh tay. Công cụ ước lượng tự động đã gỡ ở D39; màn "Căn lời" được dựng lại ở D40 | Chủ dự án chọn "Tự động + chỉnh tay" | Có |
| D35 | **Tranh minh họa tự vẽ bằng SVG** (`src/components/art/`: `scenes.tsx` 6 tranh ngang 3:1, `vignettes.tsx` 8 huy hiệu tròn, `palette.ts` bảng màu sáng/tối). Đặt ở: đầu mục (theo `icon` của mục, `art/mapping.ts`), đầu mục lục (theo loại văn bản), đầu chương/phần (huy hiệu chọn ổn định theo khóa nút), màn bài hát, màn trống và mục Thông tin. Tranh chỉ để trang trí, ẩn với trình đọc màn hình; không đổi schema nội dung. Không dùng ảnh chụp thật | Chủ dự án chọn "Tôi vẽ minh họa" + 4 vị trí | Có |
| D36 | **APK thử nghiệm build trên máy** (`expo prebuild` + `gradlew assembleRelease`, chỉ ABI `armeabi-v7a`, `arm64-v8a`), ký bằng khóa debug, nội dung production. `eas.json` có sẵn 3 profile để chuyển sang EAS khi phát hành; `appVersionSource: local` vì `app.config.ts` là file động | Cần APK thử trên máy thật; build EAS cần đăng nhập tài khoản Expo và tải mã nguồn + nội dung lên máy chủ Expo | Có |
| D37 | **Header các màn trong vẽ bằng React** (`AppHeader`, option `header` của Stack; nút bên phải qua `headerWithActions`), không dùng `headerRight`/`headerBackground` của header gốc. Header các tab giữ header JS của thanh tab | Bản cài Android tự thoát: `IllegalStateException: The specified child already has a parent` trong `ScreenStackHeaderConfig.onUpdate` (react-native-screens 4.31, Fabric) khi gắn lại view nút `headerRight` vào toolbar. Header ẩn thì toolbar không nhận view con nào nên đường lỗi này không còn | Có |
| D38 | **Khóa nội dung và tên file viết bằng tiếng Anh** (`kebab-case`): văn bản `decision-2775`, `conduct-lecture`, `cybersecurity-law-116-2025`…; mục `general-conduct`, `digital-environment`, `legal-library`, `songs`, `quiz`; bài hát `song-01`…`song-15`; id nút `chapter-N`, `article-NN`, `section-N`. Tài liệu đổi tên `01-product-requirements.md`…`08-decision-log.md`, README chính ở thư mục gốc | Chuẩn hóa toàn dự án trước khi phát hành; khóa chưa lên cửa hàng nên đổi được một lần. Đổi khóa nghĩa là đánh dấu cũ trên máy đã cài bản nội bộ sẽ hiện "Nội dung không còn tồn tại" (BR-08); `contentVersion` lên 6 để máy đã cài nhận DB mới. Từ đây BR-07 áp dụng nguyên văn | Không (BR-07) |
| D39 | **Bỏ nguồn nội dung và công cụ build khi hoàn thiện 1.0:** xóa thư mục `content/` (Markdown/JSON, nhạc nguồn, `.released.json`), thư mục `tools/` (build-db, import-docx, estimate-sync, validator V01–V12, test), màn "Căn lời" (`lyric-sync`, sau đó được dựng lại ở D40) và các script/thư viện đi kèm (`mammoth`, `yaml`). Gói nội dung chính thức là `assets/db/content.db` + `assets/audio/` + `src/generated/`; ô trắc nghiệm đặt `is_active = 0`, `meta.build_mode = 'production'` | Nội dung 1.0 đã hoàn chỉnh và đã nằm trong `content.db`; không còn cần quy trình soạn lại. Văn bản và lời bài hát vẫn đọc lại được từ `nodes.body` và `songs.lyrics`. Đổi lại, mọi cập nhật nội dung sau này làm thủ công theo tài liệu 05 §6 (kể cả dựng lại chỉ mục tìm kiếm) | Có — khôi phục được từ `content.db` nếu cần dựng lại công cụ |
| D40 | *(Đã bỏ ở D42)* **Dựng lại màn "Căn lời" (chỉ bản dev) kèm script `npm run lyrics:apply`**: căn mốc ngay trên emulator, lưu tạm trong `user.db` (khóa `dev.lyric_cues.<key>`), xuất JSON, rồi script ghi vào `songs.lyric_cues` của `content.db` và tăng phiên bản nội dung (tài liệu 05 §4.2) | Sau D39 chỉ còn cách sửa JSON bằng tay cho 15 bài; cần chỉnh lời chạy khớp nhạc mà không dựng lại cả quy trình build. Bản phát hành không có màn này (`__DEV__`) | Có |
| D41 | **Kiểm tra gói nội dung bằng test Node và thống nhất định dạng mã nguồn:** thêm `src/db/__tests__/content-db.test.ts` (chạy trong `npm test`) kiểm `assets/db/content.db` theo schema, phiên bản, icon, Markdown rút gọn, chỉ mục tìm kiếm, nhạc (mốc lời chạy bỏ ở D42); mọi file chữ dùng LF (`.gitattributes`); Prettier bỏ qua `*.md` | Thay phần kiểm tra mà validator V01–V12 trong `tools/` từng làm (D39), để sửa DB bằng tay vẫn có lưới an toàn. LF tránh diff giả giữa Windows và máy khác; bảng Markdown do Prettier căn sẽ rất rộng, khó đọc | Có |
| D42 | **Phiên bản 1.0 và bỏ lời chạy theo câu hát:** ứng dụng `version` = `1.0`; phiên bản nội dung đổi từ số nguyên (6) sang chuỗi `1.0` (`CONTENT_VERSION` và `meta.content_version`, app chỉ so bằng/khác). Màn bài hát chỉ hiển thị lời tĩnh: xóa `SyncedLyrics`, màn Căn lời, `lyricSyncStore`, `utils/lyrics.ts`, script `lyrics:apply`; trình phát bỏ tua tới dòng lời; `content.db` bỏ cột `songs.lyric_cues` (schema 3 → 4). Cài đặt bỏ truy vấn "nguồn tài liệu" không còn hiển thị | Đơn vị chỉ cần đọc lời khi học hát, không cần căn mốc cho từng bài; bỏ đi giảm mã nguồn và việc bảo trì mốc mỗi khi sửa lời. Máy đã cài nội dung 6 tự ghi đè sang 1.0 vì chuỗi phiên bản khác | Có — dựng lại được theo lịch sử D34/D40 |
| D29 | ~~Màn kiểm tra hệ thống chỉ có lối vào trong bản dev~~ — **đã gỡ** khi hoàn thiện 1.0 (cùng `assets/dev/test-tone.mp3`) | Màn này chỉ phục vụ kiểm chứng kỹ thuật ban đầu; kết quả đã ghi ở tài liệu 03 §8 | Không |
| D24 | `durationSec` của bài hát là tùy chọn, không tự đọc thời lượng MP3 | Tránh ước lượng sai với file VBR; trình phát tự lấy thời lượng thật | Có |
| D25 | Tiêu đề văn bản bài giảng: "Nội dung bài giảng Bộ quy tắc ứng xử" (lấy từ tên file, file Word không có dòng tiêu đề) | Đã được đơn vị xác nhận | ✅ Chốt |

## 3. Đính chính trong tài liệu nguồn

Theo BR-01, app giữ nguyên văn cho tới khi có xác nhận. **Cả 5 đính chính dưới đây đã được đơn vị xác nhận và đã sửa trong nội dung `decision-2775`.**

| # | Vị trí | Nguyên văn | Đã sửa thành |
|---|--------|-----------|---------|
| 1 | QĐ 2775 — Điều 10, khoản 5 | "phản hồi trên **mọi trường số**" | "môi trường số" |
| 2 | QĐ 2775 — Điều 13, khoản 4 | "nội dung tiêu cực, phản cảm (**khiểu dáng**, bạo lực...)" | "khiêu dâm" |
| 3 | QĐ 2775 — Điều 14, khoản 5 | "lừa đảo, **phát tán giả**" | "phát tán tin giả" |
| 4 | QĐ 2775 — Điều 15, khoản 1a | "**cùng cố** niềm tin" | "củng cố" |
| 5 | QĐ 2775 — Điều 15, khoản 2b | "có **hành vi phạm** các quy định" | "hành vi vi phạm" |

Các chỗ nghi lỗi trong bản nhạc của 15 bài hát cũng được đơn vị xác nhận và đã sửa trong lời bài hát (nội dung v4):

| Bài | Nguyên văn | Đã sửa thành |
|-----|-----------|--------------|
| 1 — Tiến quân ca | "gặp ghềnh", "xa trường" | "gập ghềnh", "sa trường" |
| 2 — Quốc tế ca | Điệp khúc ghi hai kiểu "Lanh téc na xi on na lơ" / "Lanh téc na xi-on nan lơ" | Thống nhất theo cách ghi đầu tiên "Lanh téc na xi on na lơ" |
| 7 | "dành chiến thắng" | "giành chiến thắng" |
| 9 | "Việt nam" | "Việt Nam" |
| 12 | "Chiễn sĩ" | "Chiến sĩ" |

## 4. Hạn chế đã biết và việc tiếp theo

Lộ trình theo mốc, có đánh dấu tiến độ: [plan.md](plan.md).

| # | Hạng mục | Chi tiết | Cần trước |
|---|----------|----------|-----------|
| T1 | Trắc nghiệm ôn tập (F11) | Soạn 30–40 câu có `source` (BR-05), đơn vị duyệt (BR-04), làm 3 màn (chọn bộ đề, làm bài, kết quả), repository `quiz` và `quizHistory`, hàm `shuffle` + test (BR-12). Schema, định dạng nguồn và validator V07 đã sẵn sàng | Bản có trắc nghiệm |
| T2 | Kiểm chứng iOS | Chạy thật FTS5 và phát nhạc khi bật nút im lặng; build preview iOS (cần tài khoản Apple Developer) | Phát hành iOS |
| T3 | Kiểm thử thiết bị thật | Chạy đủ checklist ở tài liệu 07 §2, gồm kiểm thử nâng cấp nội dung giữ nguyên đánh dấu | Phát hành chính thức |
| T4 | Toàn văn Tủ sách | Bổ sung toàn văn 6 văn bản giữ chỗ (Luật An ninh mạng 116/2025, Luật Chuyển đổi số 148/2025, Luật Bảo vệ bí mật Nhà nước, Luật Bảo vệ dữ liệu cá nhân, TT 81/2025/TT-BQP, QĐ 35/QĐ-TTg) và danh sách văn bản muốn đưa thêm | Theo từng đợt cập nhật nội dung |
| T5 | Kênh phân phối (D05) | Chọn nội bộ (APK/Ad Hoc/TestFlight) hay công khai (Google Play/App Store); nếu công khai cần chính sách quyền riêng tư, ảnh chụp màn hình và đồng ý của cơ quan chủ quản | Phát hành |
| T6 | Ký bản phát hành | APK build trên máy ký bằng khóa debug; bản phát hành thật cần khóa do EAS quản lý hoặc keystore riêng | Phát hành |
| T7 | Test component | Jest đã cấu hình nhưng chưa có test component (`ModuleGrid`, `RichText`, `BookmarkButton`) | Tùy chọn |
| T8 | Logo và ảnh tàu | Đang dùng bản cắt từ ảnh mẫu (D33); thay bằng ảnh gốc nét hơn nếu đơn vị có (chép đè đúng tên file) | Tùy chọn |

## 5. Thư viện đã chọn (CR-14)

| Thư viện | Lý do |
|----------|-------|
| expo-router | Điều hướng theo file, deep link |
| expo-sqlite | DB đóng gói, FTS5 |
| expo-audio | Phát MP3 (đóng gói — D30a; trực tuyến tùy chọn — D30) |
| expo-network | Kiểm tra có mạng trước khi phát nhạc trực tuyến (D30) |
| react-native-svg, expo-linear-gradient, expo-image | Đồ họa vector, gradient, ảnh WebP |
| expo-font (+ file `.ttf` Be Vietnam Pro, Roboto Condensed) | Font hỗ trợ tiếng Việt (D23) |
| @expo/vector-icons (Ionicons) | Icon giao diện (tab, nút, danh sách); có sẵn trong Expo, không cần native riêng |
| expo-constants, expo-status-bar | Phiên bản app trong Cài đặt; màu thanh trạng thái |
| zustand | Store nhẹ cho cài đặt và trình phát |
| @shopify/flash-list | Danh sách hiệu năng cao |
| eslint-config-prettier, prettier (dev) | Định dạng mã, tắt luật ESLint xung đột với Prettier |
| @types/node (dev) | Kiểu cho test Node (`node:test`, `node:sqlite`) |
