import { APP_CONFIG } from '../constants';
import type { QuizScoreRecord, UserProgressState } from '../types';

export interface IProgressRepository {
  loadProgress(): UserProgressState;
  markTopicStudied(
    currentState: UserProgressState,
    topicId: string
  ): UserProgressState;
  toggleBookmark(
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
  bookmarkedTopicIds: [],
  recentTopicIds: [],
  lastStudiedTopicId: null,
  quizScores: {},
};

class InMemoryProgressRepository implements IProgressRepository {
  private state: UserProgressState = { ...DEFAULT_STATE };

  loadProgress(): UserProgressState {
    return {
      ...this.state,
      completedTopicIds: [...this.state.completedTopicIds],
      bookmarkedTopicIds: [...this.state.bookmarkedTopicIds],
      recentTopicIds: [...this.state.recentTopicIds],
      quizScores: { ...this.state.quizScores },
    };
  }

  markTopicStudied(
    currentState: UserProgressState,
    topicId: string
  ): UserProgressState {
    const nextRecents = [
      topicId,
      ...currentState.recentTopicIds.filter((id) => id !== topicId),
    ].slice(0, 10);

    this.state = {
      ...currentState,
      lastStudiedTopicId: topicId,
      recentTopicIds: nextRecents,
    };
    return this.loadProgress();
  }

  toggleBookmark(
    currentState: UserProgressState,
    topicId: string
  ): UserProgressState {
    const exists = currentState.bookmarkedTopicIds.includes(topicId);
    const nextBookmarks = exists
      ? currentState.bookmarkedTopicIds.filter((id) => id !== topicId)
      : [...currentState.bookmarkedTopicIds, topicId];

    this.state = {
      ...currentState,
      bookmarkedTopicIds: nextBookmarks,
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

    const nextRecents = [
      record.topicId,
      ...currentState.recentTopicIds.filter((id) => id !== record.topicId),
    ].slice(0, 10);

    this.state = {
      ...currentState,
      xp: currentState.xp + xpEarned,
      dailyXpEarned: currentState.dailyXpEarned + xpEarned,
      streakDays: nextStreak,
      completedTopicIds: nextCompleted,
      recentTopicIds: nextRecents,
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
      bookmarkedTopicIds: [],
      recentTopicIds: [],
      quizScores: {},
    };
    return this.loadProgress();
  }
}

export const progressRepository: IProgressRepository =
  new InMemoryProgressRepository();
