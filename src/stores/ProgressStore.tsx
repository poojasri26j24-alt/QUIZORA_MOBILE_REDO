import React, { createContext, useContext, useState } from 'react';
import { progressRepository } from '../database';
import { calculateAccuracy } from '../utils';
import type { UserProgressState } from '../types';

interface ProgressStoreValue extends UserProgressState {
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
