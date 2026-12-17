import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ReactElement } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge, MessageView, type IconName } from '@/components/ui/primitives';
import type { DocumentRow } from '@/db/content/types';
import { vi } from '@/strings/vi';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { documentMetaLine } from '@/utils/format';
import { documentHref } from '@/utils/routes';

function iconFor(docType: string | null): IconName {
  switch (docType) {
    case 'Luật':
      return 'library-outline';
    case 'Thông tư':
      return 'reader-outline';
    case 'Bài giảng':
      return 'school-outline';
    default:
      return 'document-text-outline';
  }
}

function DocumentCard({ doc }: { doc: DocumentRow }) {
  const { colors, type } = useTheme();
  const placeholder = doc.is_placeholder === 1;
  const meta = documentMetaLine(doc);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: placeholder }}
      accessibilityLabel={placeholder ? `${doc.title}. ${vi.document.placeholder}` : doc.title}
      disabled={placeholder}
      onPress={() => router.push(documentHref(doc.key))}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.divider,
          shadowColor: colors.shadow,
          opacity: placeholder ? 0.6 : pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={[styles.icon, { backgroundColor: colors.surfaceAlt }]}>
        <Ionicons name={iconFor(doc.doc_type)} size={26} color={colors.primary} />
      </View>
      <View style={styles.body}>
        {doc.doc_type ? (
          <Text style={[type.caption, { color: colors.link }]}>{doc.doc_type}</Text>
        ) : null}
        <Text style={type.rowTitle} numberOfLines={2}>
          {doc.title}
        </Text>
        {meta ? <Text style={type.caption}>{meta}</Text> : null}
        {placeholder ? <Badge text={vi.document.placeholder} tone="placeholder" /> : null}
      </View>
      {placeholder ? null : (
        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
      )}
    </Pressable>
  );
}

/** Tủ sách (docs/02 §5.5): văn bản giữ chỗ mờ 60%, có nhãn và không bấm được (BR-02). */
export function DocumentList({ docs, header }: { docs: DocumentRow[]; header?: ReactElement }) {
  return (
    <FlatList
      data={docs}
      keyExtractor={(d) => d.key}
      renderItem={({ item }) => <DocumentCard doc={item} />}
      contentContainerStyle={styles.list}
      ListHeaderComponent={header}
      ListEmptyComponent={<MessageView art="lighthouse" title={vi.library.empty} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.lg, gap: spacing.md },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1, gap: spacing.xs },
});
