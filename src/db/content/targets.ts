import type { SQLiteDatabase } from 'expo-sqlite';

import { getNode } from './documents';
import { getSong } from './songs';
import type { ContentTarget } from './types';

/** Nội dung còn trong content.db không (đánh dấu có thể trỏ tới mục đã bị xóa ở bản cập nhật mới — BR-08). */
export async function targetExists(
  db: SQLiteDatabase,
  type: ContentTarget,
  key: string,
): Promise<boolean> {
  const found = type === 'node' ? await getNode(db, key) : await getSong(db, key);
  return found !== null;
}
