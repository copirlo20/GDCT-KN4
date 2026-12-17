import { Ionicons } from '@expo/vector-icons';
import { FlashList } from '@shopify/flash-list';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { sceneForDocType } from '@/components/art/mapping';
import { SceneBanner } from '@/components/art/scenes';
import { Vignette, vignetteFor } from '@/components/art/vignettes';
import { NotFoundView } from '@/components/ui/ErrorViews';
import { Badge, Card, Loading, MessageView } from '@/components/ui/primitives';
import { Screen } from '@/components/ui/Screen';
import { getDocument, getToc } from '@/db/content/documents';
import type { DocumentRow, TocNode } from '@/db/content/types';
import { useDatabases } from '@/db/DatabaseProvider';
import { useAsync } from '@/hooks/useAsync';
import { bookmarkId, useBookmarks } from '@/stores/bookmarkStore';
import { vi } from '@/strings/vi';
import { MAX_SCALE_BODY, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { documentMetaLine } from '@/utils/format';
import { nodeHeading } from '@/utils/headings';
import { nodeHref } from '@/utils/routes';

type Item =
  | { kind: 'info' }
  | { kind: 'group'; node: TocNode }
  | { kind: 'heading'; node: TocNode; indent: number }
  | { kind: 'row'; node: TocNode; indent: number };

const INDENT = 16;

/**
 * Mục lục phẳng: nút cấp 1 không đọc được là tiêu đề nhóm dính; nút đọc được là hàng bấm được;
 * thụt 16 dp mỗi cấp tính từ nhóm gần nhất (docs/02 §5.3).
 */
function buildItems(toc: TocNode[]): { items: Item[]; sticky: number[] } {
  const items: Item[] = [{ kind: 'info' }];
  const sticky: number[] = [];
  let inGroup = false;
  for (const n of toc) {
    if (n.depth === 1) inGroup = n.is_readable === 0;
    const indent = Math.max(0, n.depth - 1 - (inGroup ? 1 : 0)) * INDENT;
    if (n.depth === 1 && n.is_readable === 0) {
      sticky.push(items.length);
      items.push({ kind: 'group', node: n });
    } else if (n.is_readable === 0) {
      items.push({ kind: 'heading', node: n, indent });
    } else {
      items.push({ kind: 'row', node: n, indent });
    }
  }
  return { items, sticky };
}

function InfoCard({ doc }: { doc: DocumentRow }) {
  const { type, colors } = useTheme();
  const meta = documentMetaLine(doc);
  return (
    <Card style={styles.info}>
      {doc.doc_type ? <Badge text={doc.doc_type} /> : null}
      <Text style={type.title} maxFontSizeMultiplier={MAX_SCALE_BODY} accessibilityRole="header">
        {doc.title}
      </Text>
      {doc.subtitle ? (
        <Text style={[type.text, { color: colors.textSecondary }]}>{doc.subtitle}</Text>
      ) : null}
      {meta ? <Text style={type.caption}>{meta}</Text> : null}
      {doc.description ? <Text style={type.caption}>{doc.description}</Text> : null}
      {doc.is_placeholder === 1 ? (
        <Badge text={vi.document.placeholder} tone="placeholder" />
      ) : null}
    </Card>
  );
}

function TocRow({ node, indent, saved }: { node: TocNode; indent: number; saved: boolean }) {
  const { colors, type } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={nodeHeading(node)}
      onPress={() => router.push(nodeHref(node.key))}
      style={({ pressed }) => [
        styles.row,
        {
          paddingLeft: spacing.lg + indent,
          backgroundColor: pressed ? colors.surfaceAlt : colors.surface,
          borderBottomColor: colors.divider,
        },
      ]}
    >
      <Text style={[type.rowTitle, styles.rowText]} maxFontSizeMultiplier={MAX_SCALE_BODY}>
        {node.label ? <Text style={{ color: colors.link }}>{node.label} </Text> : null}
        {node.title}
      </Text>
      {saved ? (
        <View
          style={[styles.dot, { backgroundColor: colors.gold }]}
          accessibilityLabel={vi.tabs.bookmarks}
        />
      ) : null}
      <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
    </Pressable>
  );
}

/** Màn mục lục văn bản (F02). */
export default function DocumentScreen() {
  const { key } = useLocalSearchParams<{ key: string }>();
  const { dbs } = useDatabases();
  const { colors, type } = useTheme();
  const saved = useBookmarks((s) => s.ids);
  const { data, loading } = useAsync(
    () => Promise.all([getDocument(dbs.content, key), getToc(dbs.content, key)]),
    [dbs.content, key],
  );
  const doc = data?.[0];
  const toc = data?.[1];
  const { items, sticky } = useMemo(() => buildItems(toc ?? []), [toc]);

  return (
    <Screen>
      <Stack.Screen options={{ title: vi.document.contents }} />
      {loading ? (
        <Loading />
      ) : !doc ? (
        <NotFoundView />
      ) : (
        <FlashList
          data={items}
          extraData={saved}
          stickyHeaderIndices={sticky}
          keyExtractor={(it) => (it.kind === 'info' ? '__info' : it.node.key)}
          getItemType={(it) => it.kind}
          renderItem={({ item }) => {
            switch (item.kind) {
              case 'info':
                return (
                  <View>
                    <SceneBanner scene={sceneForDocType(doc.doc_type)} style={styles.banner} />
                    <InfoCard doc={doc} />
                    {doc.is_placeholder === 1 || items.length === 1 ? (
                      <MessageView art="lighthouse" title={vi.document.placeholder} />
                    ) : null}
                  </View>
                );
              case 'group':
                return (
                  <View
                    style={[
                      styles.group,
                      { backgroundColor: colors.surfaceAlt, borderBottomColor: colors.divider },
                    ]}
                  >
                    <Vignette name={vignetteFor(item.node.key)} size={36} />
                    <Text
                      style={[type.sectionHeader, styles.upper, styles.groupText]}
                      maxFontSizeMultiplier={MAX_SCALE_BODY}
                      accessibilityRole="header"
                    >
                      {nodeHeading(item.node)}
                    </Text>
                  </View>
                );
              case 'heading':
                return (
                  <View
                    style={[
                      styles.heading,
                      { paddingLeft: spacing.lg + item.indent, backgroundColor: colors.surface },
                    ]}
                  >
                    <Text
                      style={[type.rowTitle, { color: colors.navy }]}
                      maxFontSizeMultiplier={MAX_SCALE_BODY}
                    >
                      {nodeHeading(item.node)}
                    </Text>
                  </View>
                );
              case 'row':
                return (
                  <TocRow
                    node={item.node}
                    indent={item.indent}
                    saved={saved.has(bookmarkId('node', item.node.key))}
                  />
                );
            }
          }}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: { marginHorizontal: spacing.lg, marginTop: spacing.lg },
  info: { margin: spacing.lg, gap: spacing.sm },
  group: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  upper: { textTransform: 'uppercase' },
  groupText: { flex: 1 },
  heading: { paddingRight: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.xs },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingRight: spacing.md,
    paddingVertical: spacing.md,
    minHeight: 52,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowText: { flex: 1 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
