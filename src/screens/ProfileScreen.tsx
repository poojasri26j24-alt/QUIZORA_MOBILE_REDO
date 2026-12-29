import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Radii, Spacing, Typography } from '../constants';
import { quizService, topicService } from '../services';
import { useProgressStore, useTheme } from '../stores';
import { getRankForXp } from '../utils';

export function ProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const progress = useProgressStore();
  const { xp, streakDays, completedTopicIds, quizScores } = progress;
  const allTopics = topicService.getAllTopics();
  const rank = getRankForXp(xp);
  const badges = quizService.evaluateBadges(progress);

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['#1F1630', '#4A3366']}
          style={styles.profileBanner}
        >
          <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
            <Text style={[styles.avatarText, { color: colors.onAccent }]}>
              Q
            </Text>
          </View>
          <Text style={styles.userName}>Quizora Explorer</Text>
          <View style={styles.rankPill}>
            <Ionicons name="ribbon-outline" size={14} color={colors.accent} />
            <Text style={[styles.rankText, { color: colors.accent }]}>
              {rank}
            </Text>
          </View>
        </LinearGradient>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.statValue, { color: colors.primary }]}>
              {xp}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Total XP
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.statValue, { color: colors.primary }]}>
              {streakDays}d
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Streak
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.statValue, { color: colors.primary }]}>
              {completedTopicIds.length}/{allTopics.length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Cultures
            </Text>
          </View>
        </View>

        {/* Appearance Toggle */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Appearance
        </Text>
        <View style={styles.listSection}>
          <View
            style={[
              styles.themeRow,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View
              style={[
                styles.badgeIcon,
                { backgroundColor: colors.primarySoft },
              ]}
            >
              <Ionicons
                name={isDark ? 'moon-outline' : 'sunny-outline'}
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.badgeInfo}>
              <Text style={[styles.badgeTitle, { color: colors.textPrimary }]}>
                Dark Theme
              </Text>
              <Text style={[styles.badgeDesc, { color: colors.textSecondary }]}>
                {isDark ? 'Midnight Plum active' : 'Soft Parchment active'}
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        {/* Badges Section */}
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
                name={badge.unlocked ? 'checkmark-circle' : 'lock-closed-outline'}
                size={20}
                color={badge.unlocked ? colors.success : colors.textMuted}
              />
            </View>
          ))}
        </View>

        {/* Quiz History */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Completed Quizzes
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
              <Text style={[styles.badgeDesc, { color: colors.textSecondary }]}>
                No quizzes completed yet. Start exploring to earn XP!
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
                  <Text
                    style={[styles.historyTitle, { color: colors.textPrimary }]}
                  >
                    {topic.title}
                  </Text>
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
  scrollContent: {
    paddingBottom: 32,
  },
  profileBanner: {
    margin: Spacing.xl,
    borderRadius: Radii.xl,
    padding: Spacing.xxl,
    alignItems: 'center',
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '800',
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  rankPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  rankText: {
    fontSize: 12,
    fontWeight: '700',
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: Radii.md + 2,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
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
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: Radii.md + 2,
    borderWidth: 1,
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
    fontSize: 22,
    marginRight: Spacing.md,
  },
  historyTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  historyScore: {
    fontSize: 14,
    fontWeight: '800',
  },
});
