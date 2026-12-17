import type { SceneName } from './scenes';

/** Tranh đầu mục theo biểu tượng của mục (modules.json → icon). Mục mới chưa có thì dùng 'patrol'. */
const BY_MODULE_ICON: Record<string, SceneName> = {
  'rules-shield': 'island',
  'laptop-globe': 'radar',
  'law-books': 'library',
  'music-notes': 'music',
  'quiz-check': 'patrol',
};

/** Tranh đầu mục lục theo loại văn bản. */
const BY_DOC_TYPE: Record<string, SceneName> = {
  'Bài giảng': 'island',
  'Quyết định': 'radar',
  Luật: 'lighthouse',
  'Thông tư': 'patrol',
};

export function sceneForModule(icon: string | null | undefined): SceneName {
  return (icon && BY_MODULE_ICON[icon]) || 'patrol';
}

export function sceneForDocType(docType: string | null | undefined): SceneName {
  return (docType && BY_DOC_TYPE[docType]) || 'lighthouse';
}
