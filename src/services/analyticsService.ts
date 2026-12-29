import { CULTURAL_CATEGORIES, CULTURE_TOPICS } from '../data';
import type { QuizHistoryEntry } from '../types';
import { calculateAccuracy } from '../utils';

export interface CategoryPerformanceItem {
  categoryId: string;
  title: string;
  emoji: string;
  attempts: number;
  accuracy: number;
}

export interface DifficultyPerformanceItem {
  label: string;
  attempts: number;
  accuracy: number;
}

export interface WeeklyActivityDay {
  dateKey: string;
  label: string;
  quizzes: number;
  xp: number;
}

export interface ScoreTrendResult {
  points: { label: string; accuracy: number }[];
  delta: number | null;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const analyticsService = {
  getCategoryPerformance(
    quizHistory: QuizHistoryEntry[]
  ): CategoryPerformanceItem[] {
    const grouped = new Map<
      string,
      { attempts: number; correct: number; answered: number }
    >();

    for (const entry of quizHistory) {
      const topic = CULTURE_TOPICS.find((t) => t.id === entry.topicId);
      const catId =
        entry.categoryId && entry.categoryId !== 'all'
          ? entry.categoryId
          : topic?.categoryId ?? 'world-culture';

      const prev = grouped.get(catId) ?? {
        attempts: 0,
        correct: 0,
        answered: 0,
      };
      grouped.set(catId, {
        attempts: prev.attempts + 1,
        correct: prev.correct + entry.correctCount,
        answered: prev.answered + entry.answeredCount,
      });
    }

    return CULTURAL_CATEGORIES.filter((cat) => grouped.has(cat.id)).map(
      (cat) => {
        const stats = grouped.get(cat.id)!;
        return {
          categoryId: cat.id,
          title: cat.title,
          emoji: cat.emoji,
          attempts: stats.attempts,
          accuracy: calculateAccuracy(stats.correct, stats.answered),
        };
      }
    );
  },

  getAccuracyByDifficulty(
    quizHistory: QuizHistoryEntry[]
  ): DifficultyPerformanceItem[] {
    const buckets: Record<
      string,
      { attempts: number; correct: number; answered: number }
    > = {
      Easy: { attempts: 0, correct: 0, answered: 0 },
      Medium: { attempts: 0, correct: 0, answered: 0 },
      Hard: { attempts: 0, correct: 0, answered: 0 },
      Mixed: { attempts: 0, correct: 0, answered: 0 },
    };

    for (const entry of quizHistory) {
      const key =
        entry.difficulty && entry.difficulty !== 'All'
          ? entry.difficulty
          : 'Mixed';
      if (!buckets[key]) {
        buckets[key] = { attempts: 0, correct: 0, answered: 0 };
      }
      buckets[key].attempts += 1;
      buckets[key].correct += entry.correctCount;
      buckets[key].answered += entry.answeredCount;
    }

    return Object.entries(buckets).map(([label, stats]) => ({
      label,
      attempts: stats.attempts,
      accuracy: calculateAccuracy(stats.correct, stats.answered),
    }));
  },

  getWeeklyActivity(quizHistory: QuizHistoryEntry[]): WeeklyActivityDay[] {
    const days: WeeklyActivityDay[] = [];
    const now = new Date();

    for (let offset = 6; offset >= 0; offset -= 1) {
      const d = new Date(now);
      d.setDate(now.getDate() - offset);
      const dateKey = d.toISOString().slice(0, 10);
      const label = offset === 0 ? 'Today' : WEEKDAYS[d.getDay()];

      const matching = quizHistory.filter(
        (entry) => entry.completedAt.slice(0, 10) === dateKey
      );
      days.push({
        dateKey,
        label,
        quizzes: matching.length,
        xp: matching.reduce((sum, e) => sum + e.xpEarned, 0),
      });
    }

    return days;
  },

  getScoreImprovement(quizHistory: QuizHistoryEntry[]): ScoreTrendResult {
    // quizHistory is newest-first; reverse to chronological
    const chronological = [...quizHistory].slice(0, 8).reverse();
    const points = chronological.map((entry, idx) => ({
      label: `#${idx + 1}`,
      accuracy: entry.accuracy,
    }));

    const delta =
      points.length >= 2
        ? points[points.length - 1].accuracy - points[0].accuracy
        : null;

    return { points, delta };
  },
};
