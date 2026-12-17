/**
 * Tiêu đề hiển thị của một nút văn bản (điều, chương, khoản…).
 * Không import gì, chỉ dùng cú pháp TypeScript xóa được kiểu, để test được bằng Node.
 */

type Labelled = { label: string | null; title: string | null };

/**
 * Tiêu đề đầy đủ của nút: "Điều 8. Quy tắc bảo vệ bí mật quân sự", "a) Cấp dưới…",
 * "Chương II — NỘI DUNG QUY TẮC ỨNG XỬ" (nhãn không có dấu câu cuối thì nối bằng gạch dài).
 */
export function nodeHeading(n: Labelled): string {
  if (!n.label) return n.title ?? '';
  if (!n.title) return n.label;
  return /[.)]$/.test(n.label) ? `${n.label} ${n.title}` : `${n.label} — ${n.title}`;
}

/** Nhãn gọn cho header và nút Trước/Sau: "Điều 8." → "Điều 8"; nhãn không có dấu chấm cuối giữ nguyên. */
export function shortLabel(label: string): string {
  return label.replace(/\.$/, '');
}

/** Nhãn gọn của một điều ("Điều 8"); nút không phải điều hoặc không có nhãn → `null`. */
export function articleLabel(n: { kind: string; label: string | null }): string | null {
  return n.kind === 'article' && n.label ? shortLabel(n.label) : null;
}

/** Tên bài kèm số thứ tự: "1. Tiến quân ca". */
export function songHeading(s: { number: number; title: string }): string {
  return `${s.number}. ${s.title}`;
}
