import { BADGE_DEFINITIONS, QUIZ_QUESTIONS } from '../data';
import { calculateAccuracy, calculateQuizXp } from '../utils';
import type {
  BadgeDefinition,
  QuizQuestion,
  QuizResultSummary,
  UserProgressState,
} from '../types';

export const quizService = {
  getQuestionsByTopicId(topicId: string): QuizQuestion[] {
    return QUIZ_QUESTIONS.filter((q) => q.topicId === topicId);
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
      } else if (badge.requirementType === 'streak_days') {
        unlocked = progress.streakDays >= badge.threshold;
      } else if (badge.requirementType === 'xp') {
        unlocked = progress.xp >= badge.threshold;
      }
      return { ...badge, unlocked };
    });
  },
};
