export type RegionKey = 'Asia' | 'Europe' | 'Americas' | 'Africa';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Explorer';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CulturalFact {
  title: string;
  description: string;
}

export interface CultureModule {
  id: string;
  title: string;
  subtitle: string;
  region: RegionKey;
  difficulty: DifficultyLevel;
  readTimeMinutes: number;
  xpReward: number;
  emoji: string;
  gradientColors: [string, string];
  overview: string;
  facts: CulturalFact[];
  questions: QuizQuestion[];
}

export type RootStackParamList = {
  MainTabs: undefined;
  CultureDetail: { moduleId: string };
  QuizPlay: { moduleId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Explore: undefined;
  Quizzes: undefined;
  Profile: undefined;
};
