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
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CultureCard, StatPill, ThemeToggleButton } from '../components';
import { APP_CONFIG, Radii, Spacing, Typography } from '../constants';
import { topicService } from '../services';
import { useProgressStore, useTheme } from '../stores';
import type { RootStackParamList } from '../types';
import { calculateAccuracy } from '../utils';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const navigation = useNavigation<NavProp>();
  const { colors } = useTheme();
  const { xp, streakDays, completedTopicIds } = useProgressStore();

  const allTopics = topicService.getAllTopics();
  const spotlight = topicService.getDailySpotlight();
  const challenges = topicService.getFeaturedChallenges(3);
  const completionPercent = calculateAccuracy(
    completedTopicIds.length,
    allTopics.length
  );

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Brand Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.brandTag, { color: colors.coral }]}>
              {APP_CONFIG.tagline}
            </Text>
            <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>
              {APP_CONFIG.appName}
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
              label={`${xp} XP`}
              variant="accent"
            />
            <ThemeToggleButton />
          </View>
        </View>

        {/* Daily Cultural Spotlight Card */}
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
              style={[
                styles.primaryButton,
                { backgroundColor: colors.accent },
              ]}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('CultureDetail', {
                  moduleId: spotlight.moduleId,
                })
              }
            >
              <Text
                style={[styles.primaryButtonText, { color: colors.onAccent }]}
              >
                Read Story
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
              onPress={() =>
                navigation.navigate('QuizPlay', { moduleId: spotlight.moduleId })
              }
            >
              <Ionicons name="play-circle-outline" size={18} color="#FFFFFF" />
              <Text style={styles.secondaryButtonText}>Quick Quiz</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Learning Progress Summary */}
        <View
          style={[
            styles.progressBanner,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.progressTextGroup}>
            <Text
              style={[styles.progressHeading, { color: colors.textPrimary }]}
            >
              Your Cultural Journey
            </Text>
            <Text
              style={[styles.progressSubtext, { color: colors.textSecondary }]}
            >
              {completedTopicIds.length} of {allTopics.length} world cultures
              explored
            </Text>
          </View>
          <View
            style={[
              styles.progressCircle,
              {
                backgroundColor: colors.accentSoft,
                borderColor: colors.accent,
              },
            ]}
          >
            <Text
              style={[styles.progressPercent, { color: colors.textPrimary }]}
            >
              {completionPercent}%
            </Text>
          </View>
        </View>

        {/* Featured Cultural Journeys */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Featured Cultures
          </Text>
          <Text style={[styles.sectionCaption, { color: colors.textMuted }]}>
            Tap to learn & quiz
          </Text>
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
              onPress={() =>
                navigation.navigate('CultureDetail', { moduleId: topic.id })
              }
            />
          ))}
        </ScrollView>

        {/* Quick Interactive Challenges */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Interactive Challenges
          </Text>
        </View>

        {challenges.map((topic) => (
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
            onPress={() =>
              navigation.navigate('QuizPlay', { moduleId: topic.id })
            }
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
                style={[styles.challengeMeta, { color: colors.textSecondary }]}
              >
                {topic.difficulty} · {topic.questionCount} Questions ·{' '}
                {topic.xpReward} XP
              </Text>
            </View>
            <View
              style={[styles.playPill, { backgroundColor: colors.primary }]}
            >
              <Ionicons name="play" size={14} color={colors.onPrimary} />
            </View>
          </TouchableOpacity>
        ))}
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
  brandTag: {
    ...Typography.overline,
  },
  brandTitle: {
    ...Typography.brand,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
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
    fontSize: 21,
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
  progressBanner: {
    marginHorizontal: Spacing.xl,
    marginTop: 18,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
  },
  progressTextGroup: {
    flex: 1,
    paddingRight: Spacing.md,
  },
  progressHeading: {
    ...Typography.h3,
    fontSize: 15,
  },
  progressSubtext: {
    ...Typography.bodySmall,
    marginTop: 2,
  },
  progressCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  progressPercent: {
    fontSize: 14,
    fontWeight: '800',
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
  sectionCaption: {
    ...Typography.caption,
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
