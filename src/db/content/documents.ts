import type { SQLiteDatabase } from 'expo-sqlite';

import { cached } from './cache';
import type { DocumentRow, NodeRow, TocNode } from './types';

const DOC_COLS =
  'd.key, d.title, d.subtitle, d.doc_type, d.doc_number, d.issuer, d.issued_date, d.description, d.is_placeholder';

export function getModuleDocuments(db: SQLiteDatabase, moduleKey: string): Promise<DocumentRow[]> {
  return cached(`moddocs:${moduleKey}`, () =>
    db.getAllAsync<DocumentRow>(
      `SELECT ${DOC_COLS} FROM module_documents md JOIN documents d ON d.key = md.document_key
       WHERE md.module_key = ? ORDER BY md.sort_order`,
      [moduleKey],
    ),
  );
}

export function getDocument(db: SQLiteDatabase, key: string): Promise<DocumentRow | null> {
  return cached(`doc:${key}`, () =>
    db.getFirstAsync<DocumentRow>(`SELECT ${DOC_COLS} FROM documents d WHERE d.key = ?`, [key]),
  );
}

/** Mục lục: mọi nút của văn bản theo thứ tự đọc, kèm cờ có con. */
export function getToc(db: SQLiteDatabase, documentKey: string): Promise<TocNode[]> {
  return cached(`toc:${documentKey}`, () =>
    db.getAllAsync<TocNode>(
      `SELECT n.key, n.document_key, n.parent_key, n.kind, n.label, n.title, n.depth, n.sort_order, n.is_readable,
              EXISTS(SELECT 1 FROM nodes c WHERE c.parent_key = n.key) AS has_children
       FROM nodes n WHERE n.document_key = ? ORDER BY n.sort_order`,
      [documentKey],
    ),
  );
}

export function getNode(db: SQLiteDatabase, key: string): Promise<NodeRow | null> {
  return cached(`node:${key}`, () =>
    db.getFirstAsync<NodeRow>('SELECT * FROM nodes WHERE key = ?', [key]),
  );
}

/** Mục đọc được liền trước / liền sau trong cùng văn bản (FR-02.2). */
export async function getAdjacent(
  db: SQLiteDatabase,
  node: NodeRow,
): Promise<{ prev: TocNode | null; next: TocNode | null }> {
  const toc = await getToc(db, node.document_key);
  const readable = toc.filter((n) => n.is_readable === 1);
  const i = readable.findIndex((n) => n.key === node.key);
  return { prev: readable[i - 1] ?? null, next: readable[i + 1] ?? null };
}

/** Chuỗi tổ tiên (từ gốc xuống), dùng cho breadcrumb. */
export async function getAncestors(db: SQLiteDatabase, node: NodeRow): Promise<TocNode[]> {
  const toc = await getToc(db, node.document_key);
  const byKey = new Map(toc.map((n) => [n.key, n]));
  const chain: TocNode[] = [];
  let p = node.parent_key ? byKey.get(node.parent_key) : undefined;
  while (p) {
    chain.unshift(p);
    p = p.parent_key ? byKey.get(p.parent_key) : undefined;
  }
  return chain;
}

export async function getChildren(db: SQLiteDatabase, node: NodeRow): Promise<TocNode[]> {
  const toc = await getToc(db, node.document_key);
  return toc.filter((n) => n.parent_key === node.key);
}
