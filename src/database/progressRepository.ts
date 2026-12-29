import AsyncStorage from '@react-native-async-storage/async-storage';
import { APP_CONFIG } from '../constants';
import type {
  AppSettings,
  QuizHistoryEntry,
  QuizScoreRecord,
  UserProfileInfo,
  UserProgressState,
} from '../types';

const STORAGE_KEY = '@quizora/user_progress_v1';

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function computeNextStreak(
  currentStreak: number,
  lastActiveDate: string | null
): { streakDays: number; lastActiveDate: string } {
  const today = getTodayKey();
  if (lastActiveDate === today) {
    return {
      streakDays: currentStreak > 0 ? currentStreak : 1,
      lastActiveDate: today,
    };
  }
  if (lastActiveDate === getYesterdayKey()) {
    return {
      streakDays: currentStreak + 1,
      lastActiveDate: today,
    };
  }
  return {
    streakDays: 1,
    lastActiveDate: today,
  };
}

export interface IProgressRepository {
  loadProgress(): UserProgressState;
  hydrateProgress(): Promise<UserProgressState>;
  updateProfile(
    currentState: UserProgressState,
    profile: UserProfileInfo
  ): UserProgressState;
  updateSettings(
    currentState: UserProgressState,
    partial: Partial<AppSettings>
  ): UserProgressState;
  clearBookmarks(currentState: UserProgressState): UserProgressState;
  markTopicStudied(
    currentState: UserProgressState,
    topicId: string
  ): UserProgressState;
  toggleBookmark(
    currentState: UserProgressState,
    topicId: string
  ): UserProgressState;
  toggleTopicCompleted(
    currentState: UserProgressState,
    topicId: string
  ): UserProgressState;
  completeChallenge(
    currentState: UserProgressState,
    challengeKey: string,
    xpEarned: number,
    historyEntry?: QuizHistoryEntry
  ): UserProgressState;
  saveQuizResult(
    currentState: UserProgressState,
    record: QuizScoreRecord,
    xpEarned: number,
    historyEntry?: QuizHistoryEntry
  ): UserProgressState;
  resetProgress(): UserProgressState;
}

const DEFAULT_PROFILE: UserProfileInfo = {
  name: 'Quizora Explorer',
  bio: 'Curious learner of world cultures',
  avatar: '🧭',
};

const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: true,
  notificationsEnabled: true,
};

const DEFAULT_STATE: UserProgressState = {
  profile: DEFAULT_PROFILE,
  settings: DEFAULT_SETTINGS,
  xp: APP_CONFIG.initialXp,
  dailyXpEarned: 0,
  dailyGoalTargetXp: APP_CONFIG.dailyGoalTargetXp,
  streakDays: APP_CONFIG.initialStreakDays,
  lastActiveDate: null,
  completedTopicIds: [],
  completedChallengeIds: [],
  bookmarkedTopicIds: [],
  recentTopicIds: [],
  lastStudiedTopicId: null,
  quizScores: {},
  quizHistory: [],
};

class PersistentProgressRepository implements IProgressRepository {
  private state: UserProgressState = { ...DEFAULT_STATE };

  private persistAsync(nextState: UserProgressState) {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextState)).catch(
      () => undefined
    );
  }

  loadProgress(): UserProgressState {
    return {
      ...this.state,
      completedTopicIds: [...this.state.completedTopicIds],
      completedChallengeIds: [...this.state.completedChallengeIds],
      bookmarkedTopicIds: [...this.state.bookmarkedTopicIds],
      recentTopicIds: [...this.state.recentTopicIds],
      quizScores: { ...this.state.quizScores },
      quizHistory: [...this.state.quizHistory],
    };
  }

  async hydrateProgress(): Promise<UserProgressState> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (!raw) return this.loadProgress();
      const parsed = JSON.parse(raw) as Partial<UserProgressState>;
      this.state = {
        ...DEFAULT_STATE,
        ...parsed,
        profile: parsed.profile
          ? { ...DEFAULT_PROFILE, ...parsed.profile }
          : DEFAULT_PROFILE,
        settings: parsed.settings
          ? { ...DEFAULT_SETTINGS, ...parsed.settings }
          : DEFAULT_SETTINGS,
        completedTopicIds: Array.isArray(parsed.completedTopicIds)
          ? parsed.completedTopicIds
          : [],
        completedChallengeIds: Array.isArray(parsed.completedChallengeIds)
          ? parsed.completedChallengeIds
          : [],
        bookmarkedTopicIds: Array.isArray(parsed.bookmarkedTopicIds)
          ? parsed.bookmarkedTopicIds
          : [],
        recentTopicIds: Array.isArray(parsed.recentTopicIds)
          ? parsed.recentTopicIds
          : [],
        quizScores: parsed.quizScores ?? {},
        quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      };
    } catch {
      // Keep default state if storage is unreadable
    }
    return this.loadProgress();
  }

  updateProfile(
    currentState: UserProgressState,
    profile: UserProfileInfo
  ): UserProgressState {
    this.state = {
      ...currentState,
      profile: {
        name: profile.name.trim() || DEFAULT_PROFILE.name,
        bio: profile.bio.trim() || DEFAULT_PROFILE.bio,
        avatar: profile.avatar || DEFAULT_PROFILE.avatar,
      },
    };
    this.persistAsync(this.state);
    return this.loadProgress();
  }

  updateSettings(
    currentState: UserProgressState,
    partial: Partial<AppSettings>
  ): UserProgressState {
    this.state = {
      ...currentState,
      settings: {
        ...currentState.settings,
        ...partial,
      },
    };
    this.persistAsync(this.state);
    return this.loadProgress();
  }

  clearBookmarks(currentState: UserProgressState): UserProgressState {
    this.state = {
      ...currentState,
      bookmarkedTopicIds: [],
    };
    this.persistAsync(this.state);
    return this.loadProgress();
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
    this.persistAsync(this.state);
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
    this.persistAsync(this.state);
    return this.loadProgress();
  }

  toggleTopicCompleted(
    currentState: UserProgressState,
    topicId: string
  ): UserProgressState {
    const exists = currentState.completedTopicIds.includes(topicId);
    const nextCompleted = exists
      ? currentState.completedTopicIds.filter((id) => id !== topicId)
      : [...currentState.completedTopicIds, topicId];

    this.state = {
      ...currentState,
      completedTopicIds: nextCompleted,
    };
    this.persistAsync(this.state);
    return this.loadProgress();
  }

  completeChallenge(
    currentState: UserProgressState,
    challengeKey: string,
    xpEarned: number,
    historyEntry?: QuizHistoryEntry
  ): UserProgressState {
    const alreadyClaimed =
      currentState.completedChallengeIds.includes(challengeKey);
    const safeXp = alreadyClaimed ? 0 : Math.max(0, xpEarned);

    const streak =
      safeXp > 0
        ? computeNextStreak(
            currentState.streakDays,
            currentState.lastActiveDate
          )
        : {
            streakDays: currentState.streakDays,
            lastActiveDate: currentState.lastActiveDate,
          };

    const nextHistory = historyEntry
      ? [historyEntry, ...currentState.quizHistory].slice(0, 50)
      : currentState.quizHistory;

    const nextChallenges = alreadyClaimed
      ? currentState.completedChallengeIds
      : [...currentState.completedChallengeIds, challengeKey];

    this.state = {
      ...currentState,
      xp: currentState.xp + safeXp,
      dailyXpEarned: currentState.dailyXpEarned + safeXp,
      streakDays: streak.streakDays,
      lastActiveDate: streak.lastActiveDate,
      completedChallengeIds: nextChallenges,
      quizHistory: nextHistory,
    };
    this.persistAsync(this.state);
    return this.loadProgress();
  }

  saveQuizResult(
    currentState: UserProgressState,
    record: QuizScoreRecord,
    xpEarned: number,
    historyEntry?: QuizHistoryEntry
  ): UserProgressState {
    const existing = currentState.quizScores[record.topicId];
    const bestRecord =
      !existing || record.score > existing.score ? record : existing;

    const nextCompleted = currentState.completedTopicIds.includes(record.topicId)
      ? currentState.completedTopicIds
      : [...currentState.completedTopicIds, record.topicId];

    const streak =
      xpEarned > 0
        ? computeNextStreak(
            currentState.streakDays,
            currentState.lastActiveDate
          )
        : {
            streakDays: currentState.streakDays,
            lastActiveDate: currentState.lastActiveDate,
          };

    const nextRecents = [
      record.topicId,
      ...currentState.recentTopicIds.filter((id) => id !== record.topicId),
    ].slice(0, 10);

    const nextHistory = historyEntry
      ? [historyEntry, ...currentState.quizHistory].slice(0, 50)
      : currentState.quizHistory;

    this.state = {
      ...currentState,
      xp: currentState.xp + xpEarned,
      dailyXpEarned: currentState.dailyXpEarned + xpEarned,
      streakDays: streak.streakDays,
      lastActiveDate: streak.lastActiveDate,
      completedTopicIds: nextCompleted,
      recentTopicIds: nextRecents,
      lastStudiedTopicId: record.topicId,
      quizScores: {
        ...currentState.quizScores,
        [record.topicId]: bestRecord,
      },
      quizHistory: nextHistory,
    };
    this.persistAsync(this.state);
    return this.loadProgress();
  }

  resetProgress(): UserProgressState {
    this.state = {
      ...DEFAULT_STATE,
      completedTopicIds: [],
      completedChallengeIds: [],
      bookmarkedTopicIds: [],
      recentTopicIds: [],
      quizScores: {},
      quizHistory: [],
    };
    this.persistAsync(this.state);
    return this.loadProgress();
  }
}

export const progressRepository: IProgressRepository =
  new PersistentProgressRepository();
