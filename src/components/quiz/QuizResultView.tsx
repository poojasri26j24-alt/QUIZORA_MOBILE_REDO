import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { APP_CONFIG, Radii, Spacing, Typography } from '../../constants';
import { useTheme } from '../../stores';
import type { QuizQuestion } from '../../types';
import { formatDuration, getPerformanceMessage } from '../../utils';

interface QuizResultViewProps {
  sessionTitle: string;
  questions: QuizQuestion[];
  answersByQuestionId: Record<string, number>;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  accuracy: number;
  xpEarned: number;
  timeTakenSeconds: number;
  onRetry: () => void;
  onTryAnotherCategory: () => void;
  onReturnHome: () => void;
}

export function QuizResultView({
  sessionTitle,
  questions,
  answersByQuestionId,
  correctCount,
  incorrectCount,
  unansweredCount,
  accuracy,
  xpEarned,
  timeTakenSeconds,
  onRetry,
  onTryAnotherCategory,
  onReturnHome,
}: QuizResultViewProps) {
  const { colors } = useTheme();
  const [showReview, setShowReview] = useState(false);

  const totalQuestions = questions.length;
  const passed = accuracy >= APP_CONFIG.passingAccuracyPercent;
  const performanceMessage = getPerformanceMessage(accuracy);

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Main Result Card */}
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
          {passed ? 'Quiz Complete!' : 'Keep Exploring!'}
        </Text>
        <Text style={[styles.resultSubtitle, { color: colors.textSecondary }]}>
          {sessionTitle}
        </Text>

        {/* Performance Message */}
        <View
          style={[
            styles.messageBox,
            {
              backgroundColor: passed ? colors.successSoft : colors.accentSoft,
              borderColor: passed ? colors.success : colors.accent,
            },
          ]}
        >
          <Text style={[styles.messageText, { color: colors.textPrimary }]}>
            {performanceMessage}
          </Text>
        </View>

        {/* Score, Accuracy & Time Highlight */}
        <View style={styles.primaryStats}>
          <View
            style={[styles.statTile, { backgroundColor: colors.surfaceAlt }]}
          >
            <Text style={[styles.statValue, { color: colors.primary }]}>
              {correctCount}/{totalQuestions}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Total Score
            </Text>
          </View>
          <View
            style={[styles.statTile, { backgroundColor: colors.surfaceAlt }]}
          >
            <Text style={[styles.statValue, { color: colors.primary }]}>
              {accuracy}%
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Accuracy
            </Text>
          </View>
          <View
            style={[styles.statTile, { backgroundColor: colors.surfaceAlt }]}
          >
            <Text style={[styles.statValue, { color: colors.accent }]}>
              +{xpEarned}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              XP Earned
            </Text>
          </View>
        </View>

        {/* Detailed Breakdown */}
        <View
          style={[
            styles.breakdownCard,
            { backgroundColor: colors.background, borderColor: colors.border },
          ]}
        >
          <View style={styles.breakdownRow}>
            <Text
              style={[styles.breakdownLabel, { color: colors.textSecondary }]}
            >
              Total Questions
            </Text>
            <Text
              style={[styles.breakdownValue, { color: colors.textPrimary }]}
            >
              {totalQuestions}
            </Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text
              style={[styles.breakdownLabel, { color: colors.textSecondary }]}
            >
              Correct Answers
            </Text>
            <Text style={[styles.breakdownValue, { color: colors.success }]}>
              {correctCount}
            </Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text
              style={[styles.breakdownLabel, { color: colors.textSecondary }]}
            >
              Incorrect Answers
            </Text>
            <Text style={[styles.breakdownValue, { color: colors.error }]}>
              {incorrectCount}
            </Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text
              style={[styles.breakdownLabel, { color: colors.textSecondary }]}
            >
              Unanswered Questions
            </Text>
            <Text
              style={[styles.breakdownValue, { color: colors.textMuted }]}
            >
              {unansweredCount}
            </Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text
              style={[styles.breakdownLabel, { color: colors.textSecondary }]}
            >
              Time Taken
            </Text>
            <Text
              style={[styles.breakdownValue, { color: colors.textPrimary }]}
            >
              {formatDuration(timeTakenSeconds)}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity
          style={[styles.primaryAction, { backgroundColor: colors.accent }]}
          activeOpacity={0.9}
          onPress={onRetry}
        >
          <Ionicons name="refresh" size={18} color={colors.onAccent} />
          <Text style={[styles.primaryActionText, { color: colors.onAccent }]}>
            Retry Quiz
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.outlineAction,
            {
              backgroundColor: colors.primarySoft,
              borderColor: colors.primary,
            },
          ]}
          activeOpacity={0.85}
          onPress={() => setShowReview((prev) => !prev)}
        >
          <Ionicons
            name={showReview ? 'chevron-up' : 'list-outline'}
            size={18}
            color={colors.primary}
          />
          <Text style={[styles.outlineActionText, { color: colors.primary }]}>
            {showReview ? 'Hide Answer Review' : 'Review Answers'}
          </Text>
        </TouchableOpacity>

        <View style={styles.secondaryRow}>
          <TouchableOpacity
            style={[
              styles.halfAction,
              { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
            ]}
            activeOpacity={0.85}
            onPress={onTryAnotherCategory}
          >
            <Ionicons name="grid-outline" size={16} color={colors.textPrimary} />
            <Text
              style={[styles.halfActionText, { color: colors.textPrimary }]}
            >
              Try Another Category
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.halfAction,
              { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
            ]}
            activeOpacity={0.85}
            onPress={onReturnHome}
          >
            <Ionicons name="home-outline" size={16} color={colors.textPrimary} />
            <Text
              style={[styles.halfActionText, { color: colors.textPrimary }]}
            >
              Return Home
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Review Answers Section */}
      {showReview && (
        <View style={styles.reviewSection}>
          <Text style={[styles.reviewHeading, { color: colors.textPrimary }]}>
            Answer Review ({totalQuestions})
          </Text>
          {questions.map((q, idx) => {
            const chosenIdx = answersByQuestionId[q.id];
            const isUnanswered = chosenIdx === undefined;
            const isRight = !isUnanswered && chosenIdx === q.correctIndex;

            return (
              <View
                key={q.id}
                style={[
                  styles.reviewCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: isRight
                      ? colors.success
                      : isUnanswered
                        ? colors.border
                        : colors.error,
                  },
                ]}
              >
                <View style={styles.reviewTop}>
                  <Text
                    style={[styles.reviewNum, { color: colors.textMuted }]}
                  >
                    Question {idx + 1}
                  </Text>
                  <Text
                    style={[
                      styles.reviewStatus,
                      {
                        color: isRight
                          ? colors.success
                          : isUnanswered
                            ? colors.textMuted
                            : colors.error,
                      },
                    ]}
                  >
                    {isRight
                      ? 'Correct'
                      : isUnanswered
                        ? 'Unanswered'
                        : 'Incorrect'}
                  </Text>
                </View>

                <Text
                  style={[styles.reviewQuestion, { color: colors.textPrimary }]}
                >
                  {q.question}
                </Text>

                {!isUnanswered && !isRight && (
                  <Text
                    style={[styles.reviewAnswerLine, { color: colors.error }]}
                  >
                    Your answer: {q.options[chosenIdx]}
                  </Text>
                )}
                <Text
                  style={[styles.reviewAnswerLine, { color: colors.success }]}
                >
                  Correct answer: {q.options[q.correctIndex]}
                </Text>
                <Text
                  style={[
                    styles.reviewExplanation,
                    { color: colors.textSecondary },
                  ]}
                >
                  {q.explanation}
                </Text>
              </View>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: Spacing.xl,
    paddingBottom: 36,
  },
  resultCard: {
    borderRadius: Radii.xl + 2,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
  },
  resultEmoji: {
    fontSize: 52,
    marginBottom: 8,
  },
  resultTitle: {
    ...Typography.h1,
  },
  resultSubtitle: {
    ...Typography.bodySmall,
    marginTop: 4,
    marginBottom: 14,
    textAlign: 'center',
  },
  messageBox: {
    width: '100%',
    borderRadius: Radii.md,
    padding: Spacing.md,
    borderWidth: 1,
    marginBottom: 16,
  },
  messageText: {
    ...Typography.bodySmall,
    fontWeight: '600',
    textAlign: 'center',
  },
  primaryStats: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginBottom: 16,
  },
  statTile: {
    flex: 1,
    borderRadius: Radii.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 19,
    fontWeight: '800',
  },
  statLabel: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
  },
  breakdownCard: {
    width: '100%',
    borderRadius: Radii.md,
    padding: Spacing.md + 2,
    borderWidth: 1,
    gap: 8,
    marginBottom: 20,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  breakdownLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  breakdownValue: {
    fontSize: 14,
    fontWeight: '800',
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
  outlineAction: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: Radii.md,
    borderWidth: 1,
    marginBottom: 10,
  },
  outlineActionText: {
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  halfAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: Radii.md,
    borderWidth: 1,
  },
  halfActionText: {
    fontSize: 12,
    fontWeight: '700',
  },
  reviewSection: {
    marginTop: Spacing.xxl,
    gap: Spacing.md,
  },
  reviewHeading: {
    ...Typography.h2,
  },
  reviewCard: {
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1.5,
  },
  reviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  reviewNum: {
    ...Typography.overline,
  },
  reviewStatus: {
    fontSize: 12,
    fontWeight: '800',
  },
  reviewQuestion: {
    ...Typography.h3,
    fontSize: 15,
    marginBottom: 8,
  },
  reviewAnswerLine: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  reviewExplanation: {
    ...Typography.bodySmall,
    marginTop: 4,
  },
});
