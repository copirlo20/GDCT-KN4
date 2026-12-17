/** Định dạng hiển thị dùng chung. Không phụ thuộc React Native. */

/** '2026-05-29' → '29/05/2026'; chuỗi khác giữ nguyên. */
export function formatDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
}

/** Thời lượng/vị trí phát: 75 → '1:15'; giá trị không hợp lệ → '0:00'. */
export function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

/** Dòng "Số hiệu · Cơ quan ban hành · Ngày" (docs/02 §5.3). */
export function documentMetaLine(d: {
  doc_number: string | null;
  issuer: string | null;
  issued_date: string | null;
}): string {
  return [d.doc_number, d.issuer, formatDate(d.issued_date)].filter(Boolean).join(' · ');
}
