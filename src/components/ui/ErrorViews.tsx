import { router, type ErrorBoundaryProps } from 'expo-router';
import { Text } from 'react-native';

import { vi } from '@/strings/vi';
import { useTheme } from '@/theme/useTheme';

import { Button, MessageView } from './primitives';
import { Screen } from './Screen';

/** Màn lỗi khởi động khi không mở được cơ sở dữ liệu (CR-13). */
export function BootErrorView({
  code,
  message,
  retry,
}: {
  code: string;
  message: string;
  retry: () => void;
}) {
  const { colors, type } = useTheme();
  return (
    <Screen showPlayer={false}>
      <MessageView
        icon="cloud-offline-outline"
        title={vi.errors.bootTitle}
        hint={vi.errors.bootHint}
      >
        <Button title={vi.common.retry} icon="refresh" onPress={retry} />
        <Text
          style={[type.caption, { color: colors.textSecondary, textAlign: 'center' }]}
          selectable
        >
          [{code}] {message}
        </Text>
      </MessageView>
    </Screen>
  );
}

/** ErrorBoundary cho từng route (expo-router gọi khi màn hình ném lỗi lúc render). */
export function RouteErrorView({ error, retry }: ErrorBoundaryProps) {
  const { colors, type } = useTheme();
  return (
    <Screen showPlayer={false}>
      <MessageView icon="warning-outline" title={vi.errors.renderTitle} hint={vi.errors.renderHint}>
        <Button title={vi.common.retry} icon="refresh" onPress={() => void retry()} />
        <Button title={vi.common.goHome} variant="outline" onPress={() => router.replace('/')} />
        {__DEV__ ? (
          <Text style={[type.caption, { color: colors.textSecondary }]} selectable>
            {error.message}
          </Text>
        ) : null}
      </MessageView>
    </Screen>
  );
}

/** Nội dung không còn tồn tại (đường dẫn hỏng, đánh dấu cũ sau khi cập nhật nội dung). */
export function NotFoundView() {
  return (
    <MessageView
      icon="document-outline"
      title={vi.errors.notFoundTitle}
      hint={vi.errors.notFoundHint}
    >
      <Button title={vi.common.goHome} variant="outline" onPress={() => router.replace('/')} />
    </MessageView>
  );
}
