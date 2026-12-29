import { useEffect, useMemo, useState } from 'react';
import { categoryService, quizService, topicService } from '../services';
import { useProgressStore } from '../stores';
import type { QuizDifficultyFilter } from '../types';

export interface QuizSessionOptions {
  moduleId: string;
  categoryId?: string;
  difficulty?: QuizDifficultyFilter;
  count?: number;
  timerEnabled?: boolean;
  secondsPerQuestion?: number;
}

export function useQuizSession({
  moduleId,
  categoryId = 'all',
  difficulty = 'All',
  count,
  timerEnabled = false,
  secondsPerQuestion = 20,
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

  const [attemptSeed, setAttemptSeed] = useState(0);

  const questions = useMemo(
    () =>
      quizService.getFilteredQuestions({
        categoryId: isCustomQuiz ? categoryId : 'all',
        topicId: isCustomQuiz ? 'all' : topic.id,
        difficulty,
        limit: count,
      }),
    // attemptSeed triggers a fresh random selection & option order on retry
    [isCustomQuiz, categoryId, topic.id, difficulty, count, attemptSeed]
  );

  const maxXpReward = isCustomQuiz
    ? Math.max(80, questions.length * 40)
    : topic.xpReward;

  const { recordQuizCompletion } = useProgressStore();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answersByQuestionId, setAnswersByQuestionId] = useState<
    Record<string, number>
  >({});
  const [timedOutByQuestionId, setTimedOutByQuestionId] = useState<
    Record<string, boolean>
  >({});
  const [secondsLeft, setSecondsLeft] = useState(secondsPerQuestion);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const selectedOption = currentQuestion
    ? answersByQuestionId[currentQuestion.id] ?? null
    : null;
  const isTimedOut = currentQuestion
    ? Boolean(timedOutByQuestionId[currentQuestion.id])
    : false;
  const hasAnswered = selectedOption !== null || isTimedOut;
  const isCorrect =
    selectedOption !== null && currentQuestion
      ? quizService.evaluateAnswer(currentQuestion, selectedOption)
      : false;

  const score = useMemo(
    () =>
      questions.reduce((total, q) => {
        const chosen = answersByQuestionId[q.id];
        return chosen !== undefined && quizService.evaluateAnswer(q, chosen)
          ? total + 1
          : total;
      }, 0),
    [questions, answersByQuestionId]
  );

  // Reset timer when advancing to an unanswered question
  useEffect(() => {
    if (!timerEnabled || finished || !currentQuestion || hasAnswered) {
      return;
    }
    setSecondsLeft(secondsPerQuestion);

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimedOutByQuestionId((map) => ({
            ...map,
            [currentQuestion.id]: true,
          }));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [
    timerEnabled,
    finished,
    currentQuestion?.id,
    hasAnswered,
    secondsPerQuestion,
  ]);

  const selectOption = (optionIndex: number) => {
    if (hasAnswered || !currentQuestion) return;
    setAnswersByQuestionId((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const canGoPrevious = currentIndex > 0 && !timerEnabled;

  const goToPrevious = () => {
    if (!canGoPrevious) return;
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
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
    setAnswersByQuestionId({});
    setTimedOutByQuestionId({});
    setSecondsLeft(secondsPerQuestion);
    setFinished(false);
    setAttemptSeed((s) => s + 1);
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
    isTimedOut,
    isCorrect,
    score,
    secondsLeft,
    timerEnabled,
    canGoPrevious,
    finished,
    resultSummary,
    selectOption,
    goToPrevious,
    goToNext,
    retryQuiz,
  };
}
