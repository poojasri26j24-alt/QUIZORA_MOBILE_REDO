import { useMemo, useState } from 'react';
import { categoryService, topicService } from '../services';
import { useProgressStore } from '../stores';
import type { TopicSortOption } from '../types';

export function useTopicSearch() {
  const { bookmarkedTopicIds, recentTopicIds } = useProgressStore();
  const [query, setQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<'all' | string>(
    'all'
  );
  const [sortBy, setSortBy] = useState<TopicSortOption>('popular');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const filteredTopics = useMemo(
    () =>
      topicService.searchAndSortTopics({
        query,
        categoryId: selectedCategoryId,
        sortBy,
        onlyBookmarked,
        bookmarkedTopicIds,
      }),
    [query, selectedCategoryId, sortBy, onlyBookmarked, bookmarkedTopicIds]
  );

  const filteredCategories = useMemo(
    () => categoryService.searchCategories(query),
    [query]
  );

  const popularTopics = useMemo(() => topicService.getPopularTopics(5), []);
  const recentTopics = useMemo(
    () => topicService.getRecentTopics(recentTopicIds),
    [recentTopicIds]
  );

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCategoryId !== 'all' ||
    onlyBookmarked;

  const clearFilters = () => {
    setQuery('');
    setSelectedCategoryId('all');
    setOnlyBookmarked(false);
    setSortBy('popular');
  };

  return {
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
  };
}
