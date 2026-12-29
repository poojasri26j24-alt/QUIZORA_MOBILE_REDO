import { APP_CONFIG } from '../constants';
import type { QuizScoreRecord, UserProgressState } from '../types';

/**
 * Repository abstraction for user progress persistence.
 * Starts with clean zeroed state so all displayed metrics reflect real user activity.
 */
export interface IProgressRepository {
  loadProgress(): UserProgressState;
  markTopicStudied(
    currentState: UserProgressState,
    topicId: string
  ): UserProgressState;
  saveQuizResult(
    currentState: UserProgressState,
    record: QuizScoreRecord,
    xpEarned: number
  ): UserProgressState;
  resetProgress(): UserProgressState;
}

const DEFAULT_STATE: UserProgressState = {
  xp: APP_CONFIG.initialXp,
  dailyXpEarned: 0,
  dailyGoalTargetXp: APP_CONFIG.dailyGoalTargetXp,
  streakDays: APP_CONFIG.initialStreakDays,
  completedTopicIds: [],
  lastStudiedTopicId: null,
  quizScores: {},
};

class InMemoryProgressRepository implements IProgressRepository {
  private state: UserProgressState = { ...DEFAULT_STATE };

  loadProgress(): UserProgressState {
    return {
      ...this.state,
      completedTopicIds: [...this.state.completedTopicIds],
      quizScores: { ...this.state.quizScores },
    };
  }

  markTopicStudied(
    currentState: UserProgressState,
    topicId: string
  ): UserProgressState {
    this.state = {
      ...currentState,
      lastStudiedTopicId: topicId,
    };
    return this.loadProgress();
  }

  saveQuizResult(
    currentState: UserProgressState,
    record: QuizScoreRecord,
    xpEarned: number
  ): UserProgressState {
    const existing = currentState.quizScores[record.topicId];
    const bestRecord =
      !existing || record.score > existing.score ? record : existing;

    const nextCompleted = currentState.completedTopicIds.includes(record.topicId)
      ? currentState.completedTopicIds
      : [...currentState.completedTopicIds, record.topicId];

    const nextStreak =
      currentState.streakDays === 0 && xpEarned > 0
        ? 1
        : currentState.streakDays;

    this.state = {
      ...currentState,
      xp: currentState.xp + xpEarned,
      dailyXpEarned: currentState.dailyXpEarned + xpEarned,
      streakDays: nextStreak,
      completedTopicIds: nextCompleted,
      lastStudiedTopicId: record.topicId,
      quizScores: {
        ...currentState.quizScores,
        [record.topicId]: bestRecord,
      },
    };

    return this.loadProgress();
  }

  resetProgress(): UserProgressState {
    this.state = {
      ...DEFAULT_STATE,
      completedTopicIds: [],
      quizScores: {},
    };
    return this.loadProgress();
  }
}

export const progressRepository: IProgressRepository =
  new InMemoryProgressRepository();
