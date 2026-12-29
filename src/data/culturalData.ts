import { CultureModule } from '../types/quizora';

export const CULTURE_MODULES: CultureModule[] = [
  {
    id: 'indian-heritage',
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
    facts: [
      {
        title: 'Diwali — Festival of Lights',
        description:
          'Celebrated with clay oil lamps (diyas), rangoli floor art, and sweets, Diwali symbolizes the triumph of light over darkness and wisdom over ignorance.',
      },
      {
        title: 'Classical Dance Traditions',
        description:
          'Forms like Bharatanatyam, Kathak, and Odissi blend intricate footwork, expressive hand mudras, and storytelling rooted in ancient treatises.',
      },
      {
        title: 'Architectural Marvels',
        description:
          'From rock-cut caves at Ellora to stepwells like Rani ki Vav, Indian architecture harmonizes geometry, climate, and devotion.',
      },
    ],
    questions: [
      {
        id: 'ind-q1',
        question: 'Which traditional floor art is created with colored powders or flower petals during Indian festivals?',
        options: ['Origami', 'Rangoli', 'Fresco', 'Ikebana'],
        correctIndex: 1,
        explanation:
          'Rangoli is a traditional decorative folk art drawn on courtyards and thresholds to welcome guests and good fortune.',
      },
      {
        id: 'ind-q2',
        question: 'Bharatanatyam, one of India’s oldest classical dance forms, originated in which region?',
        options: ['Tamil Nadu', 'Punjab', 'Assam', 'Rajasthan'],
        correctIndex: 0,
        explanation:
          'Bharatanatyam originated in the temples of Tamil Nadu and is renowned for its sculptural poses and expressive storytelling.',
      },
      {
        id: 'ind-q3',
        question: 'What do the small clay oil lamps lit during Diwali represent?',
        options: [
          'Harvest rainfall',
          'Victory of light over darkness',
          'Winter solstice',
          'Maritime trade',
        ],
        correctIndex: 1,
        explanation:
          'Lighting diyas symbolizes inner light, knowledge, and the victory of good over evil.',
      },
    ],
  },
  {
    id: 'japanese-traditions',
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
    facts: [
      {
        title: 'Wabi-Sabi Philosophy',
        description:
          'An aesthetic worldview centered on accepting transience and finding beauty in imperfection and natural aging.',
      },
      {
        title: 'Chado — The Way of Tea',
        description:
          'More than serving matcha, the tea ceremony embodies respect, purity, and tranquility in every deliberate movement.',
      },
      {
        title: 'Kintsugi Craft',
        description:
          'Broken pottery is repaired with lacquer dusted in powdered gold, treating breakage and repair as part of an object’s history.',
      },
    ],
    questions: [
      {
        id: 'jpn-q1',
        question: 'What is the Japanese art of repairing broken pottery with gold-dusted lacquer called?',
        options: ['Ikebana', 'Kintsugi', 'Origami', 'Ukiyo-e'],
        correctIndex: 1,
        explanation:
          'Kintsugi ("golden joinery") highlights cracks with gold rather than hiding them, honoring the object’s resilience.',
      },
      {
        id: 'jpn-q2',
        question: 'Which Japanese aesthetic celebrates beauty in imperfection and impermanence?',
        options: ['Wabi-sabi', 'Bushido', 'Kaizen', 'Shinkansen'],
        correctIndex: 0,
        explanation:
          'Wabi-sabi appreciates understated elegance, natural textures, and the quiet passage of time.',
      },
      {
        id: 'jpn-q3',
        question: 'In traditional Japanese tea ceremonies (Chado), which powdered green tea is whisked?',
        options: ['Oolong', 'Matcha', 'Darjeeling', 'Rooibos'],
        correctIndex: 1,
        explanation:
          'Finely ground shade-grown green tea leaves—matcha—are whisked with a bamboo chasen.',
      },
    ],
  },
  {
    id: 'greek-mediterranean',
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
    facts: [
      {
        title: 'Philoxenia — Friend to the Stranger',
        description:
          'A deeply rooted Greek value of generous hospitality toward travelers and guests.',
      },
      {
        title: 'Birthplace of Theater',
        description:
          'Open-air amphitheaters like Epidaurus hosted tragedies and comedies with remarkable natural acoustics.',
      },
      {
        title: 'The Olympic Truce',
        description:
          'Held in Olympia every four years, the ancient games paused regional conflicts so athletes could travel safely.',
      },
    ],
    questions: [
      {
        id: 'grk-q1',
        question: 'What does the Greek cultural concept of "Philoxenia" mean?',
        options: [
          'Love of music',
          'Hospitality toward strangers',
          'Architectural symmetry',
          'Maritime navigation',
        ],
        correctIndex: 1,
        explanation:
          'Philoxenia literally translates to "friend to the stranger" and remains central to Greek social life.',
      },
      {
        id: 'grk-q2',
        question: 'Which ancient Greek monument sits atop the Acropolis of Athens?',
        options: ['The Colosseum', 'The Parthenon', 'The Alhambra', 'Petra'],
        correctIndex: 1,
        explanation:
          'The Parthenon, dedicated to Athena, is the crowning Doric temple on the Athenian Acropolis.',
      },
      {
        id: 'grk-q3',
        question: 'How often were the ancient Olympic Games held in Olympia?',
        options: ['Every year', 'Every 2 years', 'Every 4 years', 'Every 10 years'],
        correctIndex: 2,
        explanation:
          'The four-year interval, known as an Olympiad, was used as a calendar unit across ancient Greece.',
      },
    ],
  },
  {
    id: 'andean-civilizations',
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
    facts: [
      {
        title: 'Quipu Knotted Cords',
        description:
          'Without an alphabetic script, Andean administrators recorded censuses, taxes, and calendars using colored, knotted cotton or camelid cords.',
      },
      {
        title: 'Agricultural Terracing',
        description:
          'Stepped stone terraces (andenes) prevented erosion and created microclimates for growing maize, quinoa, and thousands of potato varieties.',
      },
      {
        title: 'Ayni — Reciprocity',
        description:
          'A communal principle of mutual aid ("today for you, tomorrow for me") still practiced in Andean villages.',
      },
    ],
    questions: [
      {
        id: 'and-q1',
        question: 'What was a "Quipu" used for in the Inca Empire?',
        options: [
          'Brewing herbal tea',
          'Recording numerical data and accounts with knots',
          'Carving stone statues',
          'Sailing Pacific rafts',
        ],
        correctIndex: 1,
        explanation:
          'Quipus used knot positions, colors, and cord twists to store census and administrative records.',
      },
      {
        id: 'and-q2',
        question: 'What does the Andean principle of "Ayni" emphasize?',
        options: [
          'Individual competition',
          'Mutual aid and reciprocity',
          'Royal isolation',
          'Silent meditation',
        ],
        correctIndex: 1,
        explanation:
          'Ayni is a traditional ethos of community cooperation and balanced exchange.',
      },
    ],
  },
  {
    id: 'west-african-rhythms',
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
    facts: [
      {
        title: 'Griots — Living Libraries',
        description:
          'West African griots (jali) preserve genealogies, proverbs, and history through song accompanied by instruments like the 21-string kora.',
      },
      {
        title: 'Kente Cloth Symbolism',
        description:
          'Originating among the Akan and Ewe peoples, every color and geometric pattern in Kente cloth conveys a specific proverb or value.',
      },
      {
        title: 'Djembe & Talking Drums',
        description:
          'Drums serve both as musical heartbeat and a tonal communication medium across communities.',
      },
    ],
    questions: [
      {
        id: 'waf-q1',
        question: 'In West African societies, what is the primary role of a "Griot"?',
        options: [
          'Stone mason',
          'Oral historian, poet, and musician',
          'Maritime navigator',
          'Glassblower',
        ],
        correctIndex: 1,
        explanation:
          'Griots are custodians of oral tradition, preserving history and cultural wisdom through music and storytelling.',
      },
      {
        id: 'waf-q2',
        question: 'Which traditional West African instrument is a 21-string bridge-harp?',
        options: ['Sitar', 'Kora', 'Mandolin', 'Balalaika'],
        correctIndex: 1,
        explanation:
          'The kora combines features of a lute and harp and is widely played by griots in Mali, Senegal, and Guinea.',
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
