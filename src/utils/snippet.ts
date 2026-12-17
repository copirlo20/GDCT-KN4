/**
 * Tô sáng từ khóa và tạo đoạn trích có dấu từ văn bản gốc (docs/03 §6.3, BR-06).
 * Dựa vào tính chất normalizeVi giữ nguyên độ dài: vị trí khớp trên chuỗi không dấu
 * cũng là vị trí trên chuỗi gốc có dấu. Không phụ thuộc React Native — test bằng node:test.
 */
import { normalizeQuery, normalizeVi } from './normalizeVi.ts';

export type Segment = { text: string; hit: boolean };

const WORD_CHAR = /[a-z0-9]/;

/** Tách từ khóa người dùng thành các từ đã chuẩn hóa. */
export function queryTerms(query: string): string[] {
  const terms = normalizeQuery(query)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 0);
  return [...new Set(terms)];
}

/** Biểu thức MATCH của FTS5: mọi từ đều phải có, khớp tiền tố. */
export function ftsMatchExpression(terms: string[]): string {
  return terms.map((t) => `"${t.replace(/"/g, '""')}"*`).join(' ');
}

/** Các đoạn [start, end) khớp tiền tố từ (giống FTS5 prefix query), đã gộp chồng lấn. */
export function findMatches(text: string, terms: string[]): [number, number][] {
  if (!terms.length || !text) return [];
  const plain = normalizeVi(text);
  const ranges: [number, number][] = [];
  for (const term of terms) {
    let from = 0;
    while (from <= plain.length - term.length) {
      const i = plain.indexOf(term, from);
      if (i < 0) break;
      const before = i === 0 ? '' : plain.charAt(i - 1);
      if (!before || !WORD_CHAR.test(before)) ranges.push([i, i + term.length]);
      from = i + 1;
    }
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else merged.push([r[0], r[1]]);
  }
  return merged;
}

/** Chia chuỗi gốc thành các đoạn thường / đoạn khớp. */
export function highlightSegments(text: string, terms: string[]): Segment[] {
  const ranges = findMatches(text, terms);
  if (!ranges.length) return [{ text, hit: false }];
  const out: Segment[] = [];
  let pos = 0;
  for (const [s, e] of ranges) {
    if (s > pos) out.push({ text: text.slice(pos, s), hit: false });
    out.push({ text: text.slice(s, e), hit: true });
    pos = e;
  }
  if (pos < text.length) out.push({ text: text.slice(pos), hit: false });
  return out;
}

/** Đoạn trích quanh lần khớp đầu tiên (gộp khoảng trắng, thêm "…" khi bị cắt). */
export function makeSnippet(text: string, terms: string[], before = 40, length = 160): Segment[] {
  const flat = text.replace(/\s+/g, ' ').trim();
  const first = findMatches(flat, terms)[0];
  let start = first ? Math.max(0, first[0] - before) : 0;
  if (start > 0) {
    const space = flat.indexOf(' ', start);
    if (space >= 0 && first && space < first[0]) start = space + 1;
  }
  const end = Math.min(flat.length, start + length);
  const piece = flat.slice(start, end);
  const segs = highlightSegments(piece, terms);
  if (start > 0) segs.unshift({ text: '…', hit: false });
  if (end < flat.length) segs.push({ text: '…', hit: false });
  return segs;
}
