import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  CategoryCard,
  CultureCard,
  ThemeToggleButton,
  TopicListCard,
} from '../components';
import { Radii, Spacing, Typography } from '../constants';
import { useTopicSearch } from '../hooks';
import { categoryService } from '../services';
import { useProgressStore, useTheme } from '../stores';
import type { TopicSortOption } from '../types';

type ExploreTabMode = 'topics' | 'categories';

const SORT_OPTIONS: { key: TopicSortOption; label: string }[] = [
  { key: 'popular', label: 'Popular' },
  { key: 'title_asc', label: 'A–Z' },
  { key: 'read_time', label: 'Quick Read' },
  { key: 'xp_desc', label: 'Top XP' },
];

export function ExploreScreen() {
  const { colors } = useTheme();
  const { completedTopicIds, bookmarkedTopicIds, toggleBookmark } =
    useProgressStore();
  const [viewMode, setViewMode] = useState<ExploreTabMode>('topics');

  const allCategories = categoryService.getAllCategories();

  const {
    query,
    setQuery,
    selectedCategoryId,
    setSelectedCategoryId,
    sortBy,
    setSortBy,
    onlyBookmarked,
    setOnlyBookmarked,
    filteredTopics,
    filteredCategories,
    popularTopics,
    recentTopics,
    hasActiveFilters,
    clearFilters,
  } = useTopicSearch();

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Search & Explore
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Discover topics, categories, and saved favorites
          </Text>
        </View>
        <ThemeToggleButton />
      </View>

      {/* Search Bar */}
      <View
        style={[
          styles.searchBox,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Ionicons name="search-outline" size={18} color={colors.textMuted} />
        <TextInput
          style={[styles.searchInput, { color: colors.textPrimary }]}
          placeholder={
            viewMode === 'categories'
              ? 'Search categories...'
              : 'Search cultural topics, regions, or keywords...'
          }
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Segmented Switch: Topics vs Categories */}
      <View
        style={[
          styles.segmentBar,
          {
            backgroundColor: colors.surfaceAlt,
            borderColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.segmentItem,
            viewMode === 'topics' && { backgroundColor: colors.primary },
          ]}
          onPress={() => setViewMode('topics')}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color:
                  viewMode === 'topics'
                    ? colors.onPrimary
                    : colors.textSecondary,
              },
            ]}
          >
            Topics ({filteredTopics.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.segmentItem,
            viewMode === 'categories' && { backgroundColor: colors.primary },
          ]}
          onPress={() => setViewMode('categories')}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color:
                  viewMode === 'categories'
                    ? colors.onPrimary
                    : colors.textSecondary,
              },
            ]}
          >
            Categories ({filteredCategories.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {viewMode === 'categories' ? (
          <View style={styles.listSection}>
            {filteredCategories.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons
                  name="grid-outline"
                  size={44}
                  color={colors.textMuted}
                />
                <Text
                  style={[styles.emptyTitle, { color: colors.textPrimary }]}
                >
                  No matching categories
                </Text>
                <Text
                  style={[styles.emptySub, { color: colors.textSecondary }]}
                >
                  We couldn’t find any category matching “{query}”.
                </Text>
                <TouchableOpacity
                  style={[
                    styles.resetButton,
                    { backgroundColor: colors.primary },
                  ]}
                  onPress={clearFilters}
                >
                  <Text
                    style={[
                      styles.resetButtonText,
                      { color: colors.onPrimary },
                    ]}
                  >
                    Clear Search
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              filteredCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  topicCount={categoryService.getTopicCountForCategory(
                    category.id
                  )}
                  onPress={() => router.push(`/category/${category.id}`)}
                />
              ))
            )}
          </View>
        ) : (
          <>
            {/* Recently Opened Topics (when user has opened topics & no active filter) */}
            {!hasActiveFilters && recentTopics.length > 0 && (
              <>
                <View style={styles.sectionHeader}>
                  <Text
                    style={[styles.sectionTitle, { color: colors.textPrimary }]}
                  >
                    Recently Opened
                  </Text>
                </View>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalList}
                >
                  {recentTopics.map((topic) => (
                    <CultureCard
                      key={`recent-${topic.id}`}
                      topic={topic}
                      isCompleted={completedTopicIds.includes(topic.id)}
                      onPress={() => router.push(`/culture/${topic.id}`)}
                    />
                  ))}
                </ScrollView>
              </>
            )}

            {/* Popular Topics (when no active filter) */}
            {!hasActiveFilters && (
              <>
                <View style={styles.sectionHeader}>
                  <Text
                    style={[styles.sectionTitle, { color: colors.textPrimary }]}
                  >
                    Popular Topics
                  </Text>
                </View>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalList}
                >
                  {popularTopics.map((topic) => (
                    <CultureCard
                      key={`popular-${topic.id}`}
                      topic={topic}
                      isCompleted={completedTopicIds.includes(topic.id)}
                      onPress={() => router.push(`/culture/${topic.id}`)}
                    />
                  ))}
                </ScrollView>
              </>
            )}

            {/* Category Filter Chips */}
            <View style={styles.sectionHeader}>
              <Text
                style={[styles.sectionTitle, { color: colors.textPrimary }]}
              >
                Browse & Filter
              </Text>
              {hasActiveFilters && (
                <TouchableOpacity onPress={clearFilters}>
                  <Text style={[styles.resetLink, { color: colors.coral }]}>
                    Reset
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipRow}
            >
              <TouchableOpacity
                style={[
                  styles.chip,
                  {
                    backgroundColor:
                      selectedCategoryId === 'all'
                        ? colors.primary
                        : colors.surface,
                    borderColor:
                      selectedCategoryId === 'all'
                        ? colors.primary
                        : colors.border,
                  },
                ]}
                onPress={() => setSelectedCategoryId('all')}
              >
                <Text
                  style={[
                    styles.chipText,
                    {
                      color:
                        selectedCategoryId === 'all'
                          ? colors.onPrimary
                          : colors.textSecondary,
                    },
                  ]}
                >
                  All Categories
                </Text>
              </TouchableOpacity>
              {allCategories.map((cat) => {
                const active = selectedCategoryId === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: active
                          ? colors.primary
                          : colors.surface,
                        borderColor: active ? colors.primary : colors.border,
                      },
                    ]}
                    onPress={() => setSelectedCategoryId(cat.id)}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        {
                          color: active
                            ? colors.onPrimary
                            : colors.textSecondary,
                        },
                      ]}
                    >
                      {cat.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Sort & Bookmarks Bar */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.sortRow}
            >
              <TouchableOpacity
                style={[
                  styles.sortPill,
                  {
                    backgroundColor: onlyBookmarked
                      ? colors.accentSoft
                      : colors.surface,
                    borderColor: onlyBookmarked ? colors.accent : colors.border,
                  },
                ]}
                onPress={() => setOnlyBookmarked(!onlyBookmarked)}
              >
                <Ionicons
                  name={onlyBookmarked ? 'bookmark' : 'bookmark-outline'}
                  size={14}
                  color={onlyBookmarked ? colors.accent : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.sortText,
                    {
                      color: onlyBookmarked
                        ? colors.textPrimary
                        : colors.textSecondary,
                    },
                  ]}
                >
                  Saved ({bookmarkedTopicIds.length})
                </Text>
              </TouchableOpacity>

              {SORT_OPTIONS.map((opt) => {
                const active = sortBy === opt.key;
                return (
                  <TouchableOpacity
                    key={opt.key}
                    style={[
                      styles.sortPill,
                      {
                        backgroundColor: active
                          ? colors.primarySoft
                          : colors.surface,
                        borderColor: active ? colors.primary : colors.border,
                      },
                    ]}
                    onPress={() => setSortBy(opt.key)}
                  >
                    <Text
                      style={[
                        styles.sortText,
                        {
                          color: active
                            ? colors.primary
                            : colors.textSecondary,
                        },
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Filtered Topics List */}
            <View style={styles.listSection}>
              {filteredTopics.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons
                    name={onlyBookmarked ? 'bookmark-outline' : 'search-outline'}
                    size={44}
                    color={colors.textMuted}
                  />
                  <Text
                    style={[styles.emptyTitle, { color: colors.textPrimary }]}
                  >
                    {onlyBookmarked
                      ? 'No bookmarked topics yet'
                      : 'No matching topics found'}
                  </Text>
                  <Text
                    style={[styles.emptySub, { color: colors.textSecondary }]}
                  >
                    {onlyBookmarked
                      ? 'Tap the bookmark icon on any topic to save it for quick review.'
                      : 'Try adjusting your search keywords, category filter, or sort options.'}
                  </Text>
                  <TouchableOpacity
                    style={[
                      styles.resetButton,
                      { backgroundColor: colors.primary },
                    ]}
                    onPress={clearFilters}
                  >
                    <Text
                      style={[
                        styles.resetButtonText,
                        { color: colors.onPrimary },
                      ]}
                    >
                      Reset Filters
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                filteredTopics.map((topic) => (
                  <TopicListCard
                    key={topic.id}
                    topic={topic}
                    isCompleted={completedTopicIds.includes(topic.id)}
                    isBookmarked={bookmarkedTopicIds.includes(topic.id)}
                    onToggleBookmark={() => toggleBookmark(topic.id)}
                    onPress={() => router.push(`/culture/${topic.id}`)}
                  />
                ))
              )}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  headerText: {
    flex: 1,
    paddingRight: Spacing.md,
  },
  title: {
    ...Typography.h1,
  },
  subtitle: {
    ...Typography.bodySmall,
    marginTop: 2,
  },
  searchBox: {
    marginHorizontal: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },
  segmentBar: {
    marginHorizontal: Spacing.xl,
    marginTop: Spacing.md,
    flexDirection: 'row',
    borderRadius: Radii.md,
    padding: 4,
    borderWidth: 1,
    gap: 4,
  },
  segmentItem: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: Radii.sm,
    alignItems: 'center',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: Spacing.xl,
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h2,
  },
  resetLink: {
    fontSize: 13,
    fontWeight: '700',
  },
  horizontalList: {
    paddingHorizontal: Spacing.xl,
    gap: 14,
  },
  chipRow: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  sortRow: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    gap: Spacing.sm,
    alignItems: 'center',
  },
  sortPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.sm,
    borderWidth: 1,
  },
  sortText: {
    fontSize: 12,
    fontWeight: '700',
  },
  listSection: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    gap: Spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 44,
    paddingHorizontal: Spacing.lg,
  },
  emptyTitle: {
    ...Typography.h3,
    marginTop: Spacing.md,
  },
  emptySub: {
    ...Typography.bodySmall,
    marginTop: 4,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  resetButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: Radii.md,
  },
  resetButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
});
