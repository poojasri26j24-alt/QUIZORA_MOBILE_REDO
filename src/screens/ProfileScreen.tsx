import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { CULTURE_MODULES } from '../data/culturalData';
import { useProgress } from '../context/ProgressContext';

export function ProfileScreen() {
  const { xp, streakDays, completedModuleIds, quizScores } = useProgress();

  const rank =
    xp >= 500 ? 'Cultural Ambassador' : xp >= 300 ? 'Heritage Explorer' : 'Curious Traveler';

  const badges = [
    {
      id: 'first-step',
      title: 'First Journey',
      desc: 'Completed your first cultural quiz',
      unlocked: completedModuleIds.length >= 1,
      icon: 'compass' as const,
    },
    {
      id: 'streak',
      title: '3-Day Streak',
      desc: 'Learned culture 3 days in a row',
      unlocked: streakDays >= 3,
      icon: 'flame' as const,
    },
    {
      id: 'globetrotter',
      title: 'Globetrotter',
      desc: 'Explore 3 or more world cultures',
      unlocked: completedModuleIds.length >= 3,
      icon: 'earth' as const,
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={[Colors.primaryDark, Colors.primary]}
          style={styles.profileBanner}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>Q</Text>
          </View>
          <Text style={styles.userName}>Quizora Explorer</Text>
          <View style={styles.rankPill}>
            <Ionicons name="ribbon" size={14} color={Colors.accent} />
            <Text style={styles.rankText}>{rank}</Text>
          </View>
        </LinearGradient>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{xp}</Text>
            <Text style={styles.statLabel}>Total XP</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{streakDays}d</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {completedModuleIds.length}/{CULTURE_MODULES.length}
            </Text>
            <Text style={styles.statLabel}>Cultures</Text>
          </View>
        </View>

        {/* Badges Section */}
        <Text style={styles.sectionTitle}>Cultural Badges</Text>
        <View style={styles.badgesList}>
          {badges.map((b) => (
            <View
              key={b.id}
              style={[styles.badgeRow, !b.unlocked && styles.badgeLocked]}
            >
              <View
                style={[
                  styles.badgeIcon,
                  { backgroundColor: b.unlocked ? Colors.accentSoft : Colors.surfaceAlt },
                ]}
              >
                <Ionicons
                  name={b.icon}
                  size={22}
                  color={b.unlocked ? Colors.accent : Colors.textMuted}
                />
              </View>
              <View style={styles.badgeInfo}>
                <Text style={styles.badgeTitle}>{b.title}</Text>
                <Text style={styles.badgeDesc}>{b.desc}</Text>
              </View>
              <Ionicons
                name={b.unlocked ? 'checkmark-circle' : 'lock-closed-outline'}
                size={20}
                color={b.unlocked ? Colors.success : Colors.textMuted}
              />
            </View>
          ))}
        </View>

        {/* Quiz History */}
        <Text style={styles.sectionTitle}>Completed Quizzes</Text>
        <View style={styles.badgesList}>
          {Object.entries(quizScores).map(([modId, result]) => {
            const mod = CULTURE_MODULES.find((m) => m.id === modId);
            if (!mod) return null;
            return (
              <View key={modId} style={styles.historyRow}>
                <Text style={styles.historyEmoji}>{mod.emoji}</Text>
                <Text style={styles.historyTitle}>{mod.title}</Text>
                <Text style={styles.historyScore}>
                  {result.score}/{result.total}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  profileBanner: {
    margin: 20,
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.white,
    marginBottom: 6,
  },
  rankPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  rankText: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: '700',
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.textPrimary,
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 10,
  },
  badgesList: {
    paddingHorizontal: 20,
    gap: 10,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  badgeLocked: {
    opacity: 0.65,
  },
  badgeIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  badgeInfo: {
    flex: 1,
  },
  badgeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  badgeDesc: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  historyEmoji: {
    fontSize: 22,
    marginRight: 12,
  },
  historyTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  historyScore: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.success,
  },
});
