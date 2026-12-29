import { DAILY_CHALLENGES, QUIZ_QUESTIONS } from '../data';
import type { DailyChallengeItem, QuizQuestion } from '../types';

export const challengeService = {
  getAllChallenges(): DailyChallengeItem[] {
    return DAILY_CHALLENGES;
  },

  getTodayDateKey(): string {
    return new Date().toISOString().slice(0, 10);
  },

  getChallengeKey(challenge: DailyChallengeItem): string {
    if (
      challenge.type === 'daily_quiz' ||
      challenge.type === 'daily_question'
    ) {
      return `${challenge.id}:${this.getTodayDateKey()}`;
    }
    return challenge.id;
  },

  getDailyQuestionKey(): string {
    return `daily-question:${this.getTodayDateKey()}`;
  },

  getDailyQuestion(): QuizQuestion {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const diffDays = Math.floor(
      (now.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)
    );
    const idx = diffDays % QUIZ_QUESTIONS.length;
    return QUIZ_QUESTIONS[idx];
  },

  isChallengeCompleted(
    challengeKey: string,
    completedChallengeIds: string[]
  ): boolean {
    return completedChallengeIds.includes(challengeKey);
  },
};
