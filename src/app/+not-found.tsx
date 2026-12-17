import { Stack } from 'expo-router';

import { NotFoundView } from '@/components/ui/ErrorViews';
import { Screen } from '@/components/ui/Screen';

export default function NotFoundScreen() {
  return (
    <Screen>
      <Stack.Screen options={{ title: '' }} />
      <NotFoundView />
    </Screen>
  );
}
