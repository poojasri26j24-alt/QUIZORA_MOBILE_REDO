import type { CulturalCategory } from '../types';

/**
 * Expandable registry of QUIZORA cultural learning categories.
 * Add new categories here without modifying UI or service logic.
 */
export const CULTURAL_CATEGORIES: CulturalCategory[] = [
  {
    id: 'indian-culture',
    title: 'Indian Culture',
    description:
      'Explore philosophies, classical arts, and diverse regional traditions across India.',
    emoji: '🇮🇳',
    gradientColors: ['#D94E41', '#F5A623'],
    order: 1,
  },
  {
    id: 'tamil-culture',
    title: 'Tamil Culture',
    description:
      'Discover Sangam literature, classical temple architecture, music, and Tamil heritage.',
    emoji: '🪷',
    gradientColors: ['#9D174D', '#EC4899'],
    order: 2,
  },
  {
    id: 'world-culture',
    title: 'World Culture',
    description:
      'Journey through living customs, crafts, and daily wisdom from around the globe.',
    emoji: '🌍',
    gradientColors: ['#1E3A8A', '#0EA5E9'],
    order: 3,
  },
  {
    id: 'festivals-celebrations',
    title: 'Festivals and Celebrations',
    description:
      'Learn the stories, lights, and seasonal rituals behind beloved cultural festivals.',
    emoji: '🪔',
    gradientColors: ['#C2410C', '#F59E0B'],
    order: 4,
  },
  {
    id: 'traditional-art-dance',
    title: 'Traditional Art and Dance',
    description:
      'Experience classical dance forms, folk painting, weaving, and ceremonial crafts.',
    emoji: '🎭',
    gradientColors: ['#5B21B6', '#8B5CF6'],
    order: 5,
  },
  {
    id: 'historical-heritage',
    title: 'Historical Heritage',
    description:
      'Uncover ancient civilizations, trade routes, and enduring historical legacies.',
    emoji: '📜',
    gradientColors: ['#78350F', '#D97706'],
    order: 6,
  },
  {
    id: 'food-traditions',
    title: 'Food and Traditions',
    description:
      'Taste the history of spices, culinary rituals, tea ceremonies, and festive feasts.',
    emoji: '🍛',
    gradientColors: ['#B91C1C', '#F97316'],
    order: 7,
  },
  {
    id: 'monuments-architecture',
    title: 'Monuments and Architecture',
    description:
      'Marvel at rock-cut temples, stepwells, amphitheaters, and stone engineering.',
    emoji: '🏛️',
    gradientColors: ['#0F766E', '#10B981'],
    order: 8,
  },
  {
    id: 'languages-literature',
    title: 'Languages and Literature',
    description:
      'Explore ancient scripts, oral griot poetry, epics, and timeless literary works.',
    emoji: '📖',
    gradientColors: ['#312E81', '#6366F1'],
    order: 9,
  },
  {
    id: 'famous-personalities',
    title: 'Famous Personalities',
    description:
      'Meet poets, philosophers, artists, and reformers who shaped cultural history.',
    emoji: '🌟',
    gradientColors: ['#2B1F42', '#7B4397'],
    order: 10,
  },
];
