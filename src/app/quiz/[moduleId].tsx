import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { QuizPlayScreen } from '../../screens/QuizPlayScreen';
import type { QuizDifficultyFilter } from '../../types';

export default function QuizPlayRoute() {
  const { moduleId, categoryId, difficulty, count, timed, challengeKey } =
    useLocalSearchParams<{
      moduleId?: string;
      categoryId?: string;
      difficulty?: QuizDifficultyFilter;
      count?: string;
      timed?: string;
      challengeKey?: string;
    }>();

  const parsedCount = count ? Number(count) : undefined;

  return (
    <QuizPlayScreen
      moduleId={moduleId ?? 'indian-heritage'}
      categoryId={categoryId}
      difficulty={difficulty}
      count={
        parsedCount && !Number.isNaN(parsedCount) ? parsedCount : undefined
      }
      timerEnabled={timed === 'true'}
      challengeKey={challengeKey}
    />
  );
}
