import { useEffect, useMemo, useRef, useState } from 'react';
import { Vibration } from 'react-native';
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
  challengeKey?: string;
}

export function useQuizSession({
  moduleId,
  categoryId = 'all',
  difficulty = 'All',
  count,
  timerEnabled = false,
  secondsPerQuestion = 20,
  challengeKey,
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
    [isCustomQuiz, categoryId, topic.id, difficulty, count, attemptSeed]
  );

  const maxXpReward = isCustomQuiz
    ? Math.max(80, questions.length * 40)
    : topic.xpReward;

  const {
    settings,
    recordQuizCompletion,
    completeChallenge,
    completedChallengeIds,
  } = useProgressStore();

  const isChallengeAlreadyClaimed = Boolean(
    challengeKey && completedChallengeIds.includes(challengeKey)
  );

  const startedAtRef = useRef<number>(Date.now());
  const [timeTakenSeconds, setTimeTakenSeconds] = useState(0);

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

  const { correctCount, incorrectCount, unansweredCount } = useMemo(() => {
    let correct = 0;
    let incorrect = 0;
    for (const q of questions) {
      const chosen = answersByQuestionId[q.id];
      if (chosen === undefined) continue;
      if (quizService.evaluateAnswer(q, chosen)) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    }
    const unanswered = Math.max(0, questions.length - correct - incorrect);
    return {
      correctCount: correct,
      incorrectCount: incorrect,
      unansweredCount: unanswered,
    };
  }, [questions, answersByQuestionId]);

  const score = correctCount;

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
    if (settings.soundEnabled) {
      Vibration.vibrate(25);
    }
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
    const elapsed = Math.max(
      1,
      Math.round((Date.now() - startedAtRef.current) / 1000)
    );
    setTimeTakenSeconds(elapsed);

    const result = quizService.buildQuizResult(
      isCustomQuiz ? currentQuestion?.topicId ?? topic.id : topic.id,
      score,
      questions.length,
      maxXpReward
    );

    const historyEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: sessionTitle,
      topicId: result.topicId,
      categoryId: isCustomQuiz ? categoryId : topic.categoryId,
      difficulty,
      totalQuestions: questions.length,
      answeredCount: correctCount + incorrectCount,
      correctCount,
      incorrectCount,
      accuracy: result.accuracy,
      xpEarned: isChallengeAlreadyClaimed ? 0 : result.xpEarned,
      timeTakenSeconds: elapsed,
      completedAt: new Date().toISOString(),
    };

    if (challengeKey) {
      completeChallenge(
        challengeKey,
        historyEntry.xpEarned,
        historyEntry
      );
    } else {
      recordQuizCompletion(
        result.topicId,
        result.score,
        result.total,
        result.xpEarned,
        historyEntry
      );
    }
    setFinished(true);
  };

  const retryQuiz = () => {
    startedAtRef.current = Date.now();
    setTimeTakenSeconds(0);
    setCurrentIndex(0);
    setAnswersByQuestionId({});
    setTimedOutByQuestionId({});
    setSecondsLeft(secondsPerQuestion);
    setFinished(false);
    setAttemptSeed((s) => s + 1);
  };

  const resultSummary = useMemo(() => {
    const base = quizService.buildQuizResult(
      topic.id,
      score,
      questions.length,
      maxXpReward
    );
    return {
      ...base,
      xpEarned: isChallengeAlreadyClaimed ? 0 : base.xpEarned,
    };
  }, [topic.id, maxXpReward, score, questions.length, isChallengeAlreadyClaimed]);

  return {
    sessionTitle,
    questions,
    answersByQuestionId,
    currentIndex,
    currentQuestion,
    selectedOption,
    hasAnswered,
    isTimedOut,
    isCorrect,
    score,
    correctCount,
    incorrectCount,
    unansweredCount,
    timeTakenSeconds,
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
