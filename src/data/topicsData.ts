import type { CultureTopic } from '../types';
import { INDIAN_TOPICS } from './topics/indianTopics';
import { WORLD_TOPICS } from './topics/worldTopics';

/**
 * Combined topic catalog. Add new topic modules under src/data/topics/
 * and register them here without touching any UI screens.
 */
export const CULTURE_TOPICS: CultureTopic[] = [
  ...INDIAN_TOPICS,
  ...WORLD_TOPICS,
];

export const DAILY_SPOTLIGHT = {
  tag: 'DAILY CULTURAL SPOTLIGHT',
  title: 'Kintsugi: Beauty in Resilience',
  summary:
    'Discover how 15th-century Japanese artisans turned repaired ceramics into treasured works of art using gold lacquer.',
  moduleId: 'japanese-traditions',
};
