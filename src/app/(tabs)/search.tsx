import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, SectionList, StyleSheet, Text, TextInput, View } from 'react-native';

import { HighlightedSegments } from '@/components/ui/Highlighted';
import { Loading, MessageView } from '@/components/ui/primitives';
import { Screen } from '@/components/ui/Screen';
import { searchContent, type SearchHit } from '@/db/content/search';
import { useDatabases } from '@/db/DatabaseProvider';
import { useAsync } from '@/hooks/useAsync';
import { vi } from '@/strings/vi';
import { MAX_SCALE_BODY, MAX_SCALE_DISPLAY, fonts, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { targetHref } from '@/utils/routes';
import { queryTerms } from '@/utils/snippet';

const DEBOUNCE_MS = 250;
const MIN_CHARS = 2;

function HitRow({ hit, query }: { hit: SearchHit; query: string }) {
  const { colors, type } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(targetHref(hit.type, hit.key, query))}
      style={({ pressed }) => [
        styles.hit,
        {
          backgroundColor: pressed ? colors.surfaceAlt : colors.surface,
          borderBottomColor: colors.divider,
        },
      ]}
    >
      <Text style={type.rowTitle} numberOfLines={2} maxFontSizeMultiplier={MAX_SCALE_BODY}>
        {hit.heading}
      </Text>
      {hit.snippet.length ? (
        <Text style={type.caption} numberOfLines={2} maxFontSizeMultiplier={MAX_SCALE_BODY}>
          <HighlightedSegments segments={hit.snippet} />
        </Text>
      ) : null}
    </Pressable>
  );
}

/** Tìm kiếm toàn văn (F06, docs/02 §5.8). */
export default function SearchScreen() {
  const { dbs } = useDatabases();
  const { colors, type } = useTheme();
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [query]);

  const tooShort = debounced.length < MIN_CHARS || queryTerms(debounced).length === 0;
  const { data, loading } = useAsync(
    () =>
      tooShort
        ? Promise.resolve(null)
        : searchContent(dbs.content, debounced, vi.search.songsGroup),
    [dbs.content, debounced, tooShort],
  );

  let body;
  if (!debounced) {
    body = <MessageView art="compass" title={vi.search.hintTitle} hint={vi.search.hint} />;
  } else if (tooShort) {
    body = <MessageView art="compass" title={vi.search.minChars} />;
  } else if (loading) {
    body = <Loading />;
  } else if (!data || data.total === 0) {
    body = (
      <MessageView art="binoculars" title={vi.search.noResultTitle} hint={vi.search.noResultHint} />
    );
  } else {
    body = (
      <SectionList
        sections={data.groups.map((g) => ({ key: g.key, title: g.title, data: g.hits }))}
        keyExtractor={(h) => `${h.type}:${h.key}`}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ListHeaderComponent={
          <Text style={[type.caption, styles.count]} maxFontSizeMultiplier={MAX_SCALE_DISPLAY}>
            {vi.search.resultCount(data.total)}
          </Text>
        }
        renderSectionHeader={({ section }) => (
          <View style={[styles.section, { backgroundColor: colors.surfaceAlt }]}>
            <Text
              style={type.sectionHeader}
              numberOfLines={2}
              maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
            >
              {section.title}
            </Text>
          </View>
        )}
        renderItem={({ item }) => <HitRow hit={item} query={debounced} />}
      />
    );
  }

  return (
    <Screen inTabs>
      <View
        style={[styles.bar, { backgroundColor: colors.surface, borderBottomColor: colors.divider }]}
      >
        <View
          style={[
            styles.input,
            { backgroundColor: colors.background, borderColor: colors.tileBorder },
          ]}
        >
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={vi.search.placeholder}
            placeholderTextColor={colors.textSecondary}
            autoFocus
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            clearButtonMode="never"
            style={[styles.textInput, { color: colors.text }]}
            maxFontSizeMultiplier={MAX_SCALE_DISPLAY}
            accessibilityLabel={vi.tabs.search}
          />
          {query ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={vi.search.clear}
              hitSlop={12}
              onPress={() => setQuery('')}
            >
              <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
            </Pressable>
          ) : null}
        </View>
      </View>
      {body}
    </Screen>
  );
}

const styles = StyleSheet.create({
  bar: { padding: spacing.md, borderBottomWidth: StyleSheet.hairlineWidth },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: 44,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  textInput: { flex: 1, fontFamily: fonts.regular, fontSize: 16, paddingVertical: spacing.sm },
  count: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  section: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  hit: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
