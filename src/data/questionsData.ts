import type { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Indian Heritage & Unity
  {
    id: 'ind-q1',
    topicId: 'indian-heritage',
    difficulty: 'Easy',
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
    difficulty: 'Medium',
    question:
      'How many official languages are recognized in the Indian Constitution?',
    options: ['14', '18', '22', '28'],
    correctIndex: 2,
    explanation:
      'The Eighth Schedule of the Indian Constitution recognizes 22 official languages alongside hundreds of dialects.',
  },
  {
    id: 'ind-q3',
    topicId: 'indian-heritage',
    difficulty: 'Hard',
    question: 'What does the Sanskrit phrase "Atithi Devo Bhava" mean?',
    options: [
      'Knowledge is eternal',
      'The guest is like God',
      'Protect the rivers',
      'Truth always wins',
    ],
    correctIndex: 1,
    explanation:
      'Atithi Devo Bhava teaches families and communities to welcome visitors with warmth and respect.',
  },

  // Japanese Arts & Mindfulness
  {
    id: 'jpn-q1',
    topicId: 'japanese-traditions',
    difficulty: 'Medium',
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
    difficulty: 'Hard',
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
    difficulty: 'Easy',
    question:
      'In traditional Japanese tea ceremonies (Chado), which powdered green tea is whisked?',
    options: ['Oolong', 'Matcha', 'Darjeeling', 'Rooibos'],
    correctIndex: 1,
    explanation:
      'Finely ground shade-grown green tea leaves—matcha—are whisked with a bamboo chasen.',
  },

  // Greek Heritage & Architecture
  {
    id: 'grk-q1',
    topicId: 'greek-mediterranean',
    difficulty: 'Medium',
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
    difficulty: 'Easy',
    question: 'Which ancient Greek monument sits atop the Acropolis of Athens?',
    options: ['The Colosseum', 'The Parthenon', 'The Alhambra', 'Petra'],
    correctIndex: 1,
    explanation:
      'The Parthenon, dedicated to Athena, is the crowning Doric temple on the Athenian Acropolis.',
  },
  {
    id: 'grk-q3',
    topicId: 'greek-mediterranean',
    difficulty: 'Easy',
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
    difficulty: 'Medium',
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
    difficulty: 'Hard',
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
    difficulty: 'Medium',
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
    difficulty: 'Hard',
    question:
      'Which traditional West African instrument is a 21-string bridge-harp?',
    options: ['Sitar', 'Kora', 'Mandolin', 'Balalaika'],
    correctIndex: 1,
    explanation:
      'The kora combines features of a lute and harp and is widely played by griots in Mali, Senegal, and Guinea.',
  },

  // Tamil Sangam Heritage
  {
    id: 'tam-q1',
    topicId: 'tamil-sangam-heritage',
    difficulty: 'Easy',
    question:
      'In which historic Tamil city did ancient Sangam poets gather to compose classic literature?',
    options: ['Madurai', 'Jaipur', 'Kochi', 'Pune'],
    correctIndex: 0,
    explanation:
      'Madurai was the renowned center of the Tamil Sangams where scholars and poets shared literary works.',
  },
  {
    id: 'tam-q2',
    topicId: 'tamil-sangam-heritage',
    difficulty: 'Medium',
    question:
      'Which Chola king built the famous Brihadeeswarar Temple in Thanjavur?',
    options: ['Ashoka', 'Rajaraja Chola I', 'Krishnadevaraya', 'Harsha'],
    correctIndex: 1,
    explanation:
      'Rajaraja Chola I commissioned the Brihadeeswarar Temple over 1,000 years ago.',
  },

  // Diwali & Pongal Festivals
  {
    id: 'fes-q1',
    topicId: 'diwali-pongal-festivals',
    difficulty: 'Easy',
    question:
      'Which four-day harvest festival in Tamil Nadu gives thanks to the Sun, farmers, and cattle?',
    options: ['Holi', 'Pongal', 'Onam', 'Lohri'],
    correctIndex: 1,
    explanation:
      'Pongal celebrates the rice harvest by boiling sweet rice and milk and thanking nature.',
  },
  {
    id: 'fes-q2',
    topicId: 'diwali-pongal-festivals',
    difficulty: 'Easy',
    question: 'What does lighting clay diyas during Diwali symbolize?',
    options: [
      'The arrival of monsoon',
      'Knowledge and light overcoming darkness',
      'Winter migration',
      'Mountain climbing',
    ],
    correctIndex: 1,
    explanation:
      'Diyas represent wisdom, hope, and the triumph of good over evil.',
  },
  {
    id: 'fes-q3',
    topicId: 'diwali-pongal-festivals',
    difficulty: 'Easy',
    question: 'Which festival welcomes spring with natural colored powders?',
    options: ['Holi', 'Pongal', 'Bihu', 'Navratri'],
    correctIndex: 0,
    explanation:
      'Holi is the joyful spring festival of colors celebrating friendship and renewal.',
  },

  // Traditional Spices & Banana Leaf Feasts
  {
    id: 'fod-q1',
    topicId: 'indian-spices-culinary',
    difficulty: 'Easy',
    question:
      'Why are festive meals in South India traditionally served on fresh banana leaves?',
    options: [
      'They are metallic',
      'They are biodegradable and add a gentle aroma',
      'They are frozen',
      'They last for years',
    ],
    correctIndex: 1,
    explanation:
      'Banana leaves are eco-friendly, naturally hygienic, and release a subtle aroma when warm food is served.',
  },
  {
    id: 'fod-q2',
    topicId: 'indian-spices-culinary',
    difficulty: 'Medium',
    question:
      'Which spice native to India’s Malabar Coast was nicknamed "black gold" in ancient trade?',
    options: ['Saffron', 'Black pepper', 'Cinnamon', 'Vanilla'],
    correctIndex: 1,
    explanation:
      'Black pepper was highly prized by ancient merchants across Asia, the Middle East, and Europe.',
  },

  // Thiruvalluvar & Rabindranath Tagore
  {
    id: 'per-q1',
    topicId: 'thiruvalluvar-tagore',
    difficulty: 'Medium',
    question: 'How many two-line couplets are in Thiruvalluvar’s Thirukkural?',
    options: ['500', '1,330', '2,500', '108'],
    correctIndex: 1,
    explanation:
      'The Thirukkural contains 1,330 couplets organized into 133 chapters of 10 verses each.',
  },
  {
    id: 'per-q2',
    topicId: 'thiruvalluvar-tagore',
    difficulty: 'Hard',
    question:
      'In 1913, Rabindranath Tagore won the Nobel Prize in Literature for which poetry collection?',
    options: ['Gitanjali', 'Ramayana', 'Panchatantra', 'Arthashastra'],
    correctIndex: 0,
    explanation:
      'Tagore’s Gitanjali earned him the 1913 Nobel Prize in Literature.',
  },

  // Classical Dance & Storytelling Arts
  {
    id: 'art-q1',
    topicId: 'bharatanatyam-kathak',
    difficulty: 'Easy',
    question:
      'In Indian classical dance, what are expressive hand gestures used for storytelling called?',
    options: ['Mudras', 'Origami', 'Frescoes', 'Sonnets'],
    correctIndex: 0,
    explanation:
      'Mudras are symbolic hand shapes that convey objects, nature, and emotions.',
  },
  {
    id: 'art-q2',
    topicId: 'bharatanatyam-kathak',
    difficulty: 'Medium',
    question:
      'Which northern Indian classical dance is famous for rapid spins and ankle bells (ghungroo)?',
    options: ['Kathak', 'Bharatanatyam', 'Manipuri', 'Mohiniyattam'],
    correctIndex: 0,
    explanation:
      'Kathak features rhythmic footwork, fast spins (chakkars), and storytelling.',
  },
];
