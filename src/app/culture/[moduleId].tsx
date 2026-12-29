import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { CultureDetailScreen } from '../../screens/CultureDetailScreen';

export default function CultureDetailRoute() {
  const { moduleId } = useLocalSearchParams<{ moduleId?: string }>();
  return <CultureDetailScreen moduleId={moduleId ?? 'indian-heritage'} />;
}
