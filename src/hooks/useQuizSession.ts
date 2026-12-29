import { useMemo, useState } from 'react';
import { categoryService, quizService, topicService } from '../services';
import { useProgressStore } from '../stores';
import type { QuizDifficultyFilter } from '../types';

export interface QuizSessionOptions {
  moduleId: string;
  categoryId?: string;
  difficulty?: QuizDifficultyFilter;
  count?: number;
}

export function useQuizSession({
  moduleId,
  categoryId = 'all',
  difficulty = 'All',
  count,
}: QuizSessionOptions) {
  const isCustomQuiz = moduleId === 'custom';
  const topic = useMemo(
    () => topicService.getTopicById(isCustomQuiz ? 'indian-heritage' : moduleId),
    [isCustomQuiz, moduleId]
  );

  const sessionTitle = useMemo(() => {
    if (!isCustomQuiz) return `${topic.emoji} ${topic.title}`;
    if (categoryId !== 'all') {
      const cat = categoryService.getCategoryById(categoryId);
      return `${cat.emoji} ${cat.title} (${difficulty})`;
    }
    return `🌍 Cultural Mix (${difficulty})`;
  }, [isCustomQuiz, topic, categoryId, difficulty]);

  const questions = useMemo(
    () =>
      quizService.getFilteredQuestions({
        categoryId: isCustomQuiz ? categoryId : 'all',
        topicId: isCustomQuiz ? 'all' : topic.id,
        difficulty,
        limit: count,
      }),
    [isCustomQuiz, categoryId, topic.id, difficulty, count]
  );

  const maxXpReward = isCustomQuiz
    ? Math.max(80, questions.length * 40)
    : topic.xpReward;

  const { recordQuizCompletion } = useProgressStore();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect =
    hasAnswered && currentQuestion
      ? quizService.evaluateAnswer(currentQuestion, selectedOption)
      : false;

  const selectOption = (optionIndex: number) => {
    if (hasAnswered || !currentQuestion) return;
    setSelectedOption(optionIndex);
    if (quizService.evaluateAnswer(currentQuestion, optionIndex)) {
      setScore((prev) => prev + 1);
    }
  };

  const goToNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      return;
    }
    const result = quizService.buildQuizResult(
      isCustomQuiz ? currentQuestion?.topicId ?? topic.id : topic.id,
      score,
      questions.length,
      maxXpReward
    );
    recordQuizCompletion(
      result.topicId,
      result.score,
      result.total,
      result.xpEarned
    );
    setFinished(true);
  };

  const retryQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const resultSummary = useMemo(
    () =>
      quizService.buildQuizResult(
        topic.id,
        score,
        questions.length,
        maxXpReward
      ),
    [topic.id, maxXpReward, score, questions.length]
  );

  return {
    sessionTitle,
    questions,
    currentIndex,
    currentQuestion,
    selectedOption,
    hasAnswered,
    isCorrect,
    score,
    finished,
    resultSummary,
    selectOption,
    goToNext,
    retryQuiz,
  };
}
