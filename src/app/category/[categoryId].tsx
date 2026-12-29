import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { CategoryTopicsScreen } from '../../screens/CategoryTopicsScreen';

export default function CategoryTopicsRoute() {
  const { categoryId } = useLocalSearchParams<{ categoryId?: string }>();
  return <CategoryTopicsScreen categoryId={categoryId ?? 'indian-culture'} />;
}
