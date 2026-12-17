/**
 * Đường dẫn tới các màn hình (Expo Router, `src/app/`). Mọi chỗ điều hướng dùng các hàm này
 * để đổi cấu trúc route chỉ phải sửa một nơi.
 * Chỉ import kiểu và dùng cú pháp TypeScript xóa được kiểu, để test được bằng Node.
 */
import type { ContentTarget } from '../db/content/types.ts';

/** `?q=…` để màn đích tô sáng từ khóa tìm kiếm (FR-06.4). */
function withQuery(path: string, query?: string): string {
  return query ? `${path}?q=${encodeURIComponent(query)}` : path;
}

export function moduleHref(key: string): string {
  return `/module/${key}`;
}

export function documentHref(key: string): string {
  return `/document/${key}`;
}

/** Khóa nút có dạng `<văn bản>/<mục>`, khớp route `node/[doc]/[id]`. */
export function nodeHref(key: string, query?: string): string {
  return withQuery(`/node/${key}`, query);
}

export function songHref(key: string, query?: string): string {
  return withQuery(`/song/${key}`, query);
}

export function targetHref(type: ContentTarget, key: string, query?: string): string {
  return type === 'node' ? nodeHref(key, query) : songHref(key, query);
}
