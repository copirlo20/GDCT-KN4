import { useFonts } from 'expo-font';
import type { SQLiteDatabase } from 'expo-sqlite';
import { DarkTheme, DefaultTheme, SplashScreen, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BootErrorView, RouteErrorView } from '@/components/ui/ErrorViews';
import { STACK_HEADER } from '@/components/ui/headerOptions';
import { ToastHost } from '@/components/ui/ToastHost';
import { DatabaseProvider, useDatabases } from '@/db/DatabaseProvider';
import { useAsync } from '@/hooks/useAsync';
import { useBookmarks } from '@/stores/bookmarkStore';
import { useSettings } from '@/stores/settingsStore';
import { vi } from '@/strings/vi';
import { FONT_SOURCES } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

/** Mở thẳng một màn trong (deep link, tải lại) vẫn có trang chủ bên dưới để quay về. */
export const unstable_settings = { anchor: '(tabs)' };

/** Màn ném lỗi lúc render → hiển thị màn lỗi thay vì trắng màn hình (CR-13). */
export const ErrorBoundary = RouteErrorView;

function HideSplash() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => undefined);
  }, []);
  return null;
}

/** Nạp cài đặt và đánh dấu từ user.db trước khi hiện giao diện (tránh nháy cỡ chữ/giao diện). */
function hydrateStores(user: SQLiteDatabase) {
  return Promise.all([useSettings.getState().hydrate(user), useBookmarks.getState().hydrate(user)]);
}

function AppShell() {
  const { dbs } = useDatabases();
  const hydration = useAsync(() => hydrateStores(dbs.user), [dbs.user]);
  const theme = useTheme();

  const navTheme = useMemo(() => {
    const base = theme.dark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: theme.colors.primary,
        background: theme.colors.background,
        card: theme.colors.surface,
        text: theme.colors.text,
        border: theme.colors.divider,
      },
    };
  }, [theme]);

  // Lỗi nạp cài đặt không chặn app: dùng giá trị mặc định.
  if (hydration.loading) return null;
  return (
    <ThemeProvider value={navTheme}>
      <HideSplash />
      <StatusBar style="light" />
      <Stack screenOptions={STACK_HEADER}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: vi.tabs.home }} />
      </Stack>
      <ToastHost />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(FONT_SOURCES);
  // Giữ splash cho tới khi có font (lỗi font thì dùng font hệ thống, không chặn app).
  if (!fontsLoaded && !fontError) return null;
  return (
    <SafeAreaProvider>
      <DatabaseProvider
        renderLoading={() => null}
        renderError={(e) => (
          <>
            <HideSplash />
            <StatusBar style="auto" />
            <BootErrorView {...e} />
          </>
        )}
      >
        <AppShell />
      </DatabaseProvider>
    </SafeAreaProvider>
  );
}
