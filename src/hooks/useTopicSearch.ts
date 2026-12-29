import { useMemo, useState } from 'react';
import { topicService } from '../services';
import type { RegionKey } from '../types';

export function useTopicSearch(initialRegion: 'All' | RegionKey = 'All') {
  const [selectedRegion, setSelectedRegion] = useState<'All' | RegionKey>(
    initialRegion
  );
  const [query, setQuery] = useState('');

  const filteredTopics = useMemo(
    () => topicService.searchTopics(selectedRegion, query),
    [selectedRegion, query]
  );

  return {
    selectedRegion,
    setSelectedRegion,
    query,
    setQuery,
    filteredTopics,
  };
}
