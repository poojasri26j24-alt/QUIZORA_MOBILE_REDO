export type RegionKey = 'Asia' | 'Europe' | 'Americas' | 'Africa';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Explorer';

export interface CulturalFact {
  id: string;
  title: string;
  description: string;
}

export interface CulturalCategory {
  id: string;
  title: string;
  description: string;
  emoji: string;
  gradientColors: [string, string];
  order: number;
}

export interface CultureTopic {
  id: string;
  categoryId: string;
  title: string;
  subtitle: string;
  region: RegionKey;
  difficulty: DifficultyLevel;
  readTimeMinutes: number;
  xpReward: number;
  emoji: string;
  gradientColors: [string, string];
  introduction: string;
  facts: CulturalFact[];
  examples: string[];
  interestingInfo: string;
  detailedExplanation: string;
  relatedTopicIds: string[];
  questionCount: number;
}

export type QuizDifficulty = 'Easy' | 'Medium' | 'Hard';
export type QuizDifficultyFilter = 'All' | QuizDifficulty;

export interface QuizQuestion {
  id: string;
  topicId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: QuizDifficulty;
}

export interface QuizScoreRecord {
  topicId: string;
  score: number;
  total: number;
  accuracy: number;
  completedAt: string;
}

export interface QuizHistoryEntry {
  id: string;
  title: string;
  topicId: string;
  categoryId?: string;
  difficulty?: QuizDifficultyFilter;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  incorrectCount: number;
  accuracy: number;
  xpEarned: number;
  timeTakenSeconds: number;
  completedAt: string;
}

export interface QuizResultSummary {
  topicId: string;
  score: number;
  total: number;
  accuracy: number;
  xpEarned: number;
}

export type ChallengeType =
  | 'daily_quiz'
  | 'daily_question'
  | 'topic_challenge'
  | 'timed_challenge';

export interface DailyChallengeItem {
  id: string;
  type: ChallengeType;
  title: string;
  description: string;
  emoji: string;
  topicId: string;
  difficulty: QuizDifficultyFilter;
  questionCount: number;
  timerEnabled: boolean;
  maxRewardXp: number;
  gradientColors: [string, string];
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: 'compass' | 'flame' | 'earth' | 'trophy';
  requirementType:
    | 'completed_count'
    | 'streak_days'
    | 'xp'
    | 'challenges_count';
  threshold: number;
}

export type TopicSortOption = 'popular' | 'title_asc' | 'read_time' | 'xp_desc';

export interface UserProfileInfo {
  name: string;
  bio: string;
  avatar: string;
}

export interface AppSettings {
  soundEnabled: boolean;
  notificationsEnabled: boolean;
}

export interface UserProgressState {
  profile: UserProfileInfo;
  settings: AppSettings;
  xp: number;
  dailyXpEarned: number;
  dailyGoalTargetXp: number;
  streakDays: number;
  lastActiveDate: string | null;
  completedTopicIds: string[];
  completedChallengeIds: string[];
  bookmarkedTopicIds: string[];
  recentTopicIds: string[];
  lastStudiedTopicId: string | null;
  quizScores: Record<string, QuizScoreRecord>;
  quizHistory: QuizHistoryEntry[];
}

export type RootStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  Onboarding: undefined;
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
