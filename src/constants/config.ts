import type { RegionKey } from '../types';

export const REGIONS: ('All' | RegionKey)[] = [
  'All',
  'Asia',
  'Europe',
  'Americas',
  'Africa',
];

export const APP_CONFIG = {
  appName: 'QUIZORA',
  tagline: 'CULTURAL LEARNING STUDIO',
  heroTagline: 'Explore Culture. Learn. Play.',
  passingAccuracyPercent: 70,
  dailyGoalTargetXp: 150,
  initialXp: 0,
  initialStreakDays: 0,
} as const;

export const RANK_THRESHOLDS = [
  { minXp: 500, label: 'Cultural Ambassador' },
  { minXp: 300, label: 'Heritage Explorer' },
  { minXp: 0, label: 'Curious Traveler' },
] as const;
