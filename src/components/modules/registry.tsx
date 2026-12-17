import { Redirect } from 'expo-router';
import type { ComponentType } from 'react';

import { sceneForModule } from '@/components/art/mapping';
import { SceneBanner } from '@/components/art/scenes';
import { SongList } from '@/components/audio/SongList';
import { DocumentList } from '@/components/library/DocumentList';
import { Loading, MessageView } from '@/components/ui/primitives';
import { getModuleDocuments } from '@/db/content/documents';
import { getSongs } from '@/db/content/songs';
import type { ModuleRow } from '@/db/content/types';
import type { ModuleType } from '@/db/content-schema';
import { useDatabases } from '@/db/DatabaseProvider';
import { useAsync } from '@/hooks/useAsync';
import { vi } from '@/strings/vi';
import { spacing } from '@/theme/tokens';
import { documentHref } from '@/utils/routes';

type ModuleViewProps = { module: ModuleRow };

/** Tranh đầu mục (D35). */
function ModuleBanner({ module, inset = false }: ModuleViewProps & { inset?: boolean }) {
  return (
    <SceneBanner
      scene={sceneForModule(module.icon)}
      style={inset ? { margin: spacing.lg, marginBottom: spacing.sm } : undefined}
    />
  );
}

function useModuleDocuments(moduleKey: string) {
  const { dbs } = useDatabases();
  return useAsync(() => getModuleDocuments(dbs.content, moduleKey), [dbs.content, moduleKey]);
}

/** Loại `document`: có đúng 1 văn bản thì mở thẳng mục lục (docs/02 §4). */
function DocumentModule({ module }: ModuleViewProps) {
  const { data } = useModuleDocuments(module.key);
  if (!data) return <Loading />;
  const first = data[0];
  if (data.length === 1 && first) return <Redirect href={documentHref(first.key)} />;
  return <DocumentList docs={data} header={<ModuleBanner module={module} />} />;
}

function LibraryModule({ module }: ModuleViewProps) {
  const { data } = useModuleDocuments(module.key);
  if (!data) return <Loading />;
  return <DocumentList docs={data} header={<ModuleBanner module={module} />} />;
}

function SongsModule({ module }: ModuleViewProps) {
  const { dbs } = useDatabases();
  const { data } = useAsync(() => getSongs(dbs.content, module.key), [dbs.content, module.key]);
  if (!data) return <Loading />;
  return <SongList songs={data} header={<ModuleBanner module={module} inset />} />;
}

/** Trắc nghiệm chưa có ở 1.0 (ô đang tắt trong content.db, docs/plan.md M6): báo đang biên soạn. */
function QuizModule(_: ModuleViewProps) {
  return <MessageView art="helm" title={vi.errors.comingSoon} hint={vi.quiz.comingSoon} />;
}

/**
 * Bảng đăng ký màn hình theo loại mục (D11). Thêm loại mới: thêm vào MODULE_TYPES và một dòng ở đây.
 * Loại không có trong bảng bị lọc ở getActiveModules (BR-10).
 */
export const MODULE_VIEWS: Record<ModuleType, ComponentType<ModuleViewProps>> = {
  document: DocumentModule,
  library: LibraryModule,
  songs: SongsModule,
  quiz: QuizModule,
};
