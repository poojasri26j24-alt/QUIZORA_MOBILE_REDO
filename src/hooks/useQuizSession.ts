import { useMemo, useState } from 'react';
import { quizService, topicService } from '../services';
import { useProgressStore } from '../stores';

export function useQuizSession(topicId: string) {
  const topic = useMemo(() => topicService.getTopicById(topicId), [topicId]);
  const questions = useMemo(
    () => quizService.getQuestionsByTopicId(topic.id),
    [topic.id]
  );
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
      topic.id,
      score,
      questions.length,
      topic.xpReward
    );
    recordQuizCompletion(
      topic.id,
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
        topic.xpReward
      ),
    [topic.id, topic.xpReward, score, questions.length]
  );

  return {
    topic,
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
