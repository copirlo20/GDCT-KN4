import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { IconButton, MessageView } from '@/components/ui/primitives';
import { Screen } from '@/components/ui/Screen';
import { targetExists } from '@/db/content/targets';
import { useDatabases } from '@/db/DatabaseProvider';
import type { Bookmark } from '@/db/user/bookmarks';
import { useAsync } from '@/hooks/useAsync';
import { bookmarkId, useBookmarks } from '@/stores/bookmarkStore';
import { useToast } from '@/stores/toastStore';
import { vi } from '@/strings/vi';
import { MAX_SCALE_BODY, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { targetHref } from '@/utils/routes';

function BookmarkRow({ item, missing }: { item: Bookmark; missing: boolean }) {
  const { colors, type } = useTheme();
  const remove = useBookmarks((s) => s.remove);
  const restore = useBookmarks((s) => s.restore);
  const toast = useToast((s) => s.show);

  const onDelete = async () => {
    const removed = await remove(item.target_type, item.target_key);
    if (removed)
      toast(vi.bookmarks.removed, { label: vi.common.undo, onPress: () => void restore(removed) });
  };

  return (
    <View
      style={[styles.row, { backgroundColor: colors.surface, borderBottomColor: colors.divider }]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: missing }}
        disabled={missing}
        onPress={() => router.push(targetHref(item.target_type, item.target_key))}
        style={({ pressed }) => [styles.main, { opacity: missing ? 0.6 : pressed ? 0.7 : 1 }]}
      >
        <Ionicons
          name={item.target_type === 'song' ? 'musical-notes-outline' : 'document-text-outline'}
          size={24}
          color={colors.primary}
        />
        <View style={styles.texts}>
          <Text style={type.rowTitle} numberOfLines={2} maxFontSizeMultiplier={MAX_SCALE_BODY}>
            {item.title_snapshot}
          </Text>
          {missing ? (
            <Text style={[type.caption, { color: colors.red }]}>{vi.bookmarks.missing}</Text>
          ) : item.context_label ? (
            <Text style={type.caption} numberOfLines={1}>
              {item.context_label}
            </Text>
          ) : null}
        </View>
      </Pressable>
      <IconButton
        icon="trash-outline"
        label={vi.bookmarks.delete}
        onPress={() => void onDelete()}
        color={colors.textSecondary}
      />
    </View>
  );
}

/** Tab Đã lưu (F07, docs/02 §5.9). */
export default function BookmarksScreen() {
  const { dbs } = useDatabases();
  const items = useBookmarks((s) => s.items);
  // Đánh dấu trỏ tới nội dung đã bị xóa trong bản cập nhật mới (BR-08).
  const { data: missing } = useAsync(async () => {
    const ids = new Set<string>();
    for (const b of items) {
      if (!(await targetExists(dbs.content, b.target_type, b.target_key)))
        ids.add(bookmarkId(b.target_type, b.target_key));
    }
    return ids;
  }, [dbs.content, items]);

  return (
    <Screen inTabs>
      <FlatList
        data={items}
        keyExtractor={(b) => bookmarkId(b.target_type, b.target_key)}
        renderItem={({ item }) => (
          <BookmarkRow
            item={item}
            missing={missing?.has(bookmarkId(item.target_type, item.target_key)) ?? false}
          />
        )}
        contentContainerStyle={items.length ? undefined : styles.emptyWrap}
        ListEmptyComponent={
          <MessageView
            icon="bookmark-outline"
            art="anchor"
            title={vi.bookmarks.emptyTitle}
            hint={vi.bookmarks.emptyHint}
          />
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  emptyWrap: { flexGrow: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.lg,
    paddingRight: spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    minHeight: 60,
  },
  texts: { flex: 1, gap: 2 },
});
