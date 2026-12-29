import { CULTURE_TOPICS, DAILY_SPOTLIGHT } from '../data';
import { filterTopics } from '../utils';
import type { CultureTopic, RegionKey } from '../types';

export const topicService = {
  getAllTopics(): CultureTopic[] {
    return CULTURE_TOPICS;
  },

  getTopicById(topicId: string): CultureTopic {
    return (
      CULTURE_TOPICS.find((topic) => topic.id === topicId) ?? CULTURE_TOPICS[0]
    );
  },

  getFeaturedChallenges(limit = 3): CultureTopic[] {
    return CULTURE_TOPICS.slice(0, limit);
  },

  searchTopics(
    region: 'All' | RegionKey,
    searchQuery: string
  ): CultureTopic[] {
    return filterTopics(CULTURE_TOPICS, region, searchQuery);
  },

  getDailySpotlight() {
    return DAILY_SPOTLIGHT;
  },
};
