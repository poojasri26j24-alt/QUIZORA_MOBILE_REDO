import { CULTURE_TOPICS, DAILY_SPOTLIGHT } from '../data';
import { filterTopics, sortTopics } from '../utils';
import type {
  CultureTopic,
  RegionKey,
  TopicSortOption,
  UserProgressState,
} from '../types';

export interface TopicSearchParams {
  query: string;
  categoryId: 'all' | string;
  sortBy: TopicSortOption;
  onlyBookmarked: boolean;
  bookmarkedTopicIds: string[];
}

export const topicService = {
  getAllTopics(): CultureTopic[] {
    return CULTURE_TOPICS;
  },

  getTopicById(topicId: string): CultureTopic {
    return (
      CULTURE_TOPICS.find((topic) => topic.id === topicId) ?? CULTURE_TOPICS[0]
    );
  },

  getRelatedTopics(topicId: string): CultureTopic[] {
    const current = this.getTopicById(topicId);
    return current.relatedTopicIds
      .map((id) => CULTURE_TOPICS.find((t) => t.id === id))
      .filter((t): t is CultureTopic => Boolean(t));
  },

  getAdjacentTopics(topicId: string): {
    previousTopic: CultureTopic | null;
    nextTopic: CultureTopic | null;
  } {
    const idx = CULTURE_TOPICS.findIndex((t) => t.id === topicId);
    if (idx === -1) {
      return { previousTopic: null, nextTopic: null };
    }
    return {
      previousTopic: idx > 0 ? CULTURE_TOPICS[idx - 1] : null,
      nextTopic:
        idx + 1 < CULTURE_TOPICS.length ? CULTURE_TOPICS[idx + 1] : null,
    };
  },

  getPopularTopics(limit = 5): CultureTopic[] {
    return sortTopics(CULTURE_TOPICS, 'popular').slice(0, limit);
  },

  getRecentTopics(recentTopicIds: string[]): CultureTopic[] {
    return recentTopicIds
      .map((id) => CULTURE_TOPICS.find((t) => t.id === id))
      .filter((t): t is CultureTopic => Boolean(t));
  },

  getContinueLearningTopic(progress: UserProgressState): CultureTopic {
    if (progress.lastStudiedTopicId) {
      return this.getTopicById(progress.lastStudiedTopicId);
    }
    const nextUncompleted = CULTURE_TOPICS.find(
      (topic) => !progress.completedTopicIds.includes(topic.id)
    );
    return nextUncompleted ?? CULTURE_TOPICS[0];
  },

  getRecommendedQuizzes(
    progress: UserProgressState,
    limit = 3
  ): CultureTopic[] {
    const sorted = [...CULTURE_TOPICS].sort((a, b) => {
      const aDone = progress.completedTopicIds.includes(a.id) ? 1 : 0;
      const bDone = progress.completedTopicIds.includes(b.id) ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;
      const aAcc = progress.quizScores[a.id]?.accuracy ?? 0;
      const bAcc = progress.quizScores[b.id]?.accuracy ?? 0;
      return aAcc - bAcc;
    });
    return sorted.slice(0, limit);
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

  searchAndSortTopics({
    query,
    categoryId,
    sortBy,
    onlyBookmarked,
    bookmarkedTopicIds,
  }: TopicSearchParams): CultureTopic[] {
    const q = query.trim().toLowerCase();
    const filtered = CULTURE_TOPICS.filter((topic) => {
      if (categoryId !== 'all' && topic.categoryId !== categoryId) {
        return false;
      }
      if (onlyBookmarked && !bookmarkedTopicIds.includes(topic.id)) {
        return false;
      }
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.region.toLowerCase().includes(q) ||
        topic.introduction.toLowerCase().includes(q)
      );
    });

    return sortTopics(filtered, sortBy);
  },

  getDailySpotlight() {
    return DAILY_SPOTLIGHT;
  },
};
