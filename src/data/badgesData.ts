import type { BadgeDefinition } from '../types';

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first-step',
    title: 'First Journey',
    description: 'Completed your first cultural topic or quiz',
    icon: 'compass',
    requirementType: 'completed_count',
    threshold: 1,
  },
  {
    id: 'challenge-starter',
    title: 'Challenge Champion',
    description: 'Completed a Daily or Timed Challenge',
    icon: 'trophy',
    requirementType: 'challenges_count',
    threshold: 1,
  },
  {
    id: 'streak',
    title: '3-Day Streak',
    description: 'Learned culture 3 days in a row',
    icon: 'flame',
    requirementType: 'streak_days',
    threshold: 3,
  },
  {
    id: 'globetrotter',
    title: 'Globetrotter',
    description: 'Explore 3 or more world cultures',
    icon: 'earth',
    requirementType: 'completed_count',
    threshold: 3,
  },
];
