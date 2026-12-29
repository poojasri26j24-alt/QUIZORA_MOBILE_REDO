import type { CultureTopic } from '../../types';

export const WORLD_TOPICS: CultureTopic[] = [
  {
    id: 'japanese-traditions',
    categoryId: 'world-culture',
    title: 'Japanese Mindfulness & Tea Culture',
    subtitle: 'Wabi-sabi aesthetics, tea ceremonies, and Kintsugi craft',
    region: 'Asia',
    difficulty: 'Intermediate',
    readTimeMinutes: 5,
    xpReward: 150,
    emoji: '⛩️',
    gradientColors: ['#1E3A8A', '#0EA5E9'],
    questionCount: 3,
    introduction:
      'Japanese culture values harmony with nature, careful craftsmanship, and slowing down to appreciate simple everyday moments.',
    facts: [
      {
        id: 'jpn-f1',
        title: 'Wabi-Sabi Philosophy',
        description:
          'Wabi-sabi teaches people to find beauty in natural textures, simplicity, and things that show the gentle marks of time.',
      },
      {
        id: 'jpn-f2',
        title: 'Chado — The Way of Tea',
        description:
          'During a tea ceremony, the host prepares powdered green tea (matcha) with calm focus to show respect and hospitality to guests.',
      },
      {
        id: 'jpn-f3',
        title: 'Kintsugi Gold Repair',
        description:
          'Instead of throwing away a cracked ceramic bowl, artisans mend it with lacquer dusted in gold, making the repair part of its beauty.',
      },
    ],
    examples: [
      'Whisking bright green matcha tea with a bamboo whisk (chasen).',
      'Bowing politely as a sign of greeting and gratitude.',
      'Folding square paper into cranes and flowers through Origami.',
    ],
    interestingInfo:
      'Cherry blossom viewing (Hanami) in spring reminds people that because flowers bloom briefly, every moment is precious.',
    detailedExplanation:
      'From arranging seasonal flowers (Ikebana) to repairing pottery with gold, Japanese traditions turn ordinary actions into mindful art. Students can practice these ideas by taking care of their belongings and respecting quiet spaces.',
    relatedTopicIds: ['indian-spices-culinary', 'bharatanatyam-kathak'],
  },
  {
    id: 'bharatanatyam-kathak',
    categoryId: 'traditional-art-dance',
    title: 'Classical Dance & Storytelling Arts',
    subtitle: 'Mudras, rhythm, and expressive folk performance',
    region: 'Asia',
    difficulty: 'Beginner',
    readTimeMinutes: 4,
    xpReward: 130,
    emoji: '🎭',
    gradientColors: ['#5B21B6', '#8B5CF6'],
    questionCount: 2,
    introduction:
      'Long before movies existed, communities shared epic stories through classical dance, hand gestures, facial expressions, and live percussion.',
    facts: [
      {
        id: 'art-f1',
        title: 'Bharatanatyam from Tamil Nadu',
        description:
          'One of the oldest classical dance forms, Bharatanatyam combines rhythmic footwork, balanced poses, and expressive storytelling.',
      },
      {
        id: 'art-f2',
        title: 'Mudras — Hand Language',
        description:
          'Dancers use specific hand shapes called mudras to represent animals, rivers, flowers, and emotions without speaking a word.',
      },
      {
        id: 'art-f3',
        title: 'Kathak’s Rapid Spins',
        description:
          'Originating in northern India, Kathak dancers wear ankle bells (ghungroo) and perform fast spins synchronized with tabla drums.',
      },
    ],
    examples: [
      'Showing a blooming lotus flower using the Alapadma hand mudra.',
      'Tapping rhythmic beats with ankle bells during a stage performance.',
      'Painting folk stories on cloth or walls, such as Madhubani and Warli art.',
    ],
    interestingInfo:
      'A skilled Kathak dancer can wear over 100 brass bells on each ankle and control their sound so only a single bell rings!',
    detailedExplanation:
      'Traditional art and dance train memory, posture, and teamwork between musicians and performers. Each movement follows rules written down in ancient books like the Natya Shastra, yet leaves room for personal creativity.',
    relatedTopicIds: ['tamil-sangam-heritage', 'japanese-traditions'],
  },
  {
    id: 'andean-civilizations',
    categoryId: 'historical-heritage',
    title: 'Incan Engineering & Andean Life',
    subtitle: 'Mountain terraces, knotted cords, and community teamwork',
    region: 'Americas',
    difficulty: 'Explorer',
    readTimeMinutes: 5,
    xpReward: 160,
    emoji: '🏔️',
    gradientColors: ['#78350F', '#D97706'],
    questionCount: 2,
    introduction:
      'High in the Andes Mountains of South America, the Inca Empire built roads, stone cities, and farms on steep cliffs without using iron tools or wheeled carts.',
    facts: [
      {
        id: 'and-f1',
        title: 'Quipu Knotted Cords',
        description:
          'Instead of writing on paper, Incan record-keepers tied knots on colored strings called quipus to track harvests, taxes, and population counts.',
      },
      {
        id: 'and-f2',
        title: 'Stepped Farm Terraces',
        description:
          'Farmers carved giant stone steps (andenes) into mountainsides to stop soil erosion and grow corn, quinoa, and potatoes.',
      },
      {
        id: 'and-f3',
        title: 'Ayni — Helping Each Other',
        description:
          'Andean villages practiced Ayni, a promise of mutual help meaning "today for you, tomorrow for me."',
      },
    ],
    examples: [
      'Relay runners called Chasquis carrying messages across mountain trails.',
      'Weaving warm, colorful wool ponchos from alpaca and llama fleece.',
      'Growing thousands of colorful potato varieties at high altitudes.',
    ],
    interestingInfo:
      'The stone blocks at Machu Picchu fit together so tightly without mortar that not even a thin knife blade can slip between them!',
    detailedExplanation:
      'Because the Andes experience earthquakes, Incan builders shaped stone walls with slightly slanted sides and interlocking corners so buildings could shake safely without collapsing. Their smart use of mountain land still inspires modern engineers.',
    relatedTopicIds: ['greek-mediterranean', 'west-african-rhythms'],
  },
  {
    id: 'greek-mediterranean',
    categoryId: 'monuments-architecture',
    title: 'The Parthenon & Ancient Amphitheaters',
    subtitle: 'Marble temples, open-air theaters, and Olympic history',
    region: 'Europe',
    difficulty: 'Beginner',
    readTimeMinutes: 4,
    xpReward: 120,
    emoji: '🏛️',
    gradientColors: ['#0F766E', '#10B981'],
    questionCount: 3,
    introduction:
      'Ancient Greek architects designed stone monuments and open-air theaters using careful geometry, natural light, and hillside acoustics.',
    facts: [
      {
        id: 'grk-f1',
        title: 'The Parthenon on the Acropolis',
        description:
          'Built in Athens over 2,400 years ago, the Parthenon features tall marble columns that curve slightly so the building looks perfectly straight to human eyes.',
      },
      {
        id: 'grk-f2',
        title: 'Philoxenia Hospitality',
        description:
          'Greek culture honors Philoxenia—treating travelers and newcomers as welcome friends.',
      },
      {
        id: 'grk-f3',
        title: 'Ancient Olympic Truce',
        description:
          'Every four years, city-states paused conflicts so athletes and spectators could travel safely to Olympia for the Games.',
      },
    ],
    examples: [
      'Sitting in the stone rows of the Epidaurus amphitheater where whispers carry clearly.',
      'Identifying Doric, Ionic, and Corinthian column tops on historic buildings.',
      'Awarding olive-branch wreaths to ancient Olympic winners.',
    ],
    interestingInfo:
      'At the ancient Theater of Epidaurus, an actor’s whisper on stage can be heard clearly by 14,000 people sitting in the back rows!',
    detailedExplanation:
      'Greek monuments were built to bring citizens together for festivals, debates, and plays. Their balanced proportions and stone columns still influence museums, libraries, and civic buildings around the world today.',
    relatedTopicIds: ['andean-civilizations', 'tamil-sangam-heritage'],
  },
  {
    id: 'west-african-rhythms',
    categoryId: 'languages-literature',
    title: 'West African Griots & Oral History',
    subtitle: 'Living libraries, Kora music, and symbolic Kente weaving',
    region: 'Africa',
    difficulty: 'Intermediate',
    readTimeMinutes: 4,
    xpReward: 140,
    emoji: '🥁',
    gradientColors: ['#312E81', '#6366F1'],
    questionCount: 2,
    introduction:
      'In West Africa, history and wisdom have been preserved for centuries not only in books, but also through memory, song, poetry, and woven patterns.',
    facts: [
      {
        id: 'waf-f1',
        title: 'Griots — Living Libraries',
        description:
          'Griots (or jali) are trained storytellers, poets, and musicians who memorize family histories, proverbs, and royal chronicles.',
      },
      {
        id: 'waf-f2',
        title: 'The 21-String Kora',
        description:
          'Griots accompany their spoken stories on the kora, a wooden harp-lute with 21 strings that sounds like a blend of harp and acoustic guitar.',
      },
      {
        id: 'waf-f3',
        title: 'Kente Cloth Messages',
        description:
          'Handwoven Kente cloth uses bright colors and geometric shapes where gold represents wealth or royalty and green symbolizes renewal.',
      },
    ],
    examples: [
      'Sharing wise proverbs at community gatherings to solve disagreements peacefully.',
      'Playing call-and-response rhythms on wooden djembe drums.',
      'Wearing Kente stoles at school graduations to honor heritage.',
    ],
    interestingInfo:
      'Talking drums in West Africa can mimic the rising and falling tones of spoken language to send messages across villages!',
    detailedExplanation:
      'Oral literature keeps language alive and musical. By combining rhythm with storytelling, griots help young people remember their roots and pass important lessons forward.',
    relatedTopicIds: ['thiruvalluvar-tagore', 'andean-civilizations'],
  },
];
