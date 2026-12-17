import { IconButton } from '@/components/ui/primitives';
import type { ContentTarget } from '@/db/content/types';
import { bookmarkId, useBookmarks } from '@/stores/bookmarkStore';
import { useToast } from '@/stores/toastStore';
import { vi } from '@/strings/vi';

/** Nút đánh dấu trên header màn đọc / màn bài hát (F07). */
export function BookmarkButton({
  type,
  targetKey,
  title,
  context,
  color,
}: {
  type: ContentTarget;
  targetKey: string;
  title: string;
  context: string | null;
  color: string;
}) {
  const saved = useBookmarks((s) => s.ids.has(bookmarkId(type, targetKey)));
  const add = useBookmarks((s) => s.add);
  const remove = useBookmarks((s) => s.remove);
  const restore = useBookmarks((s) => s.restore);
  const toast = useToast((s) => s.show);

  const onPress = async () => {
    if (saved) {
      const removed = await remove(type, targetKey);
      toast(
        vi.bookmarks.removed,
        removed ? { label: vi.common.undo, onPress: () => void restore(removed) } : undefined,
      );
    } else {
      await add({
        target_type: type,
        target_key: targetKey,
        title_snapshot: title,
        context_label: context,
      });
      toast(vi.bookmarks.added);
    }
  };

  return (
    <IconButton
      icon={saved ? 'bookmark' : 'bookmark-outline'}
      label={saved ? vi.bookmarks.remove : vi.bookmarks.add}
      onPress={() => void onPress()}
      color={color}
    />
  );
}
