import { CULTURE_TOPICS, DAILY_SPOTLIGHT } from '../data';
import { filterTopics } from '../utils';
import type { CultureTopic, RegionKey, UserProgressState } from '../types';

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

  getDailySpotlight() {
    return DAILY_SPOTLIGHT;
  },
};
