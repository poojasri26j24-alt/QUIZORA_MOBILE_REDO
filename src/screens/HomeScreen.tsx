import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  CulturalIllustration,
  CultureCard,
  StatPill,
  ThemeToggleButton,
} from '../components';
import { APP_CONFIG, Radii, Spacing, Typography } from '../constants';
import { topicService } from '../services';
import { useProgressStore, useTheme } from '../stores';
import { calculateAccuracy } from '../utils';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function HomeScreen() {
  const { colors } = useTheme();
  const progress = useProgressStore();
  const {
    profile,
    xp,
    dailyXpEarned,
    dailyGoalTargetXp,
    streakDays,
    completedTopicIds,
    quizScores,
  } = progress;

  const allTopics = topicService.getAllTopics();
  const spotlight = topicService.getDailySpotlight();
  const continueTopic = topicService.getContinueLearningTopic(progress);
  const recommendedQuizzes = topicService.getRecommendedQuizzes(progress, 3);

  const completionPercent = calculateAccuracy(
    completedTopicIds.length,
    allTopics.length
  );
  const dailyGoalPercent = Math.min(
    100,
    calculateAccuracy(dailyXpEarned, dailyGoalTargetXp)
  );
  const completedQuizRecords = Object.values(quizScores);
  const averageAccuracy =
    completedQuizRecords.length > 0
      ? Math.round(
          completedQuizRecords.reduce((sum, r) => sum + r.accuracy, 0) /
            completedQuizRecords.length
        )
      : 0;

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Welcome Message & Total Points */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={[styles.greetingText, { color: colors.coral }]}>
              {getGreeting()}, {profile.name}
            </Text>
            <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>
              Welcome to {APP_CONFIG.appName}
            </Text>
          </View>
          <View style={styles.statsRow}>
            <StatPill
              icon="flame"
              iconColor={colors.coral}
              label={`${streakDays}d`}
            />
            <StatPill
              icon="sparkles"
              iconColor={colors.accent}
              label={`${xp} pts`}
              variant="accent"
            />
            <ThemeToggleButton />
          </View>
        </View>

        {/* 2. Daily Learning Goal & 3. Learning Progress */}
        <View style={styles.metricsRow}>
          <View
            style={[
              styles.metricCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.metricTop}>
              <Text style={[styles.metricOverline, { color: colors.accent }]}>
                DAILY GOAL
              </Text>
              <Ionicons name="flag-outline" size={16} color={colors.accent} />
            </View>
            <Text style={[styles.metricValue, { color: colors.textPrimary }]}>
              {dailyXpEarned} / {dailyGoalTargetXp} pts
            </Text>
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
                    width: `${dailyGoalPercent}%`,
                    backgroundColor: colors.accent,
                  },
                ]}
              />
            </View>
            <Text style={[styles.metricSub, { color: colors.textSecondary }]}>
              {dailyGoalPercent >= 100
                ? 'Daily goal achieved!'
                : `${dailyGoalTargetXp - Math.min(dailyXpEarned, dailyGoalTargetXp)} pts left today`}
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.metricCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
            activeOpacity={0.85}
            onPress={() => router.push('/(tabs)/progress')}
          >
            <View style={styles.metricTop}>
              <Text style={[styles.metricOverline, { color: colors.primary }]}>
                PROGRESS
              </Text>
              <Ionicons
                name="stats-chart-outline"
                size={16}
                color={colors.primary}
              />
            </View>
            <Text style={[styles.metricValue, { color: colors.textPrimary }]}>
              {completedTopicIds.length}/{allTopics.length} Cultures
            </Text>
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
                    width: `${completionPercent}%`,
                    backgroundColor: colors.primary,
                  },
                ]}
              />
            </View>
            <Text style={[styles.metricSub, { color: colors.textSecondary }]}>
              {completedQuizRecords.length > 0
                ? `${averageAccuracy}% avg accuracy`
                : 'No quizzes taken yet'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 4. Continue Learning */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Continue Learning
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.continueCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
          activeOpacity={0.88}
          onPress={() => router.push(`/culture/${continueTopic.id}`)}
        >
          <CulturalIllustration
            emoji={continueTopic.emoji}
            gradientColors={continueTopic.gradientColors}
            size="sm"
          />
          <View style={styles.continueInfo}>
            <Text style={[styles.continueLabel, { color: colors.coral }]}>
              {completedTopicIds.includes(continueTopic.id)
                ? 'REVIEW MODULE'
                : 'UP NEXT'}
            </Text>
            <Text
              style={[styles.continueTitle, { color: colors.textPrimary }]}
              numberOfLines={1}
            >
              {continueTopic.title}
            </Text>
            <Text
              style={[styles.continueSub, { color: colors.textSecondary }]}
              numberOfLines={1}
            >
              {continueTopic.region} · {continueTopic.readTimeMinutes} min read
            </Text>
          </View>
          <View
            style={[
              styles.continueArrow,
              { backgroundColor: colors.primarySoft },
            ]}
          >
            <Ionicons name="arrow-forward" size={18} color={colors.primary} />
          </View>
        </TouchableOpacity>

        {/* 5. Daily Challenge */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Daily Challenge
          </Text>
          <TouchableOpacity onPress={() => router.push('/challenges')}>
            <Text style={[styles.sectionLink, { color: colors.primary }]}>
              All challenges
            </Text>
          </TouchableOpacity>
        </View>
        <LinearGradient
          colors={['#1F1630', '#4A3366']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.spotlightCard}
        >
          <View style={styles.spotlightBadge}>
            <Text style={[styles.spotlightBadgeText, { color: colors.accent }]}>
              {spotlight.tag}
            </Text>
          </View>
          <Text style={styles.spotlightTitle}>{spotlight.title}</Text>
          <Text style={styles.spotlightSummary}>{spotlight.summary}</Text>
          <View style={styles.spotlightActions}>
            <TouchableOpacity
              style={[styles.primaryButton, { backgroundColor: colors.accent }]}
              activeOpacity={0.85}
              onPress={() => router.push(`/quiz/${spotlight.moduleId}`)}
            >
              <Text
                style={[styles.primaryButtonText, { color: colors.onAccent }]}
              >
                Accept Challenge
              </Text>
              <Ionicons
                name="arrow-forward"
                size={16}
                color={colors.onAccent}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              activeOpacity={0.85}
              onPress={() => router.push(`/culture/${spotlight.moduleId}`)}
            >
              <Ionicons name="book-outline" size={16} color="#FFFFFF" />
              <Text style={styles.secondaryButtonText}>Read Story</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* 6. Explore Culture and Heritage */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Explore Culture & Heritage
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.exploreBanner,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
          activeOpacity={0.88}
          onPress={() => router.push('/(tabs)/learn')}
        >
          <View
            style={[
              styles.exploreIconWrap,
              { backgroundColor: colors.accentSoft },
            ]}
          >
            <Ionicons name="earth-outline" size={24} color={colors.accent} />
          </View>
          <View style={styles.exploreTextWrap}>
            <Text style={[styles.exploreTitle, { color: colors.textPrimary }]}>
              Browse All World Regions
            </Text>
            <Text
              style={[styles.exploreSub, { color: colors.textSecondary }]}
            >
              Asia, Europe, Americas & Africa · {allTopics.length} curated
              lessons
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </TouchableOpacity>

        {/* 7. Popular Topics */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Popular Topics
          </Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/learn')}>
            <Text style={[styles.sectionLink, { color: colors.primary }]}>
              See all
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {allTopics.map((topic) => (
            <CultureCard
              key={topic.id}
              topic={topic}
              isCompleted={completedTopicIds.includes(topic.id)}
              onPress={() => router.push(`/culture/${topic.id}`)}
            />
          ))}
        </ScrollView>

        {/* 8. Recommended Quizzes */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Recommended Quizzes
          </Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/quiz')}>
            <Text style={[styles.sectionLink, { color: colors.primary }]}>
              All quizzes
            </Text>
          </TouchableOpacity>
        </View>
        {recommendedQuizzes.map((topic) => {
          const scoreRecord = quizScores[topic.id];
          return (
            <TouchableOpacity
              key={topic.id}
              style={[
                styles.challengeRow,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
              activeOpacity={0.85}
              onPress={() => router.push(`/quiz/${topic.id}`)}
            >
              <View
                style={[
                  styles.challengeIconBox,
                  { backgroundColor: colors.surfaceAlt },
                ]}
              >
                <Text style={styles.challengeEmoji}>{topic.emoji}</Text>
              </View>
              <View style={styles.challengeInfo}>
                <Text
                  style={[styles.challengeTitle, { color: colors.textPrimary }]}
                >
                  {topic.title}
                </Text>
                <Text
                  style={[
                    styles.challengeMeta,
                    { color: colors.textSecondary },
                  ]}
                >
                  {scoreRecord
                    ? `Best: ${scoreRecord.score}/${scoreRecord.total} (${scoreRecord.accuracy}%)`
                    : `${topic.difficulty} · ${topic.questionCount} Qs · +${topic.xpReward} pts`}
                </Text>
              </View>
              <View
                style={[styles.playPill, { backgroundColor: colors.primary }]}
              >
                <Ionicons name="play" size={14} color={colors.onPrimary} />
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  headerLeft: {
    flex: 1,
    paddingRight: Spacing.sm,
  },
  greetingText: {
    ...Typography.overline,
  },
  brandTitle: {
    ...Typography.h1,
    fontSize: 21,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricsRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  metricCard: {
    flex: 1,
    borderRadius: Radii.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
  },
  metricTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  metricOverline: {
    ...Typography.overline,
  },
  metricValue: {
    ...Typography.h3,
    fontSize: 15,
    marginBottom: Spacing.sm,
  },
  progressTrack: {
    height: 7,
    borderRadius: Radii.pill,
    overflow: 'hidden',
    marginBottom: Spacing.xs + 2,
  },
  progressFill: {
    height: '100%',
    borderRadius: Radii.pill,
  },
  metricSub: {
    ...Typography.caption,
    fontSize: 11,
    fontWeight: '400',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: Spacing.xl,
    marginTop: Spacing.xxl,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h2,
  },
  sectionLink: {
    ...Typography.caption,
    fontWeight: '700',
  },
  continueCard: {
    marginHorizontal: Spacing.xl,
    borderRadius: Radii.lg,
    padding: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  continueInfo: {
    flex: 1,
  },
  continueLabel: {
    ...Typography.overline,
    marginBottom: 2,
  },
  continueTitle: {
    ...Typography.h3,
  },
  continueSub: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
  },
  continueArrow: {
    width: 38,
    height: 38,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spotlightCard: {
    marginHorizontal: Spacing.xl,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    elevation: 3,
    shadowColor: '#1A1423',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
  },
  spotlightBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(245, 166, 35, 0.18)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    marginBottom: 10,
  },
  spotlightBadgeText: {
    ...Typography.overline,
  },
  spotlightTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  spotlightSummary: {
    fontSize: 14,
    lineHeight: 20,
    color: '#E6DFEE',
    marginBottom: 18,
  },
  spotlightActions: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radii.md,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radii.md,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  exploreBanner: {
    marginHorizontal: Spacing.xl,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  exploreIconWrap: {
    width: 46,
    height: 46,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exploreTextWrap: {
    flex: 1,
  },
  exploreTitle: {
    ...Typography.h3,
    fontSize: 15,
  },
  exploreSub: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
  },
  horizontalList: {
    paddingHorizontal: Spacing.xl,
    gap: 14,
  },
  challengeRow: {
    marginHorizontal: Spacing.xl,
    marginBottom: 10,
    borderRadius: Radii.md + 2,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  challengeIconBox: {
    width: 46,
    height: 46,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  challengeEmoji: {
    fontSize: 24,
  },
  challengeInfo: {
    flex: 1,
  },
  challengeTitle: {
    ...Typography.h3,
    fontSize: 15,
  },
  challengeMeta: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
  },
  playPill: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
