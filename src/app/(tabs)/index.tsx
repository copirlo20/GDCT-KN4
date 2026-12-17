import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Waves } from '@/components/art/Waves';
import { HomeHeader } from '@/components/home/HomeHeader';
import { ModuleGrid } from '@/components/home/ModuleGrid';
import { Ribbon } from '@/components/home/Ribbon';
import { TitlePill } from '@/components/home/TitlePill';
import { Loading } from '@/components/ui/primitives';
import { Screen } from '@/components/ui/Screen';
import { getActiveModules, getMeta } from '@/db/content/modules';
import { useDatabases } from '@/db/DatabaseProvider';
import { useAsync } from '@/hooks/useAsync';
import { vi } from '@/strings/vi';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { moduleHref } from '@/utils/routes';

const HERO = require('../../../assets/images/hero-ship.webp');
const PAD = spacing.lg;

/** Trang chủ (F01, docs/02 §5.1). Chữ tiêu đề và danh sách ô lấy từ content.db. */
export default function HomeScreen() {
  const { dbs } = useDatabases();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { data } = useAsync(
    () => Promise.all([getMeta(dbs.content), getActiveModules(dbs.content)]),
    [dbs.content],
  );

  return (
    <Screen inTabs>
      <LinearGradient
        colors={[colors.skyGradient[0], colors.skyGradient[1], colors.background]}
        locations={[0, 0.4, 0.7]}
        style={StyleSheet.absoluteFill}
      />
      {!data ? (
        <Loading />
      ) : (
        <ScrollView contentContainerStyle={{ paddingTop: insets.top + spacing.sm }}>
          <View style={styles.pad}>
            <HomeHeader unitName={data[0]['home.unit_name'] ?? ''} />
          </View>
          <View style={styles.divider}>
            <Waves variant="divider" height={22} dark={colors.waveDark} light={colors.waveLight} />
          </View>
          <View style={styles.pad}>
            <TitlePill
              line1={data[0]['home.title_line1'] ?? ''}
              line2={data[0]['home.title_line2'] ?? ''}
            />
          </View>
          <View style={[styles.pad, styles.heroWrap]}>
            <Image
              source={HERO}
              style={styles.hero}
              contentFit="cover"
              accessibilityLabel={vi.home.hero}
              accessible
            />
          </View>
          <Waves variant="divider" height={28} dark={colors.waveDark} light={colors.waveLight} />
          <View style={[styles.pad, styles.section]}>
            <Ribbon title={data[0]['home.section_title'] ?? ''} />
            <ModuleGrid
              modules={data[1]}
              horizontalPadding={PAD}
              onPress={(m) => router.push(moduleHref(m.key))}
            />
          </View>
          <Waves variant="footer" height={72} dark={colors.waveDark} light={colors.waveLight} />
        </ScrollView>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  pad: { paddingHorizontal: PAD },
  divider: { marginTop: -spacing.xs, marginBottom: spacing.sm, paddingLeft: 88 },
  heroWrap: { marginTop: spacing.lg },
  hero: { width: '100%', aspectRatio: 840 / 300, borderRadius: radius.md },
  section: { gap: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.xl },
});
