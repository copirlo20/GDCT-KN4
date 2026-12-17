# 06 — Quy tắc và quy ước

Phần A là **quy tắc nghiệp vụ (BR)**, áp dụng cho nội dung và hành vi của app. Phần B là **quy tắc lập trình (CR)**, áp dụng cho mã nguồn. Mỗi quy tắc có mã để dẫn chiếu trong code review, test case và commit.

---

## A. Quy tắc nghiệp vụ

### Nội dung

**BR-01 — Giữ nguyên văn.** Nội dung văn bản trong `content.db` phải giữ đúng nguyên văn tài liệu nguồn. Chỉ được phép:
- bỏ các ghi chú chấm điểm nội bộ dạng "(x điểm)";
- chuẩn hóa khoảng trắng, dấu ngoặc kép và Unicode NFC;
- tách tiêu đề thành `nhãn | tiêu đề`.

Lỗi chính tả nghi ngờ **không được tự ý sửa**. Phải ghi vào danh sách đính chính (tài liệu 08 §3) và chờ đơn vị xác nhận; chỉ sửa sau khi đã có xác nhận, và giữ lại bảng đính chính để truy vết. Năm đính chính trong QĐ 2775 và các chỗ sửa lời bài hát của bản 1.0 đều đã được xác nhận.

**BR-02 — Dữ liệu giữ chỗ phải nhìn thấy được.** Bài hát hoặc văn bản giữ chỗ luôn mang nhãn "Chờ bổ sung" trên giao diện. App không được hiển thị nội dung bịa đặt như thể là thật.

**BR-03 — Ẩn mục rỗng.** Mục không có nội dung hiển thị được phải được đặt `is_active = 0` để bị ẩn khỏi trang chủ. Cụ thể:
- `document`/`library`: không có văn bản nào;
- `songs`: không có bài hát nào;
- `quiz`: không có câu hỏi nào đã được duyệt.

Văn bản hoặc bài hát giữ chỗ vẫn tính là có nội dung.

**BR-04 — Trắc nghiệm phải được duyệt** (áp dụng khi tính năng trắc nghiệm ra mắt). Chỉ câu hỏi đã được đơn vị duyệt mới được đưa vào `content.db` của bản phát hành. Bộ câu hỏi nháp do nhóm phát triển soạn phải được duyệt trước.

**BR-05 — Trích dẫn nguồn.** Mọi câu hỏi trắc nghiệm phải có `source` trỏ tới điều/mục làm căn cứ. Nội dung chia sẻ luôn kèm dòng "— Trích: <văn bản> (<số hiệu>)".

### Tìm kiếm

**BR-06 — Tìm không dấu.** Từ khóa và nội dung được so khớp sau khi qua `normalizeVi()`: bỏ dấu thanh và dấu mũ, `đ/Đ → d`, chuyển chữ thường. Hàm này giữ nguyên độ dài chuỗi NFC. Kết quả hiển thị luôn dùng văn bản gốc có dấu.

### Dữ liệu người dùng

**BR-07 — Khóa bất biến.** Khóa của mục, văn bản, nút, bài hát và câu hỏi đã phát hành thì không được đổi hay dùng lại cho nội dung khác. Bộ khóa tiếng Anh hiện tại được chốt ở 1.0 (tài liệu 08 D38); từ đây trở đi quy tắc này áp dụng nguyên văn.

**BR-08 — Đánh dấu bền vững.** Cập nhật nội dung không làm mất đánh dấu. Đánh dấu trỏ tới khóa không còn tồn tại thì vẫn được giữ, hiển thị bằng `title_snapshot` kèm trạng thái "Nội dung không còn tồn tại", và chỉ bị xóa khi người dùng bấm xóa.

**BR-09 — Không thu thập dữ liệu.** App không gửi dữ liệu ra ngoài thiết bị, không có analytics, quảng cáo hay báo lỗi từ xa. Mọi dữ liệu người dùng chỉ nằm trong `user.db`.

### Mở rộng

**BR-10 — Tương thích về sau.** Gặp `type` mục hoặc `icon` không biết thì app bỏ qua hoặc dùng icon mặc định `book`, không được crash.

### Trắc nghiệm (dự kiến)

**BR-11 — Chấm điểm và nhận xét** (áp dụng khi tính năng trắc nghiệm ra mắt). Điểm = số câu đúng / số câu của lượt. Lời nhận xét theo ngưỡng:

| Tỉ lệ đúng | Nhận xét |
|------------|----------|
| ≥ 90% | "Xuất sắc! Đồng chí nắm vững quy tắc." |
| 70–89% | "Khá tốt. Hãy ôn lại các câu sai." |
| 50–69% | "Đạt. Cần đọc lại các điều khoản liên quan." |
| < 50% | "Chưa đạt. Hãy ôn tập lại nội dung quy tắc." |

**BR-12 — Rút đề.** Nếu bộ đề có ít câu hơn `draw_count` thì lấy toàn bộ số câu đang có. Trong một lượt không có câu trùng nhau.

### Âm thanh

**BR-13 — Một nguồn phát.** Tại mỗi thời điểm chỉ phát một bài. Mở bài mới thì bài cũ dừng. Âm thanh phát ra từ app khác sẽ làm app tạm dừng theo cơ chế audio focus của hệ điều hành.

---

## B. Quy tắc lập trình

**CR-01 — TypeScript strict.** Bật `"strict": true`, không dùng `any` (bắt buộc dùng thì phải chú thích lý do). `tsc --noEmit` phải sạch lỗi.

**CR-02 — Lint/format.** ESLint (`eslint-config-expo`) và Prettier (mặc định, `printWidth 100`, dấu nháy đơn) phải qua trước khi commit.

**CR-03 — Đặt tên.**
- Component, file component: `PascalCase.tsx`.
- Hook: `useXxx.ts`. Tiện ích: `camelCase.ts`. Hằng: `UPPER_SNAKE`.
- Route expo-router: `kebab-case` hoặc `[param]` theo quy ước của expo-router.
- Mã nguồn, tên biến và comment kỹ thuật viết bằng tiếng Anh. Chuỗi hiển thị viết tiếng Việt.

**CR-04 — Tách tầng dữ liệu.** SQL chỉ nằm trong `src/db/**`. Component và screen gọi hàm repository hoặc hook, không gọi `db.*` trực tiếp. Truy vấn luôn dùng tham số `?`, không nối chuỗi. Riêng truy vấn FTS thì từ khóa phải được thoát ký tự `"` trước khi ghép.

**CR-05 — Chuỗi giao diện tập trung.** Mọi chuỗi hiển thị cố định nằm trong `src/strings/vi.ts`. Riêng nội dung đến từ DB thì lấy từ DB.

**CR-06 — Không hard-code style.** Màu, cỡ chữ, khoảng cách và bo góc lấy từ `src/theme`. Không viết mã màu hex trong component, trừ trong `src/components/art/**` (hình vẽ SVG).

**CR-07 — Responsive.** Không dùng kích thước cố định theo pixel cho bố cục chính. Dùng `useWindowDimensions` và các ngưỡng ở tài liệu 02 §5.1. Mọi màn phải bọc `SafeAreaView`/`useSafeAreaInsets`.

**CR-08 — Trợ năng.** Phần tử bấm được phải có `accessibilityRole` và `accessibilityLabel` (nếu không có chữ hiển thị), với `hitSlop` hoặc kích thước đủ 44 pt. Chuyển động (cuộn tự động, hiệu ứng mở bảng) tắt khi hệ thống bật "Giảm chuyển động" (`useReduceMotion`). Chữ đạt tương phản ≥ 4.5:1 ở cả hai chế độ.

**CR-09 — File sinh tự động.** Không sửa tay `src/generated/**` và `assets/db/content.db`. Các file này là gói nội dung đã đóng gói sẵn, được commit cùng mã nguồn. Sửa chúng theo quy trình ở tài liệu 05 §6 và luôn đi kèm tăng `contentVersion`.

**CR-10 — Migration bất biến.** Migration `user.db` đã phát hành thì không sửa, chỉ thêm file mới với số lớn hơn. Mỗi migration phải chạy được trên DB của mọi phiên bản trước.

**CR-11 — Không gọi mạng.** Không dùng `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource` và không thêm thư viện cần mạng khi chạy (trừ công cụ dev). ESLint chặn các API này trong `src/` (gồm cả `src/app/`). **Ngoại lệ duy nhất (D30, tùy chọn — 15 bài hiện tại đều đóng gói, D30a):** trình phát (`playerStore`) phát nhạc từ `audioUrl` khai báo trong cột `songs.audio_url` (chỉ link `https`), và đọc trạng thái mạng bằng `expo-network` trước khi phát. Không gửi dữ liệu người dùng đi đâu.

**CR-12 — Hiệu năng danh sách.** Danh sách có thể vượt 30 phần tử thì dùng `FlashList`. Component hàng phải `memo` và có `keyExtractor` theo khóa nội dung.

**CR-13 — Xử lý lỗi.** Mỗi màn được bọc `ErrorBoundary`. Hàm async phải `try/catch` tại ranh giới UI và hiển thị trạng thái lỗi thân thiện. Không nuốt lỗi im lặng.

**CR-14 — Phụ thuộc.** Thư viện native chỉ dùng loại tương thích Expo (cài bằng `npx expo install`). Thêm thư viện mới phải ghi lý do vào tài liệu 08.

**CR-15 — Kiểm thử bắt buộc.** Phải có unit test cho:
- `normalizeVi`, `markdown-lite`, `snippet`, `format`, `headings`, `routes`, `shareText` (và `shuffle`/rút đề khi làm tính năng trắc nghiệm);
- migration `user.db`;
- gói nội dung `assets/db/content.db` (`content-db.test.ts`): mọi lần sửa DB phải qua test này.

Lỗi đã sửa thì phải kèm test tái hiện.

**CR-16 — Commit.** Theo Conventional Commits (`feat:`, `fix:`, `content:`, `docs:`, `chore:`…). Thay đổi nội dung dùng tiền tố `content:` và ghi rõ `contentVersion`.
