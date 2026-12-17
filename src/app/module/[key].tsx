import { Stack, useLocalSearchParams } from 'expo-router';

import { MODULE_VIEWS } from '@/components/modules/registry';
import { NotFoundView } from '@/components/ui/ErrorViews';
import { Loading } from '@/components/ui/primitives';
import { Screen } from '@/components/ui/Screen';
import { getModule } from '@/db/content/modules';
import { useDatabases } from '@/db/DatabaseProvider';
import { useAsync } from '@/hooks/useAsync';

/** Màn một mục tiện ích, hiển thị theo loại (D11). */
export default function ModuleScreen() {
  const { key } = useLocalSearchParams<{ key: string }>();
  const { dbs } = useDatabases();
  const { data: module, loading } = useAsync(() => getModule(dbs.content, key), [dbs.content, key]);

  if (loading) {
    return (
      <Screen>
        <Stack.Screen options={{ title: '' }} />
        <Loading />
      </Screen>
    );
  }
  const ModuleView = module ? MODULE_VIEWS[module.type] : undefined;
  return (
    <Screen>
      <Stack.Screen options={{ title: module?.title ?? '' }} />
      {module && ModuleView ? <ModuleView module={module} /> : <NotFoundView />}
    </Screen>
  );
}
