import React, { createContext, useContext, useState } from 'react';
import { progressRepository } from '../database';
import { calculateAccuracy } from '../utils';
import type { UserProgressState } from '../types';

interface ProgressStoreValue extends UserProgressState {
  markTopicStudied: (topicId: string) => void;
  toggleBookmark: (topicId: string) => void;
  recordQuizCompletion: (
    topicId: string,
    score: number,
    total: number,
    xpEarned: number
  ) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressStoreValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserProgressState>(() =>
    progressRepository.loadProgress()
  );

  const markTopicStudied = (topicId: string) => {
    setState((prev) => progressRepository.markTopicStudied(prev, topicId));
  };

  const toggleBookmark = (topicId: string) => {
    setState((prev) => progressRepository.toggleBookmark(prev, topicId));
  };

  const recordQuizCompletion = (
    topicId: string,
    score: number,
    total: number,
    xpEarned: number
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
        xpEarned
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
        markTopicStudied,
        toggleBookmark,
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
