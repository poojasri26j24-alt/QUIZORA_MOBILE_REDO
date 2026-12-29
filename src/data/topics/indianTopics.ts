import type { CultureTopic } from '../../types';

export const INDIAN_TOPICS: CultureTopic[] = [
  {
    id: 'indian-heritage',
    categoryId: 'indian-culture',
    title: 'Unity in Diversity Across India',
    subtitle: 'Languages, customs, and shared values across 28 states',
    region: 'Asia',
    difficulty: 'Beginner',
    readTimeMinutes: 4,
    xpReward: 120,
    emoji: '🇮🇳',
    gradientColors: ['#D94E41', '#F5A623'],
    questionCount: 3,
    introduction:
      'India is home to more than a billion people who speak hundreds of languages, wear different traditional clothes, and celebrate unique regional customs while sharing common cultural values.',
    facts: [
      {
        id: 'ind-f1',
        title: '22 Official Languages',
        description:
          'The Indian Constitution recognizes 22 major languages, along with hundreds of regional dialects spoken across towns and villages.',
      },
      {
        id: 'ind-f2',
        title: 'Atithi Devo Bhava',
        description:
          'This ancient Sanskrit saying means "The guest is like God," teaching students and families to welcome visitors with warmth and respect.',
      },
      {
        id: 'ind-f3',
        title: 'Handloom Heritage',
        description:
          'Every Indian region weaves its own famous fabrics, such as Kanchipuram silk in the south and Banarasi brocade in the north.',
      },
    ],
    examples: [
      'Greeting elders with folded hands and saying "Namaste" or "Vanakkam".',
      'Drawing colorful Rangoli or Kolam patterns at the entrance of homes.',
      'Sharing traditional sweets with neighbors during family celebrations.',
    ],
    interestingInfo:
      'India has the world’s largest postal network, including a floating post office on Dal Lake in Srinagar!',
    detailedExplanation:
      'Even though geography changes from the snowy Himalayas to tropical coastal plains, Indian culture connects communities through family respect, storytelling, music, and seasonal traditions. Learning about different states helps us appreciate how diversity makes a nation stronger.',
    relatedTopicIds: ['tamil-sangam-heritage', 'diwali-pongal-festivals'],
  },
  {
    id: 'tamil-sangam-heritage',
    categoryId: 'tamil-culture',
    title: 'Sangam Literature & Tamil Heritage',
    subtitle: 'Ancient poetry, Chola temples, and living classical traditions',
    region: 'Asia',
    difficulty: 'Beginner',
    readTimeMinutes: 4,
    xpReward: 130,
    emoji: '🪷',
    gradientColors: ['#9D174D', '#EC4899'],
    questionCount: 2,
    introduction:
      'Tamil is one of the oldest living classical languages in the world. Its rich history includes ancient poetry gatherings called Sangams, grand stone temples, and joyful harvest traditions.',
    facts: [
      {
        id: 'tam-f1',
        title: 'Sangam Age Poetry',
        description:
          'Over 2,000 years ago, poets gathered in Madurai to compose poems about nature, friendship, bravery, and everyday life.',
      },
      {
        id: 'tam-f2',
        title: 'Brihadeeswarar Temple',
        description:
          'Built in Thanjavur by King Rajaraja Chola I, its tall stone tower (vimana) is an engineering marvel that has stood for over 1,000 years.',
      },
      {
        id: 'tam-f3',
        title: 'Kolam Art at Dawn',
        description:
          'Every morning, geometric Kolam designs are drawn with rice flour outside homes to welcome guests and feed small birds and ants.',
      },
    ],
    examples: [
      'Reciting two-line wisdom verses from the Thirukkural in school.',
      'Playing traditional instruments like the Nadaswaram and Thavil.',
      'Celebrating Tamil Puthandu (New Year) with family feasts.',
    ],
    interestingInfo:
      'The capstone at the top of Thanjavur’s Big Temple weighs around 80 tons and was lifted into place without modern cranes!',
    detailedExplanation:
      'Tamil culture values both knowledge and kindness. Ancient Sangam texts divided landscapes into five natural regions—mountains, forests, farmlands, coasts, and drylands—showing how closely people lived with nature.',
    relatedTopicIds: ['thiruvalluvar-tagore', 'indian-spices-culinary'],
  },
  {
    id: 'diwali-pongal-festivals',
    categoryId: 'festivals-celebrations',
    title: 'Festivals of Light & Harvest',
    subtitle: 'Why communities celebrate Diwali, Pongal, and Holi',
    region: 'Asia',
    difficulty: 'Beginner',
    readTimeMinutes: 4,
    xpReward: 120,
    emoji: '🪔',
    gradientColors: ['#C2410C', '#F59E0B'],
    questionCount: 3,
    introduction:
      'Festivals bring families and neighbors together to celebrate nature, gratitude, and hope. Across India, seasonal festivals mark harvests and the victory of goodness.',
    facts: [
      {
        id: 'fes-f1',
        title: 'Diwali — Festival of Lights',
        description:
          'Families light small clay oil lamps called diyas to symbolize knowledge, peace, and the triumph of light over darkness.',
      },
      {
        id: 'fes-f2',
        title: 'Pongal — Harvest Thanks',
        description:
          'Celebrated in Tamil Nadu over four days, Pongal thanks the Sun, farmers, and cattle for a plentiful rice harvest.',
      },
      {
        id: 'fes-f3',
        title: 'Holi — Colors of Spring',
        description:
          'People welcome the spring season with music and natural colored powders, celebrating friendship and fresh beginnings.',
      },
    ],
    examples: [
      'Boiling sweet rice and milk in a decorated clay pot until it overflows during Pongal.',
      'Lighting eco-friendly clay diyas along balconies and courtyards.',
      'Visiting grandparents and exchanging festive greetings.',
    ],
    interestingInfo:
      'During Pongal, the word "Pongalo Pongal!" literally means "May it boil over!"—wishing abundance and happiness for everyone.',
    detailedExplanation:
      'Most traditional festivals follow lunar or solar calendars tied to farming seasons. By celebrating together, communities pass down songs, recipes, and gratitude for the earth from one generation to the next.',
    relatedTopicIds: ['indian-heritage', 'indian-spices-culinary'],
  },
  {
    id: 'indian-spices-culinary',
    categoryId: 'food-traditions',
    title: 'Traditional Spices & Banana Leaf Feasts',
    subtitle: 'How ingredients, aroma, and hospitality shape dining',
    region: 'Asia',
    difficulty: 'Beginner',
    readTimeMinutes: 4,
    xpReward: 120,
    emoji: '🍛',
    gradientColors: ['#B91C1C', '#F97316'],
    questionCount: 2,
    introduction:
      'Traditional food is more than just a meal—it reflects local climate, farming, and care for guests. South Asian cooking uses aromatic spices and eco-friendly serving customs.',
    facts: [
      {
        id: 'fod-f1',
        title: 'Science of Spices',
        description:
          'Spices like turmeric, cumin, cardamom, and black pepper add flavor while also supporting digestion and preserving food naturally.',
      },
      {
        id: 'fod-f2',
        title: 'Eco-Friendly Banana Leaves',
        description:
          'In South India, festive meals are served on fresh green banana leaves, which are biodegradable and add a gentle herbal aroma to hot rice.',
      },
      {
        id: 'fod-f3',
        title: 'Six Tastes Balance',
        description:
          'A traditional festive thali or sadya balances sweet, sour, salty, bitter, pungent, and astringent flavors on one plate.',
      },
    ],
    examples: [
      'Drinking warm spiced masala chai or filter coffee in stainless steel tumblers.',
      'Folding a banana leaf toward yourself after finishing a meal to show you enjoyed it.',
      'Preparing sweet payasam or kheer for special occasions.',
    ],
    interestingInfo:
      'Black pepper, native to southern India’s Malabar Coast, was once so valuable in ancient trade that it was nicknamed "black gold."',
    detailedExplanation:
      'Food traditions teach patience and sharing. From grinding fresh coconut chutney on stone to serving meals in a specific order on a banana leaf, every detail honors both the ingredients and the people eating together.',
    relatedTopicIds: ['tamil-sangam-heritage', 'japanese-traditions'],
  },
  {
    id: 'thiruvalluvar-tagore',
    categoryId: 'famous-personalities',
    title: 'Thiruvalluvar & Rabindranath Tagore',
    subtitle: 'Poets and thinkers whose words inspire generations',
    region: 'Asia',
    difficulty: 'Intermediate',
    readTimeMinutes: 5,
    xpReward: 140,
    emoji: '🌟',
    gradientColors: ['#2B1F42', '#7B4397'],
    questionCount: 2,
    introduction:
      'Great writers and thinkers shape how we understand kindness, honesty, and creativity. Two of India’s most celebrated literary figures are Thiruvalluvar and Rabindranath Tagore.',
    facts: [
      {
        id: 'per-f1',
        title: 'Thiruvalluvar’s Thirukkural',
        description:
          'Thiruvalluvar wrote 1,330 short two-line couplets covering ethics, governance, and friendship that remain relevant for students worldwide.',
      },
      {
        id: 'per-f2',
        title: 'Rabindranath Tagore',
        description:
          'In 1913, Tagore became the first non-European writer to win the Nobel Prize in Literature for his poetry collection Gitanjali.',
      },
      {
        id: 'per-f3',
        title: 'Outdoor Learning',
        description:
          'Tagore founded Visva-Bharati University at Santiniketan, where many classes were held under trees so students could learn close to nature.',
      },
    ],
    examples: [
      'Memorizing a Thirukkural couplet about speaking kind words.',
      'Reading Tagore’s poems and short stories about curiosity and courage.',
      'Visiting the 133-foot Thiruvalluvar statue overlooking the sea at Kanniyakumari.',
    ],
    interestingInfo:
      'The 133-foot height of the Thiruvalluvar statue in Kanniyakumari represents the 133 chapters of the Thirukkural!',
    detailedExplanation:
      'Both Thiruvalluvar and Tagore believed that true education builds character as well as knowledge. Their writings encourage young learners to ask questions, respect all people, and care for the world around them.',
    relatedTopicIds: ['tamil-sangam-heritage', 'west-african-rhythms'],
  },
];
