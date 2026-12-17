import { Ionicons } from '@expo/vector-icons';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Vignette, vignetteFor } from '@/components/art/vignettes';
import { BookmarkButton } from '@/components/reader/BookmarkButton';
import { FontSizeSheet } from '@/components/reader/FontScalePicker';
import { RichText } from '@/components/reader/RichText';
import { shareContent } from '@/components/reader/share';
import { NotFoundView } from '@/components/ui/ErrorViews';
import { IconButton, Loading } from '@/components/ui/primitives';
import { headerWithActions } from '@/components/ui/headerOptions';
import { Screen } from '@/components/ui/Screen';
import {
  getAdjacent,
  getAncestors,
  getChildren,
  getDocument,
  getNode,
} from '@/db/content/documents';
import type { TocNode } from '@/db/content/types';
import { useDatabases } from '@/db/DatabaseProvider';
import { useAsync } from '@/hooks/useAsync';
import { vi } from '@/strings/vi';
import { MAX_SCALE_BODY, MAX_SCALE_DISPLAY, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { articleLabel, nodeHeading } from '@/utils/headings';
import { nodeHref } from '@/utils/routes';
import { queryTerms } from '@/utils/snippet';

const HIGHLIGHT_MS = 3000;

function NavButton({ node, dir }: { node: TocNode; dir: 'prev' | 'next' }) {
  const { colors, type } = useTheme();
  const text = articleLabel(node) ?? nodeHeading(node);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${dir === 'prev' ? vi.document.prev : vi.document.next}: ${nodeHeading(node)}`}
      onPress={() => router.replace(nodeHref(node.key))}
      style={({ pressed }) => [
        styles.nav,
        dir === 'next' && styles.navNext,
        { borderColor: colors.primary, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      {dir === 'prev' ? <Ionicons name="chevron-back" size={18} color={colors.primary} /> : null}
      <Text
        style={[type.button, { color: colors.primary, flexShrink: 1 }]}
        numberOfLines={1}
        maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
      >
        {text}
      </Text>
      {dir === 'next' ? <Ionicons name="chevron-forward" size={18} color={colors.primary} /> : null}
    </Pressable>
  );
}

/** Màn đọc một điều/mục (F03). Mở từ tìm kiếm thì tô sáng từ khóa 3 giây (FR-06.4). */
export default function NodeScreen() {
  const { doc: docKey, id, q } = useLocalSearchParams<{ doc: string; id: string; q?: string }>();
  const key = `${docKey}/${id}`;
  const { dbs } = useDatabases();
  const { colors, type, reading } = useTheme();
  const [fontSheet, setFontSheet] = useState(false);
  const [highlightDone, setHighlightDone] = useState(false);

  const { data, loading } = useAsync(async () => {
    const node = await getNode(dbs.content, key);
    if (!node) return null;
    const [doc, ancestors, children, adjacent] = await Promise.all([
      getDocument(dbs.content, node.document_key),
      getAncestors(dbs.content, node),
      getChildren(dbs.content, node),
      getAdjacent(dbs.content, node),
    ]);
    return { node, doc, ancestors, children, adjacent };
  }, [dbs.content, key]);

  const loaded = !!data;
  useEffect(() => {
    if (!q || !loaded) return;
    const t = setTimeout(() => setHighlightDone(true), HIGHLIGHT_MS);
    return () => clearTimeout(t);
  }, [q, loaded]);
  const terms = q && !highlightDone ? queryTerms(q) : undefined;

  if (loading || !data) {
    return (
      <Screen>
        <Stack.Screen options={{ title: '' }} />
        {loading ? <Loading /> : <NotFoundView />}
      </Screen>
    );
  }

  const { node, doc, ancestors, children, adjacent } = data;
  const heading = nodeHeading(node);
  const label = articleLabel(node);
  const docTitle = doc?.title ?? node.document_key;
  const breadcrumb = ancestors.length ? ancestors.map(nodeHeading).join(' › ') : docTitle;
  /** Chương/phần chứa nút này — dùng chung huy hiệu với mục lục (D35). */
  const chapter = node.depth > 1 ? ancestors.find((a) => a.depth === 1) : undefined;

  return (
    <Screen>
      <Stack.Screen
        options={{
          title: label ?? doc?.doc_type ?? '',
          header: headerWithActions(
            <>
              <BookmarkButton
                type="node"
                targetKey={node.key}
                title={heading}
                context={docTitle}
                color={colors.textOnPrimary}
              />
              <IconButton
                icon="share-social-outline"
                label={vi.reader.share}
                color={colors.textOnPrimary}
                onPress={() =>
                  shareContent({
                    heading,
                    body: node.body,
                    sourceTitle: docTitle,
                    sourceNumber: doc?.doc_number,
                  })
                }
              />
              <IconButton
                icon="text"
                label={vi.reader.fontSize}
                color={colors.textOnPrimary}
                onPress={() => setFontSheet(true)}
              />
            </>,
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        {node.depth === 1 ? (
          <View style={styles.ornament}>
            <View style={[styles.rule, { backgroundColor: colors.divider }]} />
            <Vignette name={vignetteFor(node.key)} size={56} />
            <View style={[styles.rule, { backgroundColor: colors.divider }]} />
          </View>
        ) : null}
        <View style={styles.crumbRow}>
          {chapter ? <Vignette name={vignetteFor(chapter.key)} size={28} /> : null}
          <Text
            style={[type.caption, styles.crumb]}
            numberOfLines={2}
            maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
          >
            {breadcrumb}
          </Text>
        </View>
        {label ? (
          <>
            <Text style={reading.label} maxFontSizeMultiplier={MAX_SCALE_BODY}>
              {label}
            </Text>
            <Text
              style={reading.h1}
              maxFontSizeMultiplier={MAX_SCALE_BODY}
              accessibilityRole="header"
            >
              {node.title}
            </Text>
          </>
        ) : (
          <Text
            style={reading.h1}
            maxFontSizeMultiplier={MAX_SCALE_BODY}
            accessibilityRole="header"
          >
            {heading}
          </Text>
        )}
        {node.body ? <RichText source={node.body} terms={terms} /> : null}
        {children.length ? (
          <View
            style={[
              styles.children,
              { borderColor: colors.divider, backgroundColor: colors.surface },
            ]}
          >
            <Text style={type.sectionHeader}>{vi.document.childrenTitle}</Text>
            {children.map((c) => (
              <Pressable
                key={c.key}
                accessibilityRole="button"
                disabled={c.is_readable === 0}
                onPress={() => router.push(nodeHref(c.key))}
                style={({ pressed }) => [styles.childRow, { opacity: pressed ? 0.7 : 1 }]}
              >
                <Text style={[type.rowTitle, { flex: 1 }]} maxFontSizeMultiplier={MAX_SCALE_BODY}>
                  {nodeHeading(c)}
                </Text>
                {c.is_readable ? (
                  <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
                ) : null}
              </Pressable>
            ))}
          </View>
        ) : null}
        <View style={styles.navRow}>
          {adjacent.prev ? (
            <NavButton node={adjacent.prev} dir="prev" />
          ) : (
            <View style={styles.navSpacer} />
          )}
          {adjacent.next ? (
            <NavButton node={adjacent.next} dir="next" />
          ) : (
            <View style={styles.navSpacer} />
          )}
        </View>
      </ScrollView>
      <FontSizeSheet visible={fontSheet} onClose={() => setFontSheet(false)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
  ornament: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rule: { flex: 1, height: StyleSheet.hairlineWidth },
  crumbRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  crumb: { flex: 1 },
  children: {
    marginTop: spacing.sm,
    padding: spacing.lg,
    gap: spacing.sm,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
  },
  childRow: { flexDirection: 'row', alignItems: 'center', minHeight: 44, gap: spacing.sm },
  navRow: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl },
  nav: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    borderWidth: 1.5,
    borderRadius: radius.sm,
  },
  navNext: { justifyContent: 'flex-end' },
  navSpacer: { flex: 1 },
});
