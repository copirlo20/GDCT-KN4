# Kế hoạch và lộ trình — GDCT KN4

> Quy ước: `[x]` đã xong · `[ ]` chưa làm · `[~]` làm dở (có ghi chú). Mã trong ngoặc (F.., BR.., CR.., D.., T..) dẫn chiếu tới các tài liệu 01–08. Mã `T1`–`T8` là các hạng mục ở tài liệu 08 §4.
>
> Khi hoàn thành một đầu việc, đánh dấu `[x]` tại đây và cập nhật tài liệu 07 §7, tài liệu 08 §4 nếu liên quan.

**Tiến độ chung (ứng dụng 1.0, nội dung 1.0):** M0–M5 ✅ · M6 (trắc nghiệm) ⬜ · M7 (hoàn thiện và phát hành) ⏳ · M8 (sau 1.0) ⬜

---

## M0 — Nền tảng kỹ thuật ✅

- [x] Dự án Expo SDK 58, TypeScript strict, expo-router, route trong `src/app/` (D21)
- [x] `app.config.ts`: tên, slug, scheme, mã định danh `vn.kiemngu.cd4.gdct` (D18), dọc màn hình (D19), tắt quyền micro và phát nền (D20)
- [x] ESLint, Prettier, Jest, `node --test`; chặn `fetch` bằng ESLint (CR-11)
- [x] Kiểm chứng trên emulator Android: FTS5, ghi đè `content.db` khi đổi phiên bản, `query_only`, phát MP3 đóng gói (tài liệu 03 §8)
- [~] Kiểm chứng FTS5 và phát nhạc khi bật nút im lặng trên iOS — cần thiết bị thật (**T2**)

## M1 — Dữ liệu và nội dung ✅

- [x] Schema `content.db` v3 và migration `user.db` (tài liệu 04), có test migration
- [x] Chuẩn hóa tiếng Việt và tìm kiếm không dấu (`normalizeVi`, BR-06), Markdown rút gọn, đoạn trích tìm kiếm, có test
- [x] Nội dung 1.0: bài giảng quy tắc ứng xử chung, QĐ 2775 (4 chương, 18 điều), 6 văn bản giữ chỗ của Tủ sách
- [x] 15 bài hát: tên, giọng hát, tác giả, lời, nhạc MP3 đóng gói (D30a–D33)
- [x] Đính chính nguồn đã được đơn vị xác nhận và áp dụng (tài liệu 08 §3)
- [x] Chuẩn hóa khóa nội dung và tên file sang tiếng Anh (D38)
- [x] Chuyển sang nội dung đóng gói sẵn, bỏ thư mục nguồn và công cụ build (D39)

## M2 — Khung giao diện ✅

- [x] Design token sáng/tối, font nhúng Be Vietnam Pro và Roboto Condensed (D23)
- [x] Trang chủ: logo, tiêu đề, ảnh tàu, sóng, lưới ô tiện ích 2/4/5 cột (D16)
- [x] 4 tab: Trang chủ, Tìm kiếm, Đã lưu, Cài đặt (D15)
- [x] Tranh minh họa SVG, icon ô tiện ích, header tự vẽ (D35, D37)
- [x] Màn lỗi khởi động và `ErrorBoundary` (CR-13)

## M3 — Đọc văn bản ✅

- [x] Module registry theo loại mục (D11), mục lục văn bản, màn đọc, nút Trước/Sau
- [x] Tủ sách, nhãn "Chờ bổ sung toàn văn" cho văn bản giữ chỗ (BR-02)

## M4 — Bài hát ✅

- [x] Danh sách, màn bài hát, trình phát, thanh phát thu gọn (BR-13)
- [x] Lời bài hát hiển thị tĩnh; đã bỏ lời chạy theo câu hát và màn "Căn lời" (D34, D40 → D42)

## M5 — Tiện ích đọc ✅

- [x] Tìm kiếm FTS5 có tô sáng từ khóa
- [x] Đánh dấu và danh sách "Đã lưu" có hoàn tác (BR-08)
- [x] Cỡ chữ 5 mức, chế độ sáng/tối/theo hệ thống, chia sẻ kèm trích dẫn
- [x] Cài đặt và Thông tin
- [x] Rà trợ năng: nhãn, vùng chạm 44 pt, tương phản, giảm chuyển động (CR-08)

---

## M6 — Trắc nghiệm ôn tập (F11) — **T1** ⬜

Schema, quy tắc (BR-04, BR-05, BR-11, BR-12) và bảng `quiz_attempts` đã có sẵn; ô tiện ích đang ẩn (`is_active = 0`).

- [ ] Soạn nháp 30–40 câu cho 2 bộ đề (quy tắc chung, môi trường số), mỗi câu có `source` trỏ tới điều/mục (BR-05)
- [ ] Gửi đơn vị duyệt; chỉ đưa câu đã duyệt vào `content.db` (BR-04)
- [ ] Thêm bộ đề và câu hỏi vào `content.db`, dựng lại dữ liệu theo tài liệu 05 §5–§6
- [ ] Repository `src/db/content/quiz.ts` và `src/db/user/quizHistory.ts`
- [ ] Hàm `shuffle` và rút đề (Fisher–Yates, không trùng câu, BR-12) kèm unit test
- [ ] Màn chọn bộ đề (điểm cao nhất), màn làm bài (khóa lựa chọn, đúng/sai, giải thích, "Xem điều khoản"), màn kết quả (BR-11, làm lại, xem lại câu sai)
- [ ] Bật ô "Ôn tập trắc nghiệm" (`is_active = 1`) và tăng phiên bản nội dung

## M7 — Hoàn thiện và phát hành ⏳

Chất lượng và kiểm thử
- [x] `npx tsc --noEmit`, `expo lint`, test `node --test` đều qua (gồm test kiểm tra gói `content.db`)
- [x] Chốt phiên bản: ứng dụng `1.0`, nội dung `1.0` (D42)
- [x] Rà soát và refactor mã nguồn: gom đường dẫn màn hình (`utils/routes.ts`), tiêu đề nút/bài (`utils/headings.ts`), tô sáng từ khóa (`ui/Highlighted.tsx`); bỏ code chết; sửa lỗi `shortLabel` cắt nhầm ký tự cuối
- [x] APK preview Android build trên máy (D36), đã chạy thử trên emulator
- [ ] Chạy đủ checklist kiểm thử thủ công (tài liệu 07 §2) trên thiết bị thật — **T3**
- [ ] Kiểm thử nâng cấp nội dung: cài bản cũ, đánh dấu vài mục, cài đè bản mới → đánh dấu còn nguyên, mục bị đổi khóa hiện "Nội dung không còn tồn tại" — **T3**
- [ ] Đo mở nguội ≤ 2,5 giây trên máy Android tầm trung (NFR-03)
- [ ] Test component (`ModuleGrid`, `RichText`, `BookmarkButton`) bằng Jest — **T7**, tùy chọn
- [x] Chuẩn hóa ký tự xuống dòng (LF) cho toàn dự án, thêm `.gitattributes`; Prettier bỏ qua `*.md`

Quản lý mã nguồn
- [ ] Commit đầu tiên của dự án (hiện chưa có commit nào) và gắn thẻ phát hành `v1.0-c1.0` (tài liệu 07 §6)

Chốt phương án phát hành
- [ ] Chọn kênh phân phối: nội bộ (APK, Ad Hoc, TestFlight) hay công khai (Google Play, App Store) — **T5** (D05)
- [ ] Nếu công khai: chính sách quyền riêng tư, khai báo Data Safety / App Privacy "không thu thập dữ liệu" (BR-09), ảnh chụp màn hình, văn bản đồng ý của cơ quan chủ quản
- [ ] Ký bản phát hành: khóa do EAS quản lý hoặc keystore riêng thay cho khóa debug — **T6**
- [ ] Build lại APK/AAB từ nội dung hiện tại (APK trong `dist/` còn dùng khóa nội dung cũ)

iOS
- [ ] Kiểm chứng FTS5 và phát nhạc khi bật nút im lặng trên iPhone thật — **T2**
- [ ] Build preview iOS (cần tài khoản Apple Developer) — **T2**

## M8 — Sau 1.0 (nội dung và cải tiến) ⬜

- [ ] Bổ sung toàn văn 6 văn bản giữ chỗ của Tủ sách và danh sách văn bản muốn thêm — **T4**
  - [ ] Luật An ninh mạng 116/2025/QH15
  - [ ] Luật Chuyển đổi số 148/2025/QH15
  - [ ] Luật Bảo vệ bí mật Nhà nước
  - [ ] Luật Bảo vệ dữ liệu cá nhân
  - [ ] Thông tư 81/2025/TT-BQP
  - [ ] Quyết định 35/QĐ-TTg
- [ ] Thay logo và ảnh tàu bằng ảnh gốc nét hơn nếu đơn vị có — **T8** (chép đè đúng tên file, tài liệu 05 §6)
- [ ] Cân nhắc phát nhạc khi khóa màn hình / chạy nền (D20) và cập nhật nội dung qua mạng (D01) cho phiên bản sau

---

## Việc cần từ phía đơn vị (không chặn việc code)

- [x] Xác nhận mã định danh app (D18)
- [x] 15 bài hát: tên, tác giả, lời, nhạc (D30a, D31, D32)
- [x] Xác nhận các đính chính chính tả (tài liệu 08 §3)
- [x] Xác nhận đơn vị biên soạn và tiêu đề bài giảng (D25)
- [ ] Toàn văn các văn bản của Tủ sách (**T4**)
- [ ] Duyệt bộ câu hỏi trắc nghiệm (**T1**)
- [ ] Chọn kênh phân phối (**T5**)
- [ ] Đồng ý cho phát hành công khai logo, tên đơn vị và nội dung văn bản (nếu chọn kênh công khai)
