import React, { createContext, useContext, useState } from 'react';

interface ProgressContextValue {
  xp: number;
  streakDays: number;
  completedModuleIds: string[];
  quizScores: Record<string, { score: number; total: number }>;
  recordQuizCompletion: (moduleId: string, score: number, total: number, xpEarned: number) => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [xp, setXp] = useState<number>(240);
  const [streakDays] = useState<number>(3);
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>(['indian-heritage']);
  const [quizScores, setQuizScores] = useState<Record<string, { score: number; total: number }>>({
    'indian-heritage': { score: 3, total: 3 },
  });

  const recordQuizCompletion = (
    moduleId: string,
    score: number,
    total: number,
    xpEarned: number
  ) => {
    setXp((prev) => prev + xpEarned);
    setCompletedModuleIds((prev) => (prev.includes(moduleId) ? prev : [...prev, moduleId]));
    setQuizScores((prev) => {
      const existing = prev[moduleId];
      if (!existing || score > existing.score) {
        return { ...prev, [moduleId]: { score, total } };
      }
      return prev;
    });
  };

  return (
    <ProgressContext.Provider
      value={{
        xp,
        streakDays,
        completedModuleIds,
        quizScores,
        recordQuizCompletion,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}
