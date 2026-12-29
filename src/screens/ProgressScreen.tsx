import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ThemeToggleButton } from '../components';
import { Radii, Spacing, Typography } from '../constants';
import { quizService, topicService } from '../services';
import { useProgressStore, useTheme } from '../stores';
import { calculateAccuracy, formatDuration, getRankForXp } from '../utils';

export function ProgressScreen() {
  const { colors } = useTheme();
  const progress = useProgressStore();
  const { xp, streakDays, completedTopicIds, quizHistory } = progress;

  const allTopics = topicService.getAllTopics();
  const badges = quizService.evaluateBadges(progress);
  const rank = getRankForXp(xp);
  const topicCompletionPercent = calculateAccuracy(
    completedTopicIds.length,
    allTopics.length
  );

  // Calculate all quiz metrics directly from actual saved quizHistory records
  const stats = useMemo(() => {
    const totalQuizzesAttempted = quizHistory.length;
    const totalQuestionsAnswered = quizHistory.reduce(
      (sum, entry) => sum + entry.answeredCount,
      0
    );
    const correctAnswers = quizHistory.reduce(
      (sum, entry) => sum + entry.correctCount,
      0
    );
    const incorrectAnswers = quizHistory.reduce(
      (sum, entry) => sum + entry.incorrectCount,
      0
    );
    const overallAccuracy = calculateAccuracy(
      correctAnswers,
      totalQuestionsAnswered
    );

    return {
      totalQuizzesAttempted,
      totalQuestionsAnswered,
      correctAnswers,
      incorrectAnswers,
      overallAccuracy,
    };
  }, [quizHistory]);

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Progress Dashboard
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Calculated from your saved learning & quiz records
          </Text>
        </View>
        <ThemeToggleButton />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Mastery & Streak Card */}
        <View
          style={[
            styles.masteryCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.masteryTop}>
            <View>
              <Text style={[styles.rankOverline, { color: colors.coral }]}>
                CURRENT RANK
              </Text>
              <Text style={[styles.rankTitle, { color: colors.textPrimary }]}>
                {rank}
              </Text>
            </View>
            <View
              style={[
                styles.streakBadge,
                { backgroundColor: colors.accentSoft },
              ]}
            >
              <Ionicons name="flame" size={16} color={colors.coral} />
              <Text style={[styles.streakText, { color: colors.textPrimary }]}>
                {streakDays}d streak
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.progressTrack,
              { backgroundColor: colors.surfaceAlt },
            ]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  width: `${topicCompletionPercent}%`,
                  backgroundColor: colors.accent,
                },
              ]}
            />
          </View>
          <Text style={[styles.masterySub, { color: colors.textSecondary }]}>
            {completedTopicIds.length} of {allTopics.length} completed topics ·{' '}
            {xp} total points
          </Text>
        </View>

        {/* Primary Metrics Grid (Calculated from saved records) */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Learning & Quiz Metrics
        </Text>
        <View style={styles.metricsGrid}>
          <View
            style={[
              styles.metricTile,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.metricValue, { color: colors.primary }]}>
              {stats.totalQuizzesAttempted}
            </Text>
            <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
              Quizzes Attempted
            </Text>
          </View>

          <View
            style={[
              styles.metricTile,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.metricValue, { color: colors.primary }]}>
              {stats.totalQuestionsAnswered}
            </Text>
            <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
              Questions Answered
            </Text>
          </View>

          <View
            style={[
              styles.metricTile,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.metricValue, { color: colors.success }]}>
              {stats.correctAnswers}
            </Text>
            <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
              Correct Answers
            </Text>
          </View>

          <View
            style={[
              styles.metricTile,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.metricValue, { color: colors.error }]}>
              {stats.incorrectAnswers}
            </Text>
            <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
              Incorrect Answers
            </Text>
          </View>

          <View
            style={[
              styles.metricTile,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.metricValue, { color: colors.accent }]}>
              {stats.overallAccuracy}%
            </Text>
            <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
              Overall Accuracy
            </Text>
          </View>

          <View
            style={[
              styles.metricTile,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.metricValue, { color: colors.accent }]}>
              {xp}
            </Text>
            <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
              Total Points
            </Text>
          </View>
        </View>

        {/* Completed Topics */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Completed Topics ({completedTopicIds.length}/{allTopics.length})
        </Text>
        <View style={styles.listSection}>
          {completedTopicIds.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text
                style={[styles.emptyText, { color: colors.textSecondary }]}
              >
                No completed topics yet. Read a cultural lesson or pass a quiz
                to track progress!
              </Text>
            </View>
          ) : (
            completedTopicIds.map((topicId) => {
              const topic = topicService.getTopicById(topicId);
              return (
                <TouchableOpacity
                  key={topicId}
                  style={[
                    styles.historyRow,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                    },
                  ]}
                  onPress={() => router.push(`/culture/${topic.id}`)}
                >
                  <Text style={styles.historyEmoji}>{topic.emoji}</Text>
                  <View style={styles.historyInfo}>
                    <Text
                      style={[
                        styles.historyTitle,
                        { color: colors.textPrimary },
                      ]}
                    >
                      {topic.title}
                    </Text>
                    <Text
                      style={[
                        styles.historySub,
                        { color: colors.textSecondary },
                      ]}
                    >
                      {topic.region} · {topic.difficulty}
                    </Text>
                  </View>
                  <Ionicons
                    name="checkmark-circle"
                    size={20}
                    color={colors.success}
                  />
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {/* Quiz History */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Quiz History ({quizHistory.length})
        </Text>
        <View style={styles.listSection}>
          {quizHistory.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text
                style={[styles.emptyText, { color: colors.textSecondary }]}
              >
                No quizzes attempted yet. Take your first quiz in the Quiz tab!
              </Text>
            </View>
          ) : (
            quizHistory.map((entry) => (
              <View
                key={entry.id}
                style={[
                  styles.historyCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                ]}
              >
                <View style={styles.historyCardTop}>
                  <Text
                    style={[
                      styles.historyTitle,
                      { color: colors.textPrimary, flex: 1 },
                    ]}
                    numberOfLines={1}
                  >
                    {entry.title}
                  </Text>
                  <Text
                    style={[styles.historyScore, { color: colors.success }]}
                  >
                    {entry.correctCount}/{entry.totalQuestions} (
                    {entry.accuracy}%)
                  </Text>
                </View>
                <View style={styles.historyCardBottom}>
                  <Text
                    style={[styles.historySub, { color: colors.textMuted }]}
                  >
                    {new Date(entry.completedAt).toLocaleDateString()}
                    {entry.timeTakenSeconds > 0
                      ? ` · ${formatDuration(entry.timeTakenSeconds)}`
                      : ''}
                  </Text>
                  <Text style={[styles.xpBadge, { color: colors.accent }]}>
                    +{entry.xpEarned} pts
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Badges */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Achievement Badges
        </Text>
        <View style={styles.listSection}>
          {badges.map((badge) => (
            <View
              key={badge.id}
              style={[
                styles.badgeRow,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
                !badge.unlocked && styles.badgeLocked,
              ]}
            >
              <View
                style={[
                  styles.badgeIcon,
                  {
                    backgroundColor: badge.unlocked
                      ? colors.accentSoft
                      : colors.surfaceAlt,
                  },
                ]}
              >
                <Ionicons
                  name={badge.icon}
                  size={20}
                  color={badge.unlocked ? colors.accent : colors.textMuted}
                />
              </View>
              <View style={styles.badgeInfo}>
                <Text
                  style={[styles.badgeTitle, { color: colors.textPrimary }]}
                >
                  {badge.title}
                </Text>
                <Text
                  style={[styles.badgeDesc, { color: colors.textSecondary }]}
                >
                  {badge.description}
                </Text>
              </View>
              <Ionicons
                name={
                  badge.unlocked ? 'checkmark-circle' : 'lock-closed-outline'
                }
                size={20}
                color={badge.unlocked ? colors.success : colors.textMuted}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  headerText: {
    flex: 1,
    paddingRight: Spacing.md,
  },
  title: {
    ...Typography.h1,
  },
  subtitle: {
    ...Typography.bodySmall,
    marginTop: 2,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  masteryCard: {
    marginHorizontal: Spacing.xl,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  masteryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  rankOverline: {
    ...Typography.overline,
  },
  rankTitle: {
    ...Typography.h2,
    marginTop: 2,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  streakText: {
    fontSize: 13,
    fontWeight: '800',
  },
  progressTrack: {
    height: 10,
    borderRadius: Radii.pill,
    overflow: 'hidden',
    marginBottom: Spacing.sm + 2,
  },
  progressFill: {
    height: '100%',
    borderRadius: Radii.pill,
  },
  masterySub: {
    ...Typography.caption,
    fontWeight: '400',
  },
  sectionTitle: {
    ...Typography.h2,
    fontSize: 17,
    paddingHorizontal: Spacing.xl,
    marginTop: Spacing.xxl,
    marginBottom: 10,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.xl,
    gap: 10,
  },
  metricTile: {
    width: '48%',
    borderRadius: Radii.md + 2,
    padding: 14,
    borderWidth: 1,
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  metricLabel: {
    ...Typography.caption,
    fontWeight: '500',
    marginTop: 3,
  },
  listSection: {
    paddingHorizontal: Spacing.xl,
    gap: 10,
  },
  emptyCard: {
    borderRadius: Radii.md,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  emptyText: {
    ...Typography.bodySmall,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: Radii.md,
    borderWidth: 1,
  },
  historyEmoji: {
    fontSize: 24,
    marginRight: Spacing.md,
  },
  historyInfo: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  historySub: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
  },
  historyCard: {
    padding: 14,
    borderRadius: Radii.md,
    borderWidth: 1,
    gap: 6,
  },
  historyCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  historyCardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyScore: {
    fontSize: 13,
    fontWeight: '800',
  },
  xpBadge: {
    fontSize: 12,
    fontWeight: '800',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: Radii.md + 2,
    borderWidth: 1,
  },
  badgeLocked: {
    opacity: 0.6,
  },
  badgeIcon: {
    width: 44,
    height: 44,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  badgeInfo: {
    flex: 1,
  },
  badgeTitle: {
    ...Typography.h3,
    fontSize: 15,
  },
  badgeDesc: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
  },
});
