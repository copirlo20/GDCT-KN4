import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Flag } from '@/components/art/Flag';
import { Gulls } from '@/components/art/Gulls';
import { vi } from '@/strings/vi';
import { MAX_SCALE_DISPLAY, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

const LOGO = require('../../../assets/images/logo.png');

export function HomeHeader({ unitName }: { unitName: string }) {
  const { colors, type } = useTheme();
  return (
    <View style={styles.row}>
      <Image source={LOGO} style={styles.logo} accessibilityLabel={vi.home.logo} accessible />
      <Text
        style={[type.displayL, styles.unit, { color: colors.navy }]}
        numberOfLines={2}
        adjustsFontSizeToFit
        maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
        accessibilityRole="header"
      >
        {unitName}
      </Text>
      <View style={styles.flag}>
        <Flag width={60} />
        <Gulls width={48} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  logo: { width: 64, height: 64 },
  unit: { flex: 1 },
  flag: { alignItems: 'flex-end', gap: 2 },
});
