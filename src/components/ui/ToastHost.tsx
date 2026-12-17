import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useToast } from '@/stores/toastStore';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

/** Hiển thị thông báo ngắn ở đáy màn hình (đặt một lần trong layout gốc). */
export function ToastHost() {
  const toast = useToast((s) => s.current);
  const hide = useToast((s) => s.hide);
  const { type, colors } = useTheme();
  const insets = useSafeAreaInsets();
  if (!toast) return null;
  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrap, { bottom: insets.bottom + 72 }]}
      accessibilityLiveRegion="polite"
    >
      <View style={[styles.toast, { backgroundColor: colors.toastBg }]}>
        <Text style={[type.text, styles.message, { color: colors.toastText }]}>
          {toast.message}
        </Text>
        {toast.actionLabel && toast.onAction ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={8}
            style={styles.action}
            onPress={() => {
              toast.onAction?.();
              hide();
            }}
          >
            <Text style={[type.button, { color: colors.toastAction }]}>{toast.actionLabel}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: spacing.lg, right: spacing.lg, alignItems: 'center' },
  toast: {
    maxWidth: 560,
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
  },
  message: { flex: 1 },
  action: { minHeight: 44, justifyContent: 'center' },
});
