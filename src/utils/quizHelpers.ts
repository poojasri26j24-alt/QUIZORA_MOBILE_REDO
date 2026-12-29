import { RANK_THRESHOLDS } from '../constants';
import type {
  CultureTopic,
  QuizQuestion,
  RegionKey,
  TopicSortOption,
} from '../types';

export function calculateAccuracy(score: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((score / total) * 100);
}

export function calculateQuizXp(
  score: number,
  total: number,
  maxTopicXp: number
): number {
  if (total <= 0) return 0;
  return Math.round((score / total) * maxTopicXp);
}

export function getRankForXp(xp: number): string {
  const match = RANK_THRESHOLDS.find((tier) => xp >= tier.minXp);
  return match ? match.label : 'Curious Traveler';
}

export function formatDuration(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

export function getPerformanceMessage(accuracy: number): string {
  if (accuracy >= 90) {
    return 'Outstanding mastery! You have a deep understanding of this cultural topic.';
  }
  if (accuracy >= 70) {
    return 'Great job! You answered most questions accurately and earned strong XP.';
  }
  if (accuracy >= 40) {
    return 'Good effort! Review the explanations below and try again to boost your score.';
  }
  return 'Keep exploring! Read the cultural lesson again and retry the quiz anytime.';
}

export function filterTopics(
  topics: CultureTopic[],
  region: 'All' | RegionKey,
  searchQuery: string
): CultureTopic[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return topics.filter((topic) => {
    const matchesRegion = region === 'All' || topic.region === region;
    if (!matchesRegion) return false;
    if (!normalizedQuery) return true;
    return (
      topic.title.toLowerCase().includes(normalizedQuery) ||
      topic.subtitle.toLowerCase().includes(normalizedQuery) ||
      topic.region.toLowerCase().includes(normalizedQuery) ||
      topic.introduction.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function sortTopics(
  topics: CultureTopic[],
  sortBy: TopicSortOption
): CultureTopic[] {
  const copy = [...topics];
  if (sortBy === 'title_asc') {
    return copy.sort((a, b) => a.title.localeCompare(b.title));
  }
  if (sortBy === 'read_time') {
    return copy.sort((a, b) => a.readTimeMinutes - b.readTimeMinutes);
  }
  if (sortBy === 'xp_desc') {
    return copy.sort((a, b) => b.xpReward - a.xpReward);
  }
  // 'popular': prioritize higher questionCount & xpReward
  return copy.sort(
    (a, b) => b.questionCount - a.questionCount || b.xpReward - a.xpReward
  );
}

export function shuffleQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  const uniqueMap = new Map<string, QuizQuestion>();
  for (const q of questions) {
    if (!uniqueMap.has(q.id)) {
      uniqueMap.set(q.id, q);
    }
  }
  const copy = Array.from(uniqueMap.values());
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffleQuestionOptions(question: QuizQuestion): QuizQuestion {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));

  for (let i = indexed.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }

  return {
    ...question,
    options: indexed.map((item) => item.text),
    correctIndex: indexed.findIndex((item) => item.isCorrect),
  };
}
