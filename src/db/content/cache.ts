/**
 * content.db không đổi trong một phiên chạy → cache kết quả truy vấn trong bộ nhớ (docs/03 §6.1).
 * bootstrap gọi clearContentCache() mỗi khi cài lại content.db.
 */
const cache = new Map<string, Promise<unknown>>();

export function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit) return hit as Promise<T>;
  const p = load().catch((e: unknown) => {
    cache.delete(key);
    throw e;
  });
  cache.set(key, p);
  return p;
}

export function clearContentCache(): void {
  cache.clear();
}
