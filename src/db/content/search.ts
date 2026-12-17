import type { SQLiteDatabase } from 'expo-sqlite';

import { nodeHeading, songHeading } from '@/utils/headings';
import { toPlainText } from '@/utils/markdown-lite';
import { ftsMatchExpression, makeSnippet, queryTerms, type Segment } from '@/utils/snippet';

import { getDocument, getNode } from './documents';
import { getSong } from './songs';
import type { ContentTarget } from './types';

export type SearchHit = {
  type: ContentTarget;
  key: string;
  heading: string;
  groupKey: string;
  groupTitle: string;
  snippet: Segment[];
};

export type SearchGroup = { key: string; title: string; hits: SearchHit[] };

const LIMIT = 50;

async function rankedTargets(db: SQLiteDatabase, terms: string[]) {
  type Row = { target_type: ContentTarget; target_key: string };
  try {
    return await db.getAllAsync<Row>(
      `SELECT target_type, target_key FROM search_index WHERE search_index MATCH ?
       ORDER BY bm25(search_index, 0, 0, 3.0, 1.0) LIMIT ${LIMIT}`,
      [ftsMatchExpression(terms)],
    );
  } catch {
    // Phương án dự phòng khi SQLite không có FTS5 (docs/03 §8): LIKE trên cột không dấu.
    const where = terms.map(() => '(title_plain LIKE ? OR body_plain LIKE ?)').join(' AND ');
    const args = terms.flatMap((t) => [`%${t}%`, `%${t}%`]);
    return db.getAllAsync<Row>(
      `SELECT target_type, target_key FROM search_index WHERE ${where} LIMIT ${LIMIT}`,
      args,
    );
  }
}

/** Tìm toàn văn (F06), kết quả nhóm theo văn bản / bài hát, giữ thứ tự liên quan. */
export async function searchContent(
  db: SQLiteDatabase,
  query: string,
  songsGroupTitle: string,
): Promise<{ terms: string[]; groups: SearchGroup[]; total: number }> {
  const terms = queryTerms(query);
  if (!terms.length) return { terms, groups: [], total: 0 };
  const targets = await rankedTargets(db, terms);

  const hits: SearchHit[] = [];
  for (const t of targets) {
    if (t.target_type === 'node') {
      const node = await getNode(db, t.target_key);
      if (!node) continue;
      const doc = await getDocument(db, node.document_key);
      hits.push({
        type: 'node',
        key: node.key,
        heading: nodeHeading(node),
        groupKey: node.document_key,
        groupTitle: doc?.title ?? node.document_key,
        snippet: makeSnippet(toPlainText(node.body ?? ''), terms),
      });
    } else {
      const song = await getSong(db, t.target_key);
      if (!song) continue;
      hits.push({
        type: 'song',
        key: song.key,
        heading: songHeading(song),
        groupKey: '__songs',
        groupTitle: songsGroupTitle,
        snippet: makeSnippet(toPlainText(song.lyrics ?? ''), terms),
      });
    }
  }

  const groups: SearchGroup[] = [];
  const byKey = new Map<string, SearchGroup>();
  for (const h of hits) {
    let g = byKey.get(h.groupKey);
    if (!g) {
      g = { key: h.groupKey, title: h.groupTitle, hits: [] };
      byKey.set(h.groupKey, g);
      groups.push(g);
    }
    g.hits.push(h);
  }
  return { terms, groups, total: hits.length };
}
