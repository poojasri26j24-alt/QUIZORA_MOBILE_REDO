import type { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Indian Heritage & Festivals
  {
    id: 'ind-q1',
    topicId: 'indian-heritage',
    question:
      'Which traditional floor art is created with colored powders or flower petals during Indian festivals?',
    options: ['Origami', 'Rangoli', 'Fresco', 'Ikebana'],
    correctIndex: 1,
    explanation:
      'Rangoli is a traditional decorative folk art drawn on courtyards and thresholds to welcome guests and good fortune.',
  },
  {
    id: 'ind-q2',
    topicId: 'indian-heritage',
    question:
      'Bharatanatyam, one of India’s oldest classical dance forms, originated in which region?',
    options: ['Tamil Nadu', 'Punjab', 'Assam', 'Rajasthan'],
    correctIndex: 0,
    explanation:
      'Bharatanatyam originated in the temples of Tamil Nadu and is renowned for its sculptural poses and expressive storytelling.',
  },
  {
    id: 'ind-q3',
    topicId: 'indian-heritage',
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

  // Japanese Arts & Mindfulness
  {
    id: 'jpn-q1',
    topicId: 'japanese-traditions',
    question:
      'What is the Japanese art of repairing broken pottery with gold-dusted lacquer called?',
    options: ['Ikebana', 'Kintsugi', 'Origami', 'Ukiyo-e'],
    correctIndex: 1,
    explanation:
      'Kintsugi ("golden joinery") highlights cracks with gold rather than hiding them, honoring the object’s resilience.',
  },
  {
    id: 'jpn-q2',
    topicId: 'japanese-traditions',
    question:
      'Which Japanese aesthetic celebrates beauty in imperfection and impermanence?',
    options: ['Wabi-sabi', 'Bushido', 'Kaizen', 'Shinkansen'],
    correctIndex: 0,
    explanation:
      'Wabi-sabi appreciates understated elegance, natural textures, and the quiet passage of time.',
  },
  {
    id: 'jpn-q3',
    topicId: 'japanese-traditions',
    question:
      'In traditional Japanese tea ceremonies (Chado), which powdered green tea is whisked?',
    options: ['Oolong', 'Matcha', 'Darjeeling', 'Rooibos'],
    correctIndex: 1,
    explanation:
      'Finely ground shade-grown green tea leaves—matcha—are whisked with a bamboo chasen.',
  },

  // Greek Heritage & Philosophy
  {
    id: 'grk-q1',
    topicId: 'greek-mediterranean',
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
    topicId: 'greek-mediterranean',
    question: 'Which ancient Greek monument sits atop the Acropolis of Athens?',
    options: ['The Colosseum', 'The Parthenon', 'The Alhambra', 'Petra'],
    correctIndex: 1,
    explanation:
      'The Parthenon, dedicated to Athena, is the crowning Doric temple on the Athenian Acropolis.',
  },
  {
    id: 'grk-q3',
    topicId: 'greek-mediterranean',
    question: 'How often were the ancient Olympic Games held in Olympia?',
    options: ['Every year', 'Every 2 years', 'Every 4 years', 'Every 10 years'],
    correctIndex: 2,
    explanation:
      'The four-year interval, known as an Olympiad, was used as a calendar unit across ancient Greece.',
  },

  // Andean & Incan Ingenuity
  {
    id: 'and-q1',
    topicId: 'andean-civilizations',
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
    topicId: 'andean-civilizations',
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

  // West African Oral & Textile Arts
  {
    id: 'waf-q1',
    topicId: 'west-african-rhythms',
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
    topicId: 'west-african-rhythms',
    question:
      'Which traditional West African instrument is a 21-string bridge-harp?',
    options: ['Sitar', 'Kora', 'Mandolin', 'Balalaika'],
    correctIndex: 1,
    explanation:
      'The kora combines features of a lute and harp and is widely played by griots in Mali, Senegal, and Guinea.',
  },
];
