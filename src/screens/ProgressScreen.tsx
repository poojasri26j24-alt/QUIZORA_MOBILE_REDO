import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ThemeToggleButton } from '../components';
import { Radii, Spacing, Typography } from '../constants';
import { quizService, topicService } from '../services';
import { useProgressStore, useTheme } from '../stores';
import { calculateAccuracy, getRankForXp } from '../utils';

export function ProgressScreen() {
  const { colors } = useTheme();
  const progress = useProgressStore();
  const { xp, streakDays, completedTopicIds, quizScores } = progress;
  const allTopics = topicService.getAllTopics();
  const badges = quizService.evaluateBadges(progress);
  const rank = getRankForXp(xp);
  const completionPercent = calculateAccuracy(
    completedTopicIds.length,
    allTopics.length
  );

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Your Progress
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Track mastery, streaks, and quiz scores
          </Text>
        </View>
        <ThemeToggleButton />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Mastery Overview Card */}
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
                styles.percentBadge,
                { backgroundColor: colors.accentSoft },
              ]}
            >
              <Text style={[styles.percentText, { color: colors.accent }]}>
                {completionPercent}%
              </Text>
            </View>
          </View>

          <View
            style={[styles.progressTrack, { backgroundColor: colors.surfaceAlt }]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  width: `${completionPercent}%`,
                  backgroundColor: colors.accent,
                },
              ]}
            />
          </View>
          <Text style={[styles.masterySub, { color: colors.textSecondary }]}>
            {completedTopicIds.length} of {allTopics.length} cultural modules
            completed · {xp} XP · {streakDays}-day streak
          </Text>
        </View>

        {/* Badges */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Cultural Badges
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

        {/* Quiz Scores */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Quiz Performance
        </Text>
        <View style={styles.listSection}>
          {Object.values(quizScores).length === 0 ? (
            <View
              style={[
                styles.historyRow,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[styles.historySub, { color: colors.textSecondary }]}>
                No quizzes completed yet. Take a quiz to see your scores here!
              </Text>
            </View>
          ) : (
            Object.values(quizScores).map((record) => {
              const topic = topicService.getTopicById(record.topicId);
              return (
                <View
                  key={record.topicId}
                  style={[
                    styles.historyRow,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                    },
                  ]}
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
                      style={[styles.historySub, { color: colors.textSecondary }]}
                    >
                      Accuracy: {record.accuracy}%
                    </Text>
                  </View>
                  <Text style={[styles.historyScore, { color: colors.success }]}>
                    {record.score}/{record.total}
                  </Text>
                </View>
              );
            })
          )}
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
  percentBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  percentText: {
    fontSize: 15,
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
  listSection: {
    paddingHorizontal: Spacing.xl,
    gap: 10,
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
  historyScore: {
    fontSize: 15,
    fontWeight: '800',
  },
});
