import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { QuizOptionButton, QuizProgressBar } from '../components';
import { APP_CONFIG, Radii, Spacing, Typography } from '../constants';
import { useQuizSession } from '../hooks';
import { useTheme } from '../stores';
import type { QuizDifficultyFilter } from '../types';

interface QuizPlayScreenProps {
  moduleId: string;
  categoryId?: string;
  difficulty?: QuizDifficultyFilter;
  count?: number;
  timerEnabled?: boolean;
}

export function QuizPlayScreen({
  moduleId,
  categoryId,
  difficulty,
  count,
  timerEnabled = false,
}: QuizPlayScreenProps) {
  const { colors } = useTheme();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/quiz');
    }
  };

  const {
    sessionTitle,
    questions,
    currentIndex,
    currentQuestion,
    selectedOption,
    hasAnswered,
    isTimedOut,
    isCorrect,
    secondsLeft,
    canGoPrevious,
    finished,
    resultSummary,
    selectOption,
    goToPrevious,
    goToNext,
    retryQuiz,
  } = useQuizSession({
    moduleId,
    categoryId,
    difficulty,
    count,
    timerEnabled,
  });

  if (finished) {
    const passed = resultSummary.accuracy >= APP_CONFIG.passingAccuracyPercent;
    return (
      <SafeAreaView
        style={[styles.safeArea, { backgroundColor: colors.background }]}
      >
        <View style={styles.resultContainer}>
          <View
            style={[
              styles.resultCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={styles.resultEmoji}>{passed ? '🏆' : '🌍'}</Text>
            <Text style={[styles.resultTitle, { color: colors.textPrimary }]}>
              {passed ? 'Cultural Master!' : 'Great Effort!'}
            </Text>
            <Text
              style={[styles.resultSubtitle, { color: colors.textSecondary }]}
            >
              {sessionTitle}
            </Text>

            <View style={styles.resultStats}>
              <View
                style={[
                  styles.resultStatBox,
                  { backgroundColor: colors.surfaceAlt },
                ]}
              >
                <Text
                  style={[styles.resultStatValue, { color: colors.primary }]}
                >
                  {resultSummary.score}/{resultSummary.total}
                </Text>
                <Text
                  style={[
                    styles.resultStatLabel,
                    { color: colors.textSecondary },
                  ]}
                >
                  Score
                </Text>
              </View>
              <View
                style={[
                  styles.resultStatBox,
                  { backgroundColor: colors.surfaceAlt },
                ]}
              >
                <Text
                  style={[styles.resultStatValue, { color: colors.primary }]}
                >
                  {resultSummary.accuracy}%
                </Text>
                <Text
                  style={[
                    styles.resultStatLabel,
                    { color: colors.textSecondary },
                  ]}
                >
                  Accuracy
                </Text>
              </View>
              <View
                style={[
                  styles.resultStatBox,
                  { backgroundColor: colors.surfaceAlt },
                ]}
              >
                <Text
                  style={[styles.resultStatValue, { color: colors.accent }]}
                >
                  +{resultSummary.xpEarned}
                </Text>
                <Text
                  style={[
                    styles.resultStatLabel,
                    { color: colors.textSecondary },
                  ]}
                >
                  XP Earned
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.primaryAction, { backgroundColor: colors.accent }]}
              onPress={retryQuiz}
            >
              <Ionicons name="refresh" size={18} color={colors.onAccent} />
              <Text
                style={[styles.primaryActionText, { color: colors.onAccent }]}
              >
                Play Again
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryAction}
              onPress={handleBack}
            >
              <Text
                style={[styles.secondaryActionText, { color: colors.primary }]}
              >
                Back to QUIZORA
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (!currentQuestion) {
    return (
      <SafeAreaView
        style={[styles.safeArea, { backgroundColor: colors.background }]}
      >
        <View style={styles.resultContainer}>
          <View
            style={[
              styles.resultCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <Ionicons
              name="help-circle-outline"
              size={44}
              color={colors.textMuted}
            />
            <Text style={[styles.resultTitle, { color: colors.textPrimary }]}>
              No Questions Found
            </Text>
            <Text
              style={[styles.resultSubtitle, { color: colors.textSecondary }]}
            >
              Try selecting a different difficulty or category.
            </Text>
            <TouchableOpacity
              style={[
                styles.primaryAction,
                { backgroundColor: colors.primary },
              ]}
              onPress={handleBack}
            >
              <Text
                style={[styles.primaryActionText, { color: colors.onPrimary }]}
              >
                Back to Quiz Hub
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <QuizProgressBar
        current={currentIndex}
        total={questions.length}
        onClose={handleBack}
      />

      <ScrollView
        contentContainerStyle={styles.quizContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.metaRow}>
          <Text style={[styles.moduleLabel, { color: colors.coral }]}>
            {sessionTitle}
          </Text>
          <View style={styles.badgesRight}>
            {timerEnabled && (
              <View
                style={[
                  styles.timerBadge,
                  {
                    backgroundColor:
                      secondsLeft <= 5 ? colors.errorSoft : colors.accentSoft,
                  },
                ]}
              >
                <Ionicons
                  name="timer-outline"
                  size={13}
                  color={secondsLeft <= 5 ? colors.error : colors.accent}
                />
                <Text
                  style={[
                    styles.timerText,
                    {
                      color: secondsLeft <= 5 ? colors.error : colors.accent,
                    },
                  ]}
                >
                  {secondsLeft}s
                </Text>
              </View>
            )}
            <View
              style={[
                styles.diffBadge,
                { backgroundColor: colors.primarySoft },
              ]}
            >
              <Text style={[styles.diffText, { color: colors.primary }]}>
                {currentQuestion.difficulty}
              </Text>
            </View>
          </View>
        </View>

        <Text style={[styles.questionNumber, { color: colors.textMuted }]}>
          Question {currentIndex + 1} of {questions.length}
        </Text>
        <Text style={[styles.questionText, { color: colors.textPrimary }]}>
          {currentQuestion.question}
        </Text>

        <View style={styles.optionsList}>
          {currentQuestion.options.map((option, idx) => (
            <QuizOptionButton
              key={option}
              index={idx}
              label={option}
              hasAnswered={hasAnswered}
              isSelected={selectedOption === idx}
              isCorrectOption={idx === currentQuestion.correctIndex}
              onPress={() => selectOption(idx)}
            />
          ))}
        </View>

        {hasAnswered && (
          <View
            style={[
              styles.feedbackBox,
              {
                backgroundColor: isCorrect
                  ? colors.successSoft
                  : colors.errorSoft,
                borderColor: isCorrect ? colors.success : colors.error,
              },
            ]}
          >
            <View style={styles.feedbackHeader}>
              <Ionicons
                name={isCorrect ? 'checkmark-circle' : 'close-circle'}
                size={20}
                color={isCorrect ? colors.success : colors.error}
              />
              <Text
                style={[
                  styles.feedbackTitle,
                  { color: isCorrect ? colors.success : colors.error },
                ]}
              >
                {isCorrect
                  ? 'Correct!'
                  : isTimedOut
                    ? 'Time’s Up — Incorrect'
                    : 'Incorrect'}
              </Text>
            </View>
            <Text
              style={[styles.feedbackBody, { color: colors.textPrimary }]}
            >
              {currentQuestion.explanation}
            </Text>
          </View>
        )}
      </ScrollView>

      {(hasAnswered || canGoPrevious) && (
        <View
          style={[
            styles.bottomBar,
            {
              backgroundColor: colors.surface,
              borderTopColor: colors.border,
            },
          ]}
        >
          {canGoPrevious && (
            <TouchableOpacity
              style={[
                styles.prevButton,
                {
                  backgroundColor: colors.surfaceAlt,
                  borderColor: colors.border,
                },
              ]}
              onPress={goToPrevious}
            >
              <Ionicons
                name="arrow-back"
                size={18}
                color={colors.textPrimary}
              />
              <Text
                style={[styles.prevButtonText, { color: colors.textPrimary }]}
              >
                Previous
              </Text>
            </TouchableOpacity>
          )}

          {hasAnswered && (
            <TouchableOpacity
              style={[styles.nextButton, { backgroundColor: colors.primary }]}
              onPress={goToNext}
            >
              <Text
                style={[styles.nextButtonText, { color: colors.onPrimary }]}
              >
                {currentIndex + 1 < questions.length
                  ? 'Next Question'
                  : 'See Results'}
              </Text>
              <Ionicons
                name="arrow-forward"
                size={18}
                color={colors.onPrimary}
              />
            </TouchableOpacity>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  quizContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: 10,
    paddingBottom: 28,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    gap: Spacing.sm,
  },
  moduleLabel: {
    ...Typography.caption,
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  badgesRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  timerText: {
    fontSize: 11,
    fontWeight: '800',
  },
  diffBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  diffText: {
    fontSize: 11,
    fontWeight: '700',
  },
  questionNumber: {
    ...Typography.overline,
    marginBottom: 6,
  },
  questionText: {
    fontSize: 21,
    fontWeight: '800',
    lineHeight: 29,
    marginBottom: 24,
  },
  optionsList: {
    gap: 12,
  },
  feedbackBox: {
    marginTop: 20,
    borderRadius: Radii.md + 2,
    padding: 16,
    borderWidth: 1.5,
  },
  feedbackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  feedbackTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  feedbackBody: {
    ...Typography.bodySmall,
  },
  bottomBar: {
    flexDirection: 'row',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderTopWidth: 1,
  },
  prevButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: Radii.md + 2,
    borderWidth: 1,
  },
  prevButtonText: {
    fontSize: 15,
    fontWeight: '700',
  },
  nextButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: Radii.md + 2,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  resultCard: {
    borderRadius: Radii.xl + 2,
    padding: Spacing.xxl,
    alignItems: 'center',
    borderWidth: 1,
  },
  resultEmoji: {
    fontSize: 56,
    marginBottom: 10,
  },
  resultTitle: {
    ...Typography.h1,
  },
  resultSubtitle: {
    ...Typography.bodySmall,
    marginTop: 4,
    marginBottom: 22,
    textAlign: 'center',
  },
  resultStats: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginBottom: 24,
  },
  resultStatBox: {
    flex: 1,
    borderRadius: Radii.md,
    paddingVertical: 14,
    alignItems: 'center',
  },
  resultStatValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  resultStatLabel: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
  },
  primaryAction: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: Radii.md,
    marginBottom: 10,
  },
  primaryActionText: {
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryAction: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 12,
  },
  secondaryActionText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
