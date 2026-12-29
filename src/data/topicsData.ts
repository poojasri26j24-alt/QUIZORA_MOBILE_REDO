import type { CultureTopic } from '../types';

export const CULTURE_TOPICS: CultureTopic[] = [
  {
    id: 'indian-heritage',
    categoryId: 'festivals-celebrations',
    title: 'Indian Heritage & Festivals',
    subtitle: 'Colors, classical arts, and timeless traditions',
    region: 'Asia',
    difficulty: 'Beginner',
    readTimeMinutes: 4,
    xpReward: 120,
    emoji: '🪔',
    gradientColors: ['#D94E41', '#F5A623'],
    overview:
      'India’s cultural tapestry spans thousands of years of philosophy, classical dance, temple architecture, and vibrant seasonal festivals that unite communities across 28 states.',
    questionCount: 3,
    facts: [
      {
        id: 'ind-f1',
        title: 'Diwali — Festival of Lights',
        description:
          'Celebrated with clay oil lamps (diyas), rangoli floor art, and sweets, Diwali symbolizes the triumph of light over darkness and wisdom over ignorance.',
      },
      {
        id: 'ind-f2',
        title: 'Classical Dance Traditions',
        description:
          'Forms like Bharatanatyam, Kathak, and Odissi blend intricate footwork, expressive hand mudras, and storytelling rooted in ancient treatises.',
      },
      {
        id: 'ind-f3',
        title: 'Architectural Marvels',
        description:
          'From rock-cut caves at Ellora to stepwells like Rani ki Vav, Indian architecture harmonizes geometry, climate, and devotion.',
      },
    ],
  },
  {
    id: 'japanese-traditions',
    categoryId: 'world-culture',
    title: 'Japanese Arts & Mindfulness',
    subtitle: 'Tea ceremonies, seasonal aesthetics, and craft',
    region: 'Asia',
    difficulty: 'Intermediate',
    readTimeMinutes: 5,
    xpReward: 150,
    emoji: '⛩️',
    gradientColors: ['#2D1E3E', '#7B4397'],
    overview:
      'Japanese culture celebrates harmony with nature, refined simplicity (wabi-sabi), and centuries-old crafts passed down through generations of artisans.',
    questionCount: 3,
    facts: [
      {
        id: 'jpn-f1',
        title: 'Wabi-Sabi Philosophy',
        description:
          'An aesthetic worldview centered on accepting transience and finding beauty in imperfection and natural aging.',
      },
      {
        id: 'jpn-f2',
        title: 'Chado — The Way of Tea',
        description:
          'More than serving matcha, the tea ceremony embodies respect, purity, and tranquility in every deliberate movement.',
      },
      {
        id: 'jpn-f3',
        title: 'Kintsugi Craft',
        description:
          'Broken pottery is repaired with lacquer dusted in powdered gold, treating breakage and repair as part of an object’s history.',
      },
    ],
  },
  {
    id: 'greek-mediterranean',
    categoryId: 'monuments-architecture',
    title: 'Greek Heritage & Philosophy',
    subtitle: 'Mythology, democracy, and Mediterranean life',
    region: 'Europe',
    difficulty: 'Beginner',
    readTimeMinutes: 4,
    xpReward: 120,
    emoji: '🏛️',
    gradientColors: ['#1E3A8A', '#0EA5E9'],
    overview:
      'Ancient and modern Greek culture shaped drama, philosophy, architecture, and civic life across the Mediterranean, while preserving warm island hospitality.',
    questionCount: 3,
    facts: [
      {
        id: 'grk-f1',
        title: 'Philoxenia — Friend to the Stranger',
        description:
          'A deeply rooted Greek value of generous hospitality toward travelers and guests.',
      },
      {
        id: 'grk-f2',
        title: 'Birthplace of Theater',
        description:
          'Open-air amphitheaters like Epidaurus hosted tragedies and comedies with remarkable natural acoustics.',
      },
      {
        id: 'grk-f3',
        title: 'The Olympic Truce',
        description:
          'Held in Olympia every four years, the ancient games paused regional conflicts so athletes could travel safely.',
      },
    ],
  },
  {
    id: 'andean-civilizations',
    categoryId: 'historical-heritage',
    title: 'Andean & Incan Ingenuity',
    subtitle: 'Mountain terraces, textiles, and astronomy',
    region: 'Americas',
    difficulty: 'Explorer',
    readTimeMinutes: 5,
    xpReward: 160,
    emoji: '🏔️',
    gradientColors: ['#0F766E', '#10B981'],
    overview:
      'High in the Andes, Incan and pre-Incan societies engineered earthquake-resistant stone cities, agricultural terraces, and knotted recording systems.',
    questionCount: 2,
    facts: [
      {
        id: 'and-f1',
        title: 'Quipu Knotted Cords',
        description:
          'Without an alphabetic script, Andean administrators recorded censuses, taxes, and calendars using colored, knotted cotton or camelid cords.',
      },
      {
        id: 'and-f2',
        title: 'Agricultural Terracing',
        description:
          'Stepped stone terraces (andenes) prevented erosion and created microclimates for growing maize, quinoa, and thousands of potato varieties.',
      },
      {
        id: 'and-f3',
        title: 'Ayni — Reciprocity',
        description:
          'A communal principle of mutual aid ("today for you, tomorrow for me") still practiced in Andean villages.',
      },
    ],
  },
  {
    id: 'west-african-rhythms',
    categoryId: 'languages-literature',
    title: 'West African Oral & Textile Arts',
    subtitle: 'Griots, Kente weaving, and rhythmic storytelling',
    region: 'Africa',
    difficulty: 'Intermediate',
    readTimeMinutes: 4,
    xpReward: 140,
    emoji: '🥁',
    gradientColors: ['#B45309', '#F59E0B'],
    overview:
      'West African traditions preserve living history through griot storytellers, symbolic handwoven textiles, and polyrhythmic music that resonates worldwide.',
    questionCount: 2,
    facts: [
      {
        id: 'waf-f1',
        title: 'Griots — Living Libraries',
        description:
          'West African griots (jali) preserve genealogies, proverbs, and history through song accompanied by instruments like the 21-string kora.',
      },
      {
        id: 'waf-f2',
        title: 'Kente Cloth Symbolism',
        description:
          'Originating among the Akan and Ewe peoples, every color and geometric pattern in Kente cloth conveys a specific proverb or value.',
      },
      {
        id: 'waf-f3',
        title: 'Djembe & Talking Drums',
        description:
          'Drums serve both as musical heartbeat and a tonal communication medium across communities.',
      },
    ],
  },
];

export const DAILY_SPOTLIGHT = {
  tag: 'DAILY CULTURAL SPOTLIGHT',
  title: 'Kintsugi: Beauty in Resilience',
  summary:
    'Discover how 15th-century Japanese artisans turned repaired ceramics into treasured works of art using gold lacquer.',
  moduleId: 'japanese-traditions',
};
