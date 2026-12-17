import type { ModuleType } from '../content-schema';

/** Loại nội dung mở, đánh dấu và tìm thấy được: một mục văn bản hoặc một bài hát. */
export type ContentTarget = 'node' | 'song';

export type ModuleRow = {
  key: string;
  type: ModuleType;
  title: string;
  tile_label: string;
  icon: string;
  accent_color: string | null;
  sort_order: number;
  description: string | null;
};

export type DocumentRow = {
  key: string;
  title: string;
  subtitle: string | null;
  doc_type: string | null;
  doc_number: string | null;
  issuer: string | null;
  issued_date: string | null;
  description: string | null;
  is_placeholder: number;
};

export type NodeRow = {
  key: string;
  document_key: string;
  parent_key: string | null;
  kind: string;
  label: string | null;
  title: string | null;
  body: string | null;
  depth: number;
  sort_order: number;
  is_readable: number;
};

/** Nút trong mục lục (không kèm nội dung). */
export type TocNode = Omit<NodeRow, 'body'> & { has_children: number };

export type SongRow = {
  key: string;
  module_key: string;
  number: number;
  title: string;
  composer: string | null;
  key_signature: string | null;
  lyrics: string | null;
  audio_key: string | null;
  audio_url: string | null;
  duration_sec: number | null;
  is_placeholder: number;
  sort_order: number;
};
