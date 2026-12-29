import { APP_CONFIG } from '../constants';
import type { QuizScoreRecord, UserProgressState } from '../types';

/**
 * Repository abstraction for user progress persistence.
 * Backed by an in-memory store in Phase 2, ready for SQLite / AsyncStorage integration.
 */
export interface IProgressRepository {
  loadProgress(): UserProgressState;
  saveQuizResult(
    currentState: UserProgressState,
    record: QuizScoreRecord,
    xpEarned: number
  ): UserProgressState;
  resetProgress(): UserProgressState;
}

const DEFAULT_STATE: UserProgressState = {
  xp: APP_CONFIG.initialXp,
  streakDays: APP_CONFIG.initialStreakDays,
  completedTopicIds: ['indian-heritage'],
  quizScores: {
    'indian-heritage': {
      topicId: 'indian-heritage',
      score: 3,
      total: 3,
      accuracy: 100,
      completedAt: new Date().toISOString(),
    },
  },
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

    this.state = {
      ...currentState,
      xp: currentState.xp + xpEarned,
      completedTopicIds: nextCompleted,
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
      completedTopicIds: [...DEFAULT_STATE.completedTopicIds],
      quizScores: { ...DEFAULT_STATE.quizScores },
    };
    return this.loadProgress();
  }
}

export const progressRepository: IProgressRepository =
  new InMemoryProgressRepository();
