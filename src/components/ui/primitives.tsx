import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps, ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Vignette, type VignetteName } from '@/components/art/vignettes';
import { MAX_SCALE_DISPLAY, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

/** Nút chỉ có icon — luôn có nhãn cho trình đọc màn hình và vùng chạm ≥ 44pt (CR-08). */
export function IconButton({
  icon,
  label,
  onPress,
  color,
  size = 24,
  disabled,
  style,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  color?: string;
  size?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [
        styles.iconButton,
        { opacity: disabled ? 0.35 : pressed ? 0.6 : 1 },
        style,
      ]}
    >
      <Ionicons name={icon} size={size} color={color ?? theme.colors.text} />
    </Pressable>
  );
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  icon,
  disabled,
  style,
}: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  icon?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors, type } = useTheme();
  const primary = variant === 'primary';
  const fg = primary ? colors.textOnPrimary : colors.primary;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        primary
          ? { backgroundColor: colors.primaryFill }
          : { borderColor: colors.primary, borderWidth: 1.5 },
        { opacity: disabled ? 0.4 : pressed ? 0.8 : 1 },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={18} color={fg} /> : null}
      <Text style={[type.button, { color: fg }]} maxFontSizeMultiplier={MAX_SCALE_DISPLAY}>
        {title}
      </Text>
    </Pressable>
  );
}

export function Badge({
  text,
  tone = 'info',
  style,
}: {
  text: string;
  tone?: 'info' | 'placeholder';
  style?: StyleProp<ViewStyle>;
}) {
  const { colors, type } = useTheme();
  const bg = tone === 'placeholder' ? colors.placeholderBg : colors.badgeBg;
  const fg = tone === 'placeholder' ? colors.placeholderText : colors.badgeText;
  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      <Text style={[type.caption, { color: fg }]} maxFontSizeMultiplier={MAX_SCALE_DISPLAY}>
        {text}
      </Text>
    </View>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.divider,
          shadowColor: colors.shadow,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function Loading() {
  const { colors } = useTheme();
  return (
    <View style={styles.center}>
      <ActivityIndicator color={colors.primary} />
    </View>
  );
}

/** Trạng thái rỗng / lỗi / không tìm thấy dùng chung. */
export function MessageView({
  icon = 'information-circle-outline',
  art,
  title,
  hint,
  children,
}: {
  icon?: IconName;
  /** Tranh minh họa thay cho biểu tượng (D35). */
  art?: VignetteName;
  title: string;
  hint?: string;
  children?: ReactNode;
}) {
  const { colors, type } = useTheme();
  return (
    <View style={styles.center}>
      {art ? (
        <Vignette name={art} size={96} />
      ) : (
        <Ionicons name={icon} size={56} color={colors.tileBorder} />
      )}
      <Text style={[type.title, styles.centerText]}>{title}</Text>
      {hint ? <Text style={[type.caption, styles.centerText]}>{hint}</Text> : null}
      {children ? <View style={styles.actions}>{children}</View> : null}
    </View>
  );
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const { colors, type } = useTheme();
  return (
    <View
      style={[
        styles.segmented,
        { borderColor: colors.tileBorder, backgroundColor: colors.surface },
      ]}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable
            key={String(o.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(o.value)}
            style={[styles.segment, active && { backgroundColor: colors.primaryFill }]}
          >
            <Text
              style={[type.caption, { color: active ? colors.textOnPrimary : colors.text }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
            >
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  iconButton: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  button: {
    minHeight: 48,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  card: {
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.lg,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },
  centerText: { textAlign: 'center' },
  actions: { gap: spacing.md, marginTop: spacing.md, alignSelf: 'stretch' },
  segmented: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  segment: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
});
