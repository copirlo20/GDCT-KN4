import Constants from 'expo-constants';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { SceneBanner } from '@/components/art/scenes';
import { FontScalePicker } from '@/components/reader/FontScalePicker';
import { Card, Segmented } from '@/components/ui/primitives';
import { Screen } from '@/components/ui/Screen';
import { getMeta } from '@/db/content/modules';
import { useDatabases } from '@/db/DatabaseProvider';
import { useAsync } from '@/hooks/useAsync';
import { useSettings, type ThemeMode } from '@/stores/settingsStore';
import { vi } from '@/strings/vi';
import { MAX_SCALE_DISPLAY, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { formatDate } from '@/utils/format';

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: 'system', label: vi.settings.themeLabels.system },
  { value: 'light', label: vi.settings.themeLabels.light },
  { value: 'dark', label: vi.settings.themeLabels.dark },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  const { type } = useTheme();
  return (
    <View style={styles.section}>
      <Text
        style={type.sectionHeader}
        accessibilityRole="header"
        maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
      >
        {title.toUpperCase()}
      </Text>
      <Card style={styles.card}>{children}</Card>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: ReactNode }) {
  const { type } = useTheme();
  return (
    <View style={styles.infoRow}>
      <Text style={type.caption} maxFontSizeMultiplier={MAX_SCALE_DISPLAY}>
        {label}
      </Text>
      {typeof value === 'string' ? <Text style={type.text}>{value}</Text> : value}
    </View>
  );
}

/** Tab Cài đặt (F08, F09, F12). */
export default function SettingsScreen() {
  const { dbs } = useDatabases();
  const { colors, type } = useTheme();
  const themeMode = useSettings((s) => s.themeMode);
  const setThemeMode = useSettings((s) => s.setThemeMode);
  const { data: meta } = useAsync(() => getMeta(dbs.content), [dbs.content]);
  const contentVersion = meta
    ? vi.settings.contentVersionValue(meta.content_version ?? '?', formatDate(meta.release_date))
    : '—';

  return (
    <Screen inTabs>
      <ScrollView contentContainerStyle={styles.content}>
        <Section title={vi.settings.display}>
          <Text style={type.rowTitle}>{vi.settings.fontSize}</Text>
          <FontScalePicker />
          <View style={[styles.sep, { backgroundColor: colors.divider }]} />
          <Text style={type.rowTitle}>{vi.settings.appearance}</Text>
          <Segmented options={THEME_OPTIONS} value={themeMode} onChange={setThemeMode} />
        </Section>

        <Section title={vi.settings.info}>
          <SceneBanner scene="patrol" maxHeight={140} style={styles.banner} />
          <InfoRow label={vi.settings.appVersion} value={Constants.expoConfig?.version ?? '—'} />
          <InfoRow label={vi.settings.contentVersion} value={contentVersion} />
          <InfoRow label={vi.settings.publisher} value={meta?.['about.publisher'] ?? '—'} />
        </Section>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.xl, paddingBottom: spacing.xxl },
  section: { gap: spacing.sm },
  card: { gap: spacing.md },
  banner: { borderRadius: radius.sm },
  sep: { height: StyleSheet.hairlineWidth, marginVertical: spacing.xs },
  infoRow: { gap: 2 },
});
