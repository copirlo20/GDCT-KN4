/**
 * Chuẩn hóa tiếng Việt để tìm kiếm không dấu (BR-06).
 *
 * Để kết quả giống nhau ở mọi nơi (Hermes, Node khi chạy test):
 * - không import gì, chỉ dùng cú pháp TypeScript có thể xóa kiểu (erasable);
 * - không phụ thuộc String.prototype.normalize (ICU).
 */

const GROUPS: Record<string, string> = {
  a: 'aàáảãạăằắẳẵặâầấẩẫậ',
  e: 'eèéẻẽẹêềếểễệ',
  i: 'iìíỉĩị',
  o: 'oòóỏõọôồốổỗộơờớởỡợ',
  u: 'uùúủũụưừứửữự',
  y: 'yỳýỷỹỵ',
  d: 'dđ',
};

const MAP = new Map<string, string>();
for (const [base, variants] of Object.entries(GROUPS)) {
  for (const ch of variants) {
    MAP.set(ch, base);
    MAP.set(ch.toUpperCase(), base);
  }
}

/** Dấu kết hợp (combining diacritical marks) U+0300–U+036F. */
const COMBINING = /[̀-ͯ]/g;

/**
 * Bỏ dấu + chữ thường, GIỮ NGUYÊN ĐỘ DÀI chuỗi (tính theo UTF-16 code unit).
 * Nhờ vậy vị trí khớp trên chuỗi đã chuẩn hóa dùng được trực tiếp để cắt/tô sáng chuỗi gốc.
 * Đầu vào phải ở dạng NFC (nội dung trong content.db đã ở dạng NFC).
 */
export function normalizeVi(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text.charAt(i);
    const mapped = MAP.get(ch);
    if (mapped !== undefined) {
      out += mapped;
      continue;
    }
    const lower = ch.toLowerCase();
    out += lower.length === 1 ? lower : ch;
  }
  return out;
}

/**
 * Chuẩn hóa từ khóa người dùng gõ. Không cần giữ độ dài; chấp nhận cả dạng tổ hợp (NFD)
 * do một số bàn phím sinh ra, bằng cách loại bỏ dấu kết hợp còn sót.
 */
export function normalizeQuery(query: string): string {
  return normalizeVi(query).replace(COMBINING, '').replace(/\s+/g, ' ').trim();
}

/** Kiểm tra điều kiện giữ độ dài (dùng khi kiểm tra nội dung mới). */
export function isLengthPreserving(text: string): boolean {
  return normalizeVi(text).length === text.length;
}
