import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';

import { useTabHeaderOptions } from '@/components/ui/headerOptions';
import { vi } from '@/strings/vi';
import { fonts } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

type IconName = ComponentProps<typeof Ionicons>['name'];

const TABS: { name: string; title: string; icon: IconName; iconActive: IconName }[] = [
  { name: 'index', title: vi.tabs.home, icon: 'home-outline', iconActive: 'home' },
  { name: 'search', title: vi.tabs.search, icon: 'search-outline', iconActive: 'search' },
  { name: 'bookmarks', title: vi.tabs.bookmarks, icon: 'bookmark-outline', iconActive: 'bookmark' },
  { name: 'settings', title: vi.tabs.settings, icon: 'settings-outline', iconActive: 'settings' },
];

/** Bốn tab dưới (D15). */
export default function TabsLayout() {
  const { colors } = useTheme();
  const header = useTabHeaderOptions();
  return (
    <Tabs
      screenOptions={{
        ...header,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.divider },
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 12 },
        tabBarAllowFontScaling: false,
      }}
    >
      {TABS.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            headerShown: t.name !== 'index',
            tabBarAccessibilityLabel: t.title,
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons name={focused ? t.iconActive : t.icon} size={size} color={String(color)} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
