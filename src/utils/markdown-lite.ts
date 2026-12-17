/**
 * Markdown rút gọn cho nội dung văn bản và lời bài hát (docs/05 §3.3).
 * Dùng cho app (RichText, tạo văn bản thuần cho đoạn trích tìm kiếm).
 * Không import gì; chỉ cú pháp TypeScript xóa được kiểu.
 *
 * Quy tắc dòng:
 *   - dòng trống          → ngăn cách khối
 *   - "- nội dung"        → gạch đầu dòng
 *   - "1. nội dung"       → khoản đánh số (giữ nguyên số gốc)
 *   - "a) nội dung"       → điểm a), b)...
 *   - "> nội dung"        → trích dẫn; các dòng liền nhau gộp thành một khối, giữ xuống dòng
 *   - còn lại             → đoạn văn; các dòng liền nhau gộp thành một đoạn, GIỮ xuống dòng
 * Inline: **đậm**, *nghiêng*.
 */

export type InlineSpan = { text: string; bold?: boolean; italic?: boolean };

export type Block =
  | { type: 'paragraph'; spans: InlineSpan[] }
  | { type: 'quote'; spans: InlineSpan[] }
  | { type: 'bullet'; spans: InlineSpan[] }
  | { type: 'numbered'; marker: string; spans: InlineSpan[] }
  | { type: 'point'; marker: string; spans: InlineSpan[] };

const RE_BULLET = /^[-•]\s+(.*)$/;
const RE_NUMBERED = /^(\d{1,3}\.)\s+(.*)$/;
const RE_POINT = /^([a-zđ]\))\s+(.*)$/;
const RE_QUOTE = /^>\s?(.*)$/;
const RE_INLINE = /\*\*(.+?)\*\*|\*(.+?)\*/g;

export function parseInline(text: string): InlineSpan[] {
  const spans: InlineSpan[] = [];
  let last = 0;
  RE_INLINE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = RE_INLINE.exec(text)) !== null) {
    if (m.index > last) spans.push({ text: text.slice(last, m.index) });
    if (m[1] !== undefined) spans.push({ text: m[1], bold: true });
    else if (m[2] !== undefined) spans.push({ text: m[2], italic: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) spans.push({ text: text.slice(last) });
  return spans;
}

export function parseBlocks(source: string): Block[] {
  const blocks: Block[] = [];
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  let buffer: string[] = [];
  let bufferType: 'paragraph' | 'quote' | null = null;

  const flush = () => {
    if (bufferType && buffer.length) {
      blocks.push({ type: bufferType, spans: parseInline(buffer.join('\n')) });
    }
    buffer = [];
    bufferType = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line === '') {
      flush();
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = line.match(RE_QUOTE))) {
      if (bufferType !== 'quote') flush();
      bufferType = 'quote';
      buffer.push(m[1] ?? '');
      continue;
    }
    if ((m = line.match(RE_BULLET))) {
      flush();
      blocks.push({ type: 'bullet', spans: parseInline(m[1] ?? '') });
      continue;
    }
    if ((m = line.match(RE_NUMBERED))) {
      flush();
      blocks.push({ type: 'numbered', marker: m[1] ?? '', spans: parseInline(m[2] ?? '') });
      continue;
    }
    if ((m = line.match(RE_POINT))) {
      flush();
      blocks.push({ type: 'point', marker: m[1] ?? '', spans: parseInline(m[2] ?? '') });
      continue;
    }
    if (bufferType !== 'paragraph') flush();
    bufferType = 'paragraph';
    buffer.push(line);
  }
  flush();
  return blocks;
}

function spansText(spans: InlineSpan[]): string {
  return spans.map((s) => s.text).join('');
}

/** Văn bản thuần (dùng cho tìm kiếm, chia sẻ). Gạch đầu dòng hiển thị là "- ". */
export function toPlainText(source: string): string {
  return parseBlocks(source)
    .map((b) => {
      switch (b.type) {
        case 'bullet':
          return `- ${spansText(b.spans)}`;
        case 'numbered':
        case 'point':
          return `${b.marker} ${spansText(b.spans)}`;
        default:
          return spansText(b.spans);
      }
    })
    .join('\n');
}

/** Cú pháp không được hỗ trợ (dùng để kiểm tra nội dung mới). Trả về danh sách mô tả lỗi kèm số dòng (1-based). */
export function findUnsupportedSyntax(source: string): string[] {
  const problems: string[] = [];
  const checks: [RegExp, string][] = [
    [/^\s*#{1,6}\s/, 'tiêu đề Markdown trong nội dung'],
    [/^\s*\|.*\|\s*$/, 'bảng'],
    [/!\[[^\]]*\]\([^)]*\)/, 'hình ảnh'],
    [/(^|[^!])\[[^\]]+\]\([^)]*\)/, 'liên kết'],
    [/<\/?[a-zA-Z][^>]*>/, 'thẻ HTML'],
    [/^\s*```/, 'khối mã'],
  ];
  source.split(/\r?\n/).forEach((line, i) => {
    for (const [re, label] of checks) {
      if (re.test(line)) problems.push(`dòng ${i + 1}: ${label}`);
    }
  });
  return problems;
}
