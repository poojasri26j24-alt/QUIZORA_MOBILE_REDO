import React, { createContext, useContext, useEffect, useState } from 'react';
import { progressRepository } from '../database';
import { calculateAccuracy } from '../utils';
import type {
  AppSettings,
  QuizHistoryEntry,
  UserProfileInfo,
  UserProgressState,
} from '../types';

interface ProgressStoreValue extends UserProgressState {
  updateProfile: (profile: UserProfileInfo) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  clearBookmarks: () => void;
  markTopicStudied: (topicId: string) => void;
  toggleBookmark: (topicId: string) => void;
  toggleTopicCompleted: (topicId: string) => void;
  completeChallenge: (
    challengeKey: string,
    xpEarned: number,
    historyEntry?: QuizHistoryEntry
  ) => void;
  recordQuizCompletion: (
    topicId: string,
    score: number,
    total: number,
    xpEarned: number,
    historyEntry?: QuizHistoryEntry
  ) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressStoreValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserProgressState>(() =>
    progressRepository.loadProgress()
  );

  useEffect(() => {
    let mounted = true;
    progressRepository.hydrateProgress().then((hydrated) => {
      if (mounted) {
        setState(hydrated);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const updateProfile = (profile: UserProfileInfo) => {
    setState((prev) => progressRepository.updateProfile(prev, profile));
  };

  const updateSettings = (partial: Partial<AppSettings>) => {
    setState((prev) => progressRepository.updateSettings(prev, partial));
  };

  const clearBookmarks = () => {
    setState((prev) => progressRepository.clearBookmarks(prev));
  };

  const markTopicStudied = (topicId: string) => {
    setState((prev) => progressRepository.markTopicStudied(prev, topicId));
  };

  const toggleBookmark = (topicId: string) => {
    setState((prev) => progressRepository.toggleBookmark(prev, topicId));
  };

  const toggleTopicCompleted = (topicId: string) => {
    setState((prev) => progressRepository.toggleTopicCompleted(prev, topicId));
  };

  const completeChallenge = (
    challengeKey: string,
    xpEarned: number,
    historyEntry?: QuizHistoryEntry
  ) => {
    setState((prev) =>
      progressRepository.completeChallenge(
        prev,
        challengeKey,
        xpEarned,
        historyEntry
      )
    );
  };

  const recordQuizCompletion = (
    topicId: string,
    score: number,
    total: number,
    xpEarned: number,
    historyEntry?: QuizHistoryEntry
  ) => {
    setState((prev) =>
      progressRepository.saveQuizResult(
        prev,
        {
          topicId,
          score,
          total,
          accuracy: calculateAccuracy(score, total),
          completedAt: new Date().toISOString(),
        },
        xpEarned,
        historyEntry
      )
    );
  };

  const resetProgress = () => {
    setState(progressRepository.resetProgress());
  };

  return (
    <ProgressContext.Provider
      value={{
        ...state,
        updateProfile,
        updateSettings,
        clearBookmarks,
        markTopicStudied,
        toggleBookmark,
        toggleTopicCompleted,
        completeChallenge,
        recordQuizCompletion,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgressStore(): ProgressStoreValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgressStore must be used within a ProgressProvider');
  }
  return ctx;
}
