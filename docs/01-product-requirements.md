# 01 — Yêu cầu sản phẩm

Tài liệu mô tả phạm vi và yêu cầu của **phiên bản 1.0**. Mã `F..` là tính năng, `FR-..` là yêu cầu chức năng, `NFR-..` là yêu cầu phi chức năng; các mã này được dẫn chiếu trong tài liệu 06 và 07.

## 1. Mục tiêu

- Giúp cán bộ, chiến sĩ Chi đội Kiểm ngư số 4 **tra cứu, học tập và ôn luyện** các quy tắc ứng xử mọi lúc, kể cả khi đang công tác trên biển không có mạng.
- Tập trung các văn bản pháp luật liên quan và các bài hát quy định vào một ứng dụng.
- Cho phép **mở rộng nội dung** (thêm văn bản, bài hát, câu hỏi, mục tiện ích mới) bằng cách cập nhật `content.db`, hạn chế tối đa việc sửa code.

## 2. Người dùng

| Nhóm | Đặc điểm | Hệ quả thiết kế |
|------|----------|-----------------|
| Cán bộ, chiến sĩ | Nhiều độ tuổi, dùng cả điện thoại Android phổ thông lẫn iPhone, thường xuyên ở trên tàu không có sóng | Chạy offline 100%, chữ to chỉnh được, chế độ tối, app nhẹ và khởi động nhanh |
| Cán bộ chính trị | Dùng app để quán triệt, kiểm tra nhận thức | Chia sẻ nội dung có trích dẫn nguồn; trắc nghiệm có trích dẫn điều khoản (dự kiến, xem §3.2) |
| Người quản trị nội dung | Có kỹ năng máy tính cơ bản và biết làm việc với SQLite | Nội dung nằm trong một file `content.db` có cấu trúc rõ ràng; quy trình cập nhật ở tài liệu 05 §6 |

## 3. Phạm vi phiên bản 1.0

### 3.1 Đã hoàn thành trong 1.0

| Mã | Tính năng |
|----|-----------|
| F01 | Màn hình chính (logo, tên đơn vị, cờ, tiêu đề, ảnh tàu, khung "TIỆN ÍCH"), **không có** mục Biển đảo Việt Nam |
| F02 | Mục **Quy tắc ứng xử chung**: mục lục và màn đọc (nguồn: bài giảng) |
| F03 | Mục **Quy tắc ứng xử trong môi trường số**: mục lục chương/điều và màn đọc (nguồn: QĐ 2775/QĐ-BQP) |
| F04 | Mục **Tủ sách pháp luật**: danh sách văn bản, mỗi văn bản có mục lục và màn đọc. Văn bản chưa có toàn văn hiển thị nhãn "Chờ bổ sung toàn văn" |
| F05 | Mục **15 bài hát quy định**: danh sách (tên, giọng hát), lời bài hát, phát nhạc (phát/tạm dừng, tua, bài trước/sau, tự chuyển bài), thanh phát nhạc thu gọn. Nhạc **đóng gói trong app, phát offline** (D30a); `audioUrl` phát trực tuyến chỉ là tùy chọn cho bài bổ sung sau. Lời hiển thị tĩnh, không chạy theo câu hát (D42) |
| F06 | **Tìm kiếm toàn văn** trên mọi văn bản và bài hát, gõ có dấu hay không dấu đều tìm được, tô sáng từ khóa |
| F07 | **Đánh dấu** điều/mục/bài hát và danh sách "Đã lưu" |
| F08 | **Cỡ chữ** khi đọc (5 mức) |
| F09 | **Chế độ tối**: theo hệ thống, luôn sáng hoặc luôn tối |
| F10 | **Chia sẻ** nội dung một điều/mục/bài hát dưới dạng văn bản, kèm trích dẫn nguồn |
| F12 | **Cài đặt / Thông tin**: phiên bản app, phiên bản nội dung, đơn vị biên soạn |
| F13 | **Khả năng mở rộng**: các ô tiện ích, văn bản, bài hát và câu hỏi đều nằm trong `content.db` |

F11 (trắc nghiệm ôn tập) được giữ chỗ mã số nhưng chưa nằm trong 1.0, xem §3.2.

### 3.2 Ngoài phạm vi 1.0 (có thể làm ở phiên bản sau)

- **F11 — Trắc nghiệm ôn tập:** chọn bộ đề, mỗi lượt lấy ngẫu nhiên N câu, phản hồi ngay, giải thích và liên kết đến điều khoản, chấm điểm, lưu lịch sử. Đã có sẵn schema (`quiz_*` trong `content.db`, `quiz_attempts` trong `user.db`), định dạng dữ liệu (tài liệu 05 §5) và quy tắc nghiệp vụ (BR-04, BR-05, BR-11, BR-12). Còn thiếu: bộ câu hỏi được đơn vị duyệt và giao diện. Trong 1.0 ô "Ôn tập trắc nghiệm" bị ẩn (`is_active = 0`, BR-03); màn của nó chỉ báo "sắp có" nếu bật lại.
- Tải nội dung qua mạng / OTA. Hiện tại nội dung chỉ được cập nhật qua bản build mới (xem quyết định D01).
- Mục "Biển đảo Việt Nam".
- Phát nhạc khi khóa màn hình hoặc khi app chạy nền.
- Đăng nhập, phân quyền, đồng bộ dữ liệu giữa các thiết bị.
- Thống kê sử dụng (analytics) hoặc gửi dữ liệu ra ngoài.
- Hiển thị bảng, hình ảnh trong văn bản; xem file PDF.
- Đa ngôn ngữ. App chỉ có tiếng Việt.

## 4. Yêu cầu chức năng chi tiết

### F01 — Màn hình chính
- FR-01.1 Hiển thị phần đầu trang với logo Kiểm ngư, dòng "CHI ĐỘI KIỂM NGƯ SỐ 4" và lá cờ.
- FR-01.2 Hiển thị khung tiêu đề 2 dòng: "CÁC QUY TẮC ỨNG XỬ" (màu đỏ) và "TRONG CHI ĐỘI KIỂM NGƯ SỐ 4" (màu xanh đậm). Chữ được lấy từ `content.db`.
- FR-01.3 Hiển thị ảnh tàu kiểm ngư, đường sóng phân cách và dải tiêu đề "★ TIỆN ÍCH ★".
- FR-01.4 Lưới ô tiện ích lấy từ bảng `modules` (chỉ các mục `is_active = 1`), sắp theo `sort_order`. Bấm vào một ô sẽ mở màn tương ứng với loại mục.
- FR-01.5 Mục không có nội dung sẽ bị ẩn khi build production (BR-03).

### F02, F03, F04 — Văn bản
- FR-02.1 Màn mục lục hiển thị thông tin văn bản (số hiệu, cơ quan ban hành, ngày, trích yếu) và cây mục lục theo cấp (chương → điều, hoặc mục → tiểu mục).
- FR-02.2 Màn đọc hiển thị nhãn (ví dụ "Điều 8"), tiêu đề và nội dung, có nút **Trước / Sau** để chuyển giữa các mục đọc được theo thứ tự văn bản.
- FR-02.3 Trên màn đọc có các nút: đánh dấu, chia sẻ, chỉnh cỡ chữ.
- FR-04.1 Tủ sách liệt kê các văn bản thành thẻ: loại văn bản, tiêu đề, số hiệu, ngày ban hành. Một văn bản có thể đồng thời thuộc nhiều mục (ví dụ QĐ 2775 vừa là mục riêng vừa nằm trong tủ sách).
- FR-04.2 Văn bản giữ chỗ (`is_placeholder`) chỉ hiển thị thông tin cùng nhãn "Chờ bổ sung toàn văn" và không mở được.

### F05 — Bài hát
- FR-05.1 Danh sách hiển thị số thứ tự, tên bài, tác giả, thời lượng và nhãn "Chờ bổ sung" nếu là dữ liệu giữ chỗ.
- FR-05.2 Màn bài hát hiển thị lời và trình phát (phát/tạm dừng, thanh tua kèm thời gian, bài trước, bài sau). Khi hết bài thì tự chuyển sang bài tiếp theo.
- FR-05.3 Đang phát nhạc mà chuyển sang màn khác thì vẫn phát tiếp, và có thanh phát thu gọn phía trên thanh tab.
- FR-05.4 Bài chưa có file âm thanh thì nút phát bị vô hiệu, kèm chú thích "Chưa có bản nhạc".
- FR-05.5 Trên iOS, nhạc vẫn phát khi máy đang bật chế độ im lặng.
- FR-05.6 *(Đã bỏ — D42.)* Lời bài hát chỉ hiển thị tĩnh, không tô dòng đang hát, không tự cuộn theo nhạc.

### F06 — Tìm kiếm
- FR-06.1 Từ khóa tối thiểu 2 ký tự, tìm sau khi ngừng gõ 250 ms.
- FR-06.2 Không phân biệt hoa/thường và có dấu/không dấu ("bi mat" khớp "bí mật", "dang" khớp "Đảng").
- FR-06.3 Kết quả được nhóm theo văn bản / bài hát, có đoạn trích ngắn và tô sáng từ khóa. Bấm vào kết quả sẽ mở màn đọc hoặc màn bài hát.
- FR-06.4 Không có kết quả thì hiển thị gợi ý: kiểm tra chính tả, thử từ khóa ngắn hơn.

### F07 — Đánh dấu
- FR-07.1 Bấm biểu tượng dấu trang để thêm hoặc bỏ đánh dấu, có phản hồi ngay (đổi biểu tượng và hiện thông báo ngắn).
- FR-07.2 Tab "Đã lưu" liệt kê các mục đã đánh dấu, mới nhất ở trên, và cho xóa từng mục.
- FR-07.3 Nếu mục đã lưu không còn trong nội dung mới thì hiển thị "Nội dung không còn tồn tại" kèm nút xóa (BR-08).

### F08, F09 — Cỡ chữ, giao diện
- FR-08.1 Có 5 mức cỡ chữ (Nhỏ, Vừa – mặc định, Lớn, Rất lớn, Cực lớn), áp dụng cho màn đọc, lời bài hát và trắc nghiệm. Có xem trước ngay trong Cài đặt.
- FR-09.1 Chế độ giao diện có 3 lựa chọn: Theo hệ thống (mặc định), Sáng, Tối. Đổi chế độ có hiệu lực ngay, không phải khởi động lại.

### F10 — Chia sẻ
- FR-10.1 Nội dung chia sẻ theo mẫu:
  ```
  <Nhãn>. <Tiêu đề>
  <Nội dung thuần văn bản>

  — Trích: <Tên văn bản> (<Số hiệu>)
  Ứng dụng GDCT KN4
  ```
- FR-10.2 Dùng bảng chia sẻ của hệ điều hành (Zalo, Messenger, sao chép…).

### F11 — Trắc nghiệm (đặc tả cho phiên bản sau, chưa cài đặt trong 1.0)
- FR-11.1 Màn chọn bộ đề hiển thị tên, số câu mỗi lượt và điểm cao nhất.
- FR-11.2 Mỗi lượt lấy ngẫu nhiên `draw_count` câu (mặc định 10) trong bộ đề. Thứ tự đáp án được xáo trộn trừ khi câu hỏi có `fixed_order`.
- FR-11.3 Chọn đáp án xong thì khóa lựa chọn, tô xanh đáp án đúng, tô đỏ đáp án đã chọn nếu sai, rồi hiện giải thích và liên kết "Xem điều khoản".
- FR-11.4 Màn kết quả có điểm (số câu đúng/tổng và %), lời nhận xét theo ngưỡng (BR-11), các nút "Làm lại", "Xem lại câu sai" và "Về trang chủ".
- FR-11.5 Lưu lịch sử làm bài vào `user.db`.

### F12 — Cài đặt / Thông tin
- FR-12.1 Hiển thị phiên bản app (ví dụ `1.0`) và phiên bản nội dung kèm ngày phát hành (ví dụ `Bản 1.0 (phát hành 15/12/2026)`).
- FR-12.2 Hiển thị đơn vị biên soạn.

## 5. Yêu cầu phi chức năng

| Mã | Yêu cầu | Mức đạt |
|----|---------|---------|
| NFR-01 | Hoạt động offline | Mọi tính năng chạy khi không có mạng, kể cả 15 bài hát (nhạc đóng gói — D30a). Riêng bài bổ sung sau chỉ khai báo `audioUrl` (D30) mới cần mạng: khi mất mạng báo "Cần kết nối mạng", lời bài hát vẫn đọc được |
| NFR-02 | Nền tảng | Android 7.0+ (API 24), iOS 15.1+ (theo mặc định Expo SDK đang dùng), điện thoại và máy tính bảng |
| NFR-03 | Khởi động | Mở nguội ≤ 2,5 giây trên máy Android tầm trung (RAM 4 GB) |
| NFR-04 | Tốc độ phản hồi | Truy vấn DB ≤ 50 ms; tìm kiếm ≤ 150 ms; chuyển màn mượt 60 fps |
| NFR-05 | Dung lượng | App ≤ 40 MB khi chưa tính nhạc; mỗi bài MP3 ≤ 5 MB |
| NFR-06 | Trợ năng | Vùng chạm ≥ 44×44 pt, tương phản WCAG AA, có nhãn cho trình đọc màn hình, tôn trọng cỡ chữ hệ thống (có giới hạn) |
| NFR-07 | Quyền riêng tư | Không thu thập dữ liệu cá nhân, không xin quyền hệ thống (vị trí, danh bạ, camera…) |
| NFR-08 | An toàn dữ liệu người dùng | Cập nhật nội dung không làm mất đánh dấu, cài đặt và lịch sử |
| NFR-09 | Khả năng mở rộng | Thêm văn bản, bài hát, câu hỏi hoặc mục mới cùng loại mà không sửa code (chỉ cần cập nhật `content.db`, tài liệu 05 §6) |
| NFR-10 | Chính xác nội dung | Văn bản giữ đúng nguyên văn nguồn (BR-01) |

## 6. Ánh xạ nội dung của phiên bản 1.0

| Ô tiện ích (`key`) | Loại | Nguồn | Ghi chú |
|--------------------|------|-------|---------|
| Quy tắc ứng xử chung (`general-conduct`) | `document` | Bài giảng bộ quy tắc ứng xử (`conduct-lecture`) | 5 mục lớn, tiểu mục a) b) c); đã bỏ các ghi chú "(x điểm)" |
| Quy tắc ứng xử trong môi trường số (`digital-environment`) | `document` | QĐ 2775/QĐ-BQP (`decision-2775`) | 4 chương, 18 điều |
| Tủ sách pháp luật (`legal-library`) | `library` | QĐ 2775 + 6 văn bản giữ chỗ | Văn bản giữ chỗ là những văn bản được viện dẫn trong nguồn: Luật An ninh mạng 116/2025/QH15, Luật Chuyển đổi số 148/2025/QH15, Luật Bảo vệ bí mật Nhà nước, Luật Bảo vệ dữ liệu cá nhân, TT 81/2025/TT-BQP, QĐ 35/QĐ-TTg. Toàn văn bổ sung dần |
| 15 bài hát quy định (`songs`) | `songs` | Tài liệu dạy 15 bài hát, bản nhạc và bản thu | 15 bài đủ tên, giọng hát, tác giả, lời và nhạc MP3 |
| Ôn tập trắc nghiệm (`quiz`) | `quiz` | Chưa có bộ câu hỏi | Ô thứ 5 (vị trí của mục Biển đảo trong thiết kế). Bị ẩn trong 1.0 (BR-03) |
