import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { QuizPlayScreen } from '../../screens/QuizPlayScreen';

export default function QuizPlayRoute() {
  const { moduleId } = useLocalSearchParams<{ moduleId?: string }>();
  return <QuizPlayScreen moduleId={moduleId ?? 'indian-heritage'} />;
}
