import { BADGE_DEFINITIONS, CULTURE_TOPICS, QUIZ_QUESTIONS } from '../data';
import {
  calculateAccuracy,
  calculateQuizXp,
  shuffleQuestionOptions,
  shuffleQuestions,
} from '../utils';
import type {
  BadgeDefinition,
  QuizDifficultyFilter,
  QuizQuestion,
  QuizResultSummary,
  UserProgressState,
} from '../types';

export interface QuizFilterParams {
  categoryId?: string;
  topicId?: string;
  difficulty?: QuizDifficultyFilter;
  limit?: number;
}

export const quizService = {
  getQuestionsByTopicId(topicId: string): QuizQuestion[] {
    return QUIZ_QUESTIONS.filter((q) => q.topicId === topicId);
  },

  getFilteredQuestions({
    categoryId = 'all',
    topicId = 'all',
    difficulty = 'All',
    limit,
  }: QuizFilterParams): QuizQuestion[] {
    const allowedTopicIds =
      topicId !== 'all'
        ? new Set([topicId])
        : categoryId !== 'all'
          ? new Set(
              CULTURE_TOPICS.filter((t) => t.categoryId === categoryId).map(
                (t) => t.id
              )
            )
          : null;

    const matching = QUIZ_QUESTIONS.filter((q) => {
      if (allowedTopicIds && !allowedTopicIds.has(q.topicId)) {
        return false;
      }
      if (difficulty !== 'All' && q.difficulty !== difficulty) {
        return false;
      }
      return true;
    });

    const ordered = shuffleQuestions(matching);
    const sliced = limit && limit > 0 ? ordered.slice(0, limit) : ordered;
    return sliced.map(shuffleQuestionOptions);
  },

  getAvailableQuestionCount(params: QuizFilterParams): number {
    return this.getFilteredQuestions({ ...params, limit: undefined }).length;
  },

  evaluateAnswer(question: QuizQuestion, selectedIndex: number): boolean {
    return question.correctIndex === selectedIndex;
  },

  buildQuizResult(
    topicId: string,
    score: number,
    total: number,
    maxTopicXp: number
  ): QuizResultSummary {
    return {
      topicId,
      score,
      total,
      accuracy: calculateAccuracy(score, total),
      xpEarned: calculateQuizXp(score, total, maxTopicXp),
    };
  },

  evaluateBadges(
    progress: UserProgressState
  ): (BadgeDefinition & { unlocked: boolean })[] {
    return BADGE_DEFINITIONS.map((badge) => {
      let unlocked = false;
      if (badge.requirementType === 'completed_count') {
        unlocked = progress.completedTopicIds.length >= badge.threshold;
      } else if (badge.requirementType === 'challenges_count') {
        unlocked = progress.completedChallengeIds.length >= badge.threshold;
      } else if (badge.requirementType === 'streak_days') {
        unlocked = progress.streakDays >= badge.threshold;
      } else if (badge.requirementType === 'xp') {
        unlocked = progress.xp >= badge.threshold;
      }
      return { ...badge, unlocked };
    });
  },
};
