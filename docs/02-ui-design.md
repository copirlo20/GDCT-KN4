# 02 — Thiết kế giao diện

Màn hình chính được dựng theo ảnh thiết kế mẫu của đơn vị (logo và ảnh tàu được cắt từ ảnh đó, xem §3). Phong cách chủ đạo: **biển xanh, trời sáng, chữ tiêu đề in hoa dạng condensed, thẻ trắng viền xanh nhạt, điểm nhấn đỏ – vàng của quốc kỳ**.

## 1. Nguyên tắc

1. **Màn chính bám sát thiết kế mẫu**, các màn bên trong ưu tiên dễ đọc: nền sáng, chữ lớn, ít trang trí.
2. **Vector trước, ảnh sau**: lá cờ, sóng, icon ô tiện ích và nền vẽ bằng SVG để nét trên mọi mật độ màn hình. Chỉ logo và ảnh tàu dùng ảnh bitmap. Tranh minh họa đầu mục, đầu chương, màn bài hát và màn trống cũng vẽ bằng SVG, có bộ màu riêng cho chế độ tối (D35).
3. **Một nguồn token**: mọi màu, cỡ chữ, khoảng cách lấy từ `src/theme/tokens.ts` (CR-06).
4. **Sáng/tối đều đạt tương phản AA**.

## 2. Design token

### 2.1 Màu — chế độ sáng

| Token | Giá trị | Dùng cho |
|-------|---------|----------|
| `navy900` | `#0D3B8E` | Chữ tiêu đề xanh đậm, dải "TIỆN ÍCH", tab đang chọn |
| `blue700` | `#1556B8` | Header các màn trong, nút chính |
| `blue500` | `#1E6FD9` | Liên kết, viền nhấn, sóng đậm |
| `blue300` | `#7DB5F0` | Sóng nhạt, đường kẻ trang trí |
| `blue100` | `#DCEBFC` | Đáy gradient của thẻ |
| `sky50` | `#EEF6FF` | Nền màn hình trong |
| `skyTop` → `skyBottom` | `#4E9FEA` → `#CFE6FB` | Gradient nền trời ở màn chính |
| `red600` | `#D52B1E` | Dòng tiêu đề đỏ, nền cờ, trạng thái sai |
| `gold400` | `#FFCD1F` | Ngôi sao trên dải tiêu đề, sao cờ, nhấn mạnh |
| `green600` | `#1E9E5A` | Đáp án đúng |
| `tileBorder` | `#A9CDF2` | Viền thẻ tiện ích |
| `textPrimary` | `#0F2A5C` | Chữ nội dung |
| `textSecondary` | `#4A6085` | Chú thích, metadata |
| `surface` | `#FFFFFF` | Thẻ, khung |
| `divider` | `#D5E3F3` | Đường phân cách |

### 2.2 Màu — chế độ tối

| Token | Giá trị |
|-------|---------|
| `background` | `#0B1A33` |
| `surface` | `#132849` |
| `surfaceAlt` | `#1A3460` |
| `textPrimary` | `#E6EEF9` |
| `textSecondary` | `#A9BBD6` |
| `primary` | `#5AA2FF` |
| `red` | `#FF6B5E` |
| `gold` | `#FFD54A` |
| `green` | `#4CD38A` |
| `divider` | `#24406B` |

Ở chế độ tối, màn chính vẫn giữ ảnh tàu, nhưng nền chuyển sang gradient `#0B1A33 → #163A6E` và thẻ tiện ích dùng `surface` với viền `#2E5590`.

### 2.3 Kiểu chữ

| Vai trò | Font | Cỡ / dòng | Ghi chú |
|---------|------|-----------|---------|
| `displayXL` | Roboto Condensed ExtraBold | 30/34 | "CÁC QUY TẮC ỨNG XỬ", in hoa |
| `displayL` | Roboto Condensed Bold | 21/26 | "TRONG CHI ĐỘI KIỂM NGƯ SỐ 4", tên đơn vị |
| `tileLabel` | Roboto Condensed Bold | 15/18 | Nhãn ô tiện ích, in hoa, tối đa 3 dòng |
| `ribbon` | Roboto Condensed ExtraBold | 20/24 | "TIỆN ÍCH", giãn chữ 2 |
| `headerTitle` | Be Vietnam Pro SemiBold | 17/22 | Tiêu đề thanh điều hướng |
| `h1` | Be Vietnam Pro Bold | 22/30 | Tiêu đề mục trong màn đọc |
| `label` | Be Vietnam Pro SemiBold | 15/20 | "Điều 8", "Chương I" |
| `body` | Be Vietnam Pro Regular | 16/26 | Nội dung (nhân với hệ số cỡ chữ) |
| `caption` | Be Vietnam Pro Regular | 13/18 | Metadata, chú thích |

- Cả hai font đều hỗ trợ đầy đủ tiếng Việt, giấy phép OFL/Apache. Font được **đóng gói cùng app** (file `.ttf` trong `assets/fonts/`, nạp bằng `useFonts` khi khởi động, splash che tới khi nạp xong), không tải qua mạng.
- Hệ số cỡ chữ của người dùng (FR-08): `0.875 · 1.0 · 1.125 · 1.25 · 1.5`, áp dụng cho `body`, `h1`, `label`, lời bài hát và trắc nghiệm.
- Chữ hiển thị (display) dùng `maxFontSizeMultiplier = 1.2`, chữ nội dung dùng `1.6`, để bố cục không vỡ khi người dùng đặt cỡ chữ hệ thống lớn.

### 2.4 Khoảng cách, bo góc, đổ bóng

- Khoảng cách theo thang 4: `xs 4 · sm 8 · md 12 · lg 16 · xl 24 · 2xl 32`.
- Bo góc: `sm 8` (nút), `md 16` (thẻ tiện ích, thẻ văn bản), `pill 999` (khung tiêu đề, dải tiêu đề, nhãn).
- Đổ bóng thẻ: iOS `shadowColor #0D3B8E, opacity .15, radius 8, offset (0,4)`, Android `elevation 4`.

## 3. Tài nguyên hình ảnh

| Tài nguyên | Cách tạo | File |
|------------|----------|------|
| Logo Kiểm ngư Việt Nam | Cắt từ ảnh mẫu, tách nền thành ảnh tròn, 288×288 px | `assets/images/logo.png` |
| Ảnh tàu KN-466 kèm trời và biển | Cắt dải giữa ảnh mẫu, WebP 840×300 px | `assets/images/hero-ship.webp` |
| Lá cờ đỏ sao vàng | SVG | `src/components/art/Flag.tsx` |
| Chim hải âu | SVG đơn giản | `src/components/art/Gulls.tsx` |
| Sóng phân cách và sóng chân trang | SVG path nhiều lớp (`blue500`, `blue300`, trắng) | `src/components/art/Waves.tsx` |
| Icon ô tiện ích | SVG vẽ lại theo ảnh mẫu: bảng kiểm + khiên, laptop + quả địa cầu, sách luật + cán cân, nốt nhạc, trắc nghiệm | `src/components/icons/module-icons.tsx` |
| Tranh minh họa (D35) | SVG: 6 tranh ngang tỉ lệ 3:1 (`scenes.tsx`), 8 huy hiệu tròn (`vignettes.tsx`), bảng màu sáng/tối (`palette.ts`) | `src/components/art/` |
| Icon app | Logo trên nền `blue700`; Android có adaptive icon (foreground + background); favicon cho web | `assets/images/icon.png`, `android-icon-foreground.png`, `android-icon-background.png`, `favicon.png` |
| Màn chờ (splash) | Logo ở giữa, nền `#1E6FD9` | `assets/images/splash-icon.png` |

> Logo và ảnh tàu đã ở độ phân giải cao nhất mà ảnh mẫu cho phép (D33). Khi có ảnh gốc nét hơn, **chép đè đúng tên file** là xong, không cần sửa code.

## 4. Bản đồ điều hướng

```
Tabs
├── Trang chủ ─┬─ module/[key] (type=document) → document/[key] (mục lục) → node/[doc]/[id] (đọc)
│              ├─ module/[key] (type=library)  → document/[key] → node/[doc]/[id]
│              ├─ module/[key] (type=songs)    → song/[key]
│              └─ module/[key] (type=quiz)     → màn "sắp có" (trắc nghiệm: dự kiến, §5.7)
├── Tìm kiếm  → node/[doc]/[id] | song/[key]
├── Đã lưu    → node/[doc]/[id] | song/[key]
└── Cài đặt
```

Mục loại `document` có đúng 1 văn bản thì mở thẳng màn mục lục của văn bản đó.

## 5. Màn hình

### 5.1 Trang chủ (điện thoại 360–430 dp)

```
┌──────────────────────────────────────┐  nền: gradient trời + mây (ảnh hero mờ)
│ (LOGO)  CHI ĐỘI KIỂM NGƯ SỐ 4   [CỜ] │  logo 64dp; chữ displayL navy; cờ 56×38
│                          ~ ~ hải âu  │
│ ╭──────────────────────────────────╮ │  khung pill trắng→#E3F0FF, viền trắng 2
│ │      CÁC QUY TẮC ỨNG XỬ          │ │  displayXL red600, tự co về 1 dòng
│ │  TRONG CHI ĐỘI KIỂM NGƯ SỐ 4     │ │  displayL navy900
│ ╰──────────────────────────────────╯ │
│ ┌──────────────────────────────────┐ │
│ │      [ảnh tàu KN-466 trên biển]  │ │  rộng 100%, tỉ lệ 16:9
│ └──────────────────────────────────┘ │
│ ≈≈≈≈≈≈≈≈≈≈≈≈ sóng SVG ≈≈≈≈≈≈≈≈≈≈≈≈≈≈ │
│ ──────( ★  TIỆN ÍCH  ★ )──────────── │  dải navy900, sao gold400, chữ trắng
│ ┌──────────────┐ ┌──────────────┐    │
│ │   [icon]     │ │   [icon]     │    │  lưới 2 cột, khoảng cách 12
│ │ QUY TẮC ỨNG  │ │ QUY TẮC ỨNG  │    │
│ │  XỬ CHUNG    │ │ XỬ TRONG MÔI │    │
│ │              │ │ TRƯỜNG SỐ    │    │
│ └──────────────┘ └──────────────┘    │
│ ┌──────────────┐ ┌──────────────┐    │
│ │ TỦ SÁCH      │ │ 15 BÀI HÁT   │    │
│ │ PHÁP LUẬT    │ │ QUY ĐỊNH     │    │
│ └──────────────┘ └──────────────┘    │
│ ┌──────────────────────────────────┐ │  ô lẻ cuối cùng trải hết chiều ngang
│ │ [icon]  ÔN TẬP TRẮC NGHIỆM       │ │  (bố cục ngang: icon trái, chữ phải)
│ └──────────────────────────────────┘ │
│ ≈≈≈≈≈≈≈ sóng chân trang ≈≈≈≈≈≈≈≈≈≈≈≈ │
├──────────────────────────────────────┤
│  Trang chủ │ Tìm kiếm │ Đã lưu │ Cài đặt│  thanh tab
└──────────────────────────────────────┘
```

- Toàn màn hình nằm trong `ScrollView`. Thanh trạng thái để chữ sáng, nền trong suốt chồng lên nền trời.
- **Thẻ tiện ích:** gradient `surface → blue100`, viền 1.5 `tileBorder`, bo 16, icon 56 dp, nhãn `tileLabel` màu navy900 căn giữa, tối đa 3 dòng. Đáy thẻ có sóng nhỏ trang trí. Khi bấm, thẻ thu nhỏ 0.97 trong 100 ms.
- **Số cột theo chiều rộng:** `< 600 dp → 2 cột` (ô lẻ cuối cùng trải ngang); `600–899 dp → 4 cột`; `≥ 900 dp → 5 cột`. Trên máy tính bảng, các ô trở lại dạng dọc giống ảnh mẫu.
- Chữ của khung tiêu đề và tên đơn vị lấy từ bảng `meta` (`home.*`), xem tài liệu 04.
- Số ô thực tế phụ thuộc nội dung: ô không có nội dung bị ẩn (BR-03). Bản 1.0 có 4 ô (2×2 trên điện thoại); ô "Ôn tập trắc nghiệm" ở sơ đồ trên chỉ hiện khi được bật lại.

### 5.2 Header các màn trong
Thanh điều hướng nền gradient `blue700 → navy900`, tiêu đề trắng, nút quay lại trắng. Các nút hành động bên phải (đánh dấu, chia sẻ, `Aa`) có vùng chạm 44 pt.

### 5.3 Mục lục văn bản (`document/[key]`)
- Thẻ thông tin trên cùng: nhãn loại văn bản (pill `blue100`/`navy900`), tiêu đề, phụ đề, dòng `Số hiệu · Cơ quan ban hành · Ngày`.
- Danh sách phân nhóm: mỗi nút cấp 1 không có nội dung là tiêu đề nhóm dính trên đầu khi cuộn (ví dụ `CHƯƠNG II — NỘI DUNG QUY TẮC ỨNG XỬ`). Các nút đọc được là hàng `label` + `title` kèm mũi tên; nút cấp sâu hơn được thụt lề 16 dp mỗi cấp.
- Hàng đã đánh dấu có chấm vàng nhỏ.

### 5.4 Màn đọc (`node/[doc]/[id]`)
- Trên cùng là breadcrumb mờ (ví dụ `Chương II`), tiếp đến `label` ("Điều 8") và `h1` (tiêu đề).
- Nội dung được render bằng bộ hiển thị Markdown rút gọn (tài liệu 05 §3.3). Khoản đánh số hiển thị thụt treo, giữ nguyên số gốc. Gạch đầu dòng dùng dấu "•" màu blue500.
- Chân trang: hai nút "‹ Điều 7" và "Điều 9 ›" (ẩn nếu không có mục trước/sau).
- Nút `Aa` mở bảng chọn 5 mức cỡ chữ ngay tại chỗ.
- Mở từ kết quả tìm kiếm thì tô sáng từ khóa trong 3 giây đầu.

### 5.5 Tủ sách (`module` loại `library`)
Danh sách thẻ văn bản (bo 16, nền `surface`): biểu tượng theo loại văn bản, tiêu đề 2 dòng, dòng số hiệu và ngày. Văn bản giữ chỗ hiển thị mờ 60%, có nhãn vàng "Chờ bổ sung toàn văn" và không bấm được.

### 5.6 Bài hát
- **Danh sách:** hàng gồm vòng tròn số thứ tự (navy900, chữ trắng), tên bài (`label`), tác giả và thời lượng (`caption`), biểu tượng loa nếu đang phát, nhãn "Chờ bổ sung" nếu là giữ chỗ.
- **Màn bài hát:** tên bài, tác giả, lời bài hát tĩnh cuộn được (căn giữa, cỡ chữ theo cài đặt, điệp khúc in nghiêng có viền trái; không chạy theo nhạc — D42). Khung phát nhạc dính đáy gồm thanh tua, thời gian `0:42 / 3:15` và hàng nút `⏮ ⏯ ⏭`, nút phát 64 dp nền blue700.
- **Thanh phát thu gọn:** cao 56 dp, nằm trên thanh tab, hiển thị tên bài, nút phát/tạm dừng và nút đóng. Bấm vào thanh sẽ mở màn bài hát.

### 5.7 Trắc nghiệm (đặc tả dự kiến, chưa cài đặt trong 1.0)
- **Chọn bộ đề:** thẻ hiển thị tên bộ đề, "10 câu / lượt" và "Cao nhất: 9/10".
- **Làm bài:** thanh tiến độ và chữ `Câu 3/10`; câu hỏi (`h1` nhỏ, 18); 4 nút đáp án full-width có nhãn A/B/C/D. Sau khi chọn: đáp án đúng có viền và nền xanh lá nhạt kèm ✓, đáp án sai có nền đỏ nhạt kèm ✗. Bên dưới hiện thẻ giải thích, liên kết "Xem Điều 8 ›" và nút "Câu tiếp".
- **Kết quả:** vòng tròn điểm lớn (%), dòng `8/10 câu đúng`, lời nhận xét, ba nút `Làm lại`, `Xem lại câu sai`, `Về trang chủ`.

### 5.8 Tìm kiếm
Ô nhập tự focus, có nút xóa. Kết quả theo nhóm (tên văn bản hoặc "Bài hát"), mỗi kết quả gồm `label + title` và đoạn trích 2 dòng có từ khóa tô `gold400` 40%. Trạng thái rỗng có minh họa và gợi ý.

### 5.9 Đã lưu
Danh sách các mục đã lưu, mỗi mục kèm tên văn bản. Nút xóa (thùng rác) ở cuối hàng; hành động có "Hoàn tác" trên thông báo trong 4 giây. Trạng thái rỗng: "Chưa có mục nào được lưu. Bấm biểu tượng dấu trang khi đọc để lưu."

### 5.10 Cài đặt
- **Hiển thị:** Cỡ chữ (thanh chọn 5 mức và đoạn xem trước), Giao diện (Theo hệ thống / Sáng / Tối).
- **Thông tin:** Phiên bản ứng dụng (`1.0`), Phiên bản nội dung (`Bản 1.0 (phát hành …)`), Đơn vị biên soạn.

## 6. Chuyển động

- Chuyển màn dùng hiệu ứng mặc định của native stack (iOS trượt ngang, Android fade/slide).
- Hiệu ứng trang trí (cờ phấp phới, sóng) chỉ chạy khi hệ thống không bật "giảm chuyển động" (`AccessibilityInfo.isReduceMotionEnabled`).

## 7. Trợ năng

- Mọi nút chỉ có icon phải có `accessibilityLabel` tiếng Việt (ví dụ "Lưu điều này", "Chia sẻ", "Phát bài hát").
- Thẻ tiện ích có `accessibilityRole="button"` và nhãn là tên mục.
- Thứ tự đọc của trình đọc màn hình trên trang chủ: tên đơn vị → tiêu đề → các ô tiện ích. Ảnh trang trí đặt `accessible={false}`.
- Đúng/sai trong trắc nghiệm không chỉ dựa vào màu mà có thêm biểu tượng ✓/✗ và chữ "Đúng"/"Sai" cho trình đọc màn hình.
