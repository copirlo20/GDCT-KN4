import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Segmented } from '@/components/ui/primitives';
import { useReduceMotion } from '@/hooks/useReduceMotion';
import { useSettings } from '@/stores/settingsStore';
import { vi } from '@/strings/vi';
import { FONT_SCALES, MAX_SCALE_BODY, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

const OPTIONS = FONT_SCALES.map((_, i) => ({
  value: i,
  label: vi.settings.fontLabels[i] ?? String(i),
}));

/** Thanh chọn 5 mức cỡ chữ + đoạn xem trước (FR-08). Dùng ở Cài đặt và bảng `Aa`. */
export function FontScalePicker({ preview = true }: { preview?: boolean }) {
  const index = useSettings((s) => s.fontScaleIndex);
  const setIndex = useSettings((s) => s.setFontScaleIndex);
  const { reading } = useTheme();
  return (
    <View style={styles.picker}>
      <Segmented options={OPTIONS} value={index} onChange={setIndex} />
      {preview ? (
        <Text style={reading.body} maxFontSizeMultiplier={MAX_SCALE_BODY}>
          {vi.settings.preview}
        </Text>
      ) : null}
    </View>
  );
}

/** Bảng chọn cỡ chữ mở từ nút `Aa` trên màn đọc. */
export function FontSizeSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { colors, type } = useTheme();
  const insets = useSafeAreaInsets();
  const reduceMotion = useReduceMotion();
  return (
    <Modal
      visible={visible}
      transparent
      animationType={reduceMotion ? 'none' : 'slide'}
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        style={[styles.overlay, { backgroundColor: colors.overlay }]}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel={vi.common.close}
      />
      <View
        style={[
          styles.sheet,
          { backgroundColor: colors.surface, paddingBottom: insets.bottom + spacing.lg },
        ]}
      >
        <View style={styles.sheetHeader}>
          <Text style={type.title} accessibilityRole="header">
            {vi.reader.fontSize}
          </Text>
          <Pressable accessibilityRole="button" onPress={onClose} hitSlop={12}>
            <Text style={[type.button, { color: colors.primary }]}>{vi.common.close}</Text>
          </Pressable>
        </View>
        <FontScalePicker preview={false} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  picker: { gap: spacing.lg },
  overlay: { flex: 1 },
  sheet: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.lg,
    borderTopLeftRadius: radius.md,
    borderTopRightRadius: radius.md,
  },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
