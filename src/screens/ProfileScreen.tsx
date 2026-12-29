import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Radii, Spacing, Typography } from '../constants';
import { quizService, topicService } from '../services';
import { useProgressStore, useTheme } from '../stores';
import { calculateAccuracy, formatDuration, getRankForXp } from '../utils';

const AVATAR_OPTIONS = ['🧭', '🪔', '🪷', '🏛️', '⛩️', '🌍', '🎭', '🌟'];

export function ProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const progress = useProgressStore();
  const {
    profile,
    xp,
    completedTopicIds,
    quizHistory,
    updateProfile,
  } = progress;

  const allTopics = topicService.getAllTopics();
  const rank = getRankForXp(xp);
  const badges = quizService.evaluateBadges(progress);
  const overallProgressPercent = calculateAccuracy(
    completedTopicIds.length,
    allTopics.length
  );

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftBio, setDraftBio] = useState(profile.bio);
  const [draftAvatar, setDraftAvatar] = useState(profile.avatar);

  const openEditModal = () => {
    setDraftName(profile.name);
    setDraftBio(profile.bio);
    setDraftAvatar(profile.avatar);
    setEditModalVisible(true);
  };

  const handleSaveProfile = () => {
    updateProfile({
      name: draftName,
      bio: draftBio,
      avatar: draftAvatar,
    });
    setEditModalVisible(false);
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header Banner */}
        <LinearGradient
          colors={['#1F1630', '#4A3366']}
          style={styles.profileBanner}
        >
          <TouchableOpacity
            style={styles.settingsButton}
            activeOpacity={0.85}
            onPress={() => router.push('/settings')}
          >
            <Ionicons name="settings-outline" size={18} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.editButton}
            activeOpacity={0.85}
            onPress={openEditModal}
          >
            <Ionicons name="create-outline" size={16} color="#FFFFFF" />
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>

          <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
            <Text style={styles.avatarText}>{profile.avatar}</Text>
          </View>
          <Text style={styles.userName}>{profile.name}</Text>
          <Text style={styles.userBio}>{profile.bio}</Text>

          <View style={styles.rankPill}>
            <Ionicons name="ribbon-outline" size={14} color={colors.accent} />
            <Text style={[styles.rankText, { color: colors.accent }]}>
              {rank}
            </Text>
          </View>
        </LinearGradient>

        {/* Stats Grid: Total Points, Quizzes Completed, Topics Completed */}
        <View style={styles.statsGrid}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.statValue, { color: colors.accent }]}>
              {xp}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Total Points
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.statValue, { color: colors.primary }]}>
              {quizHistory.length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Quizzes Done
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
              Topics Done
            </Text>
          </View>
        </View>

        {/* Overall Learning Progress */}
        <View
          style={[
            styles.progressCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.progressHeader}>
            <Text style={[styles.progressTitle, { color: colors.textPrimary }]}>
              Overall Learning Progress
            </Text>
            <Text style={[styles.progressPct, { color: colors.primary }]}>
              {overallProgressPercent}%
            </Text>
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
                  width: `${overallProgressPercent}%`,
                  backgroundColor: colors.accent,
                },
              ]}
            />
          </View>
          <Text style={[styles.progressSub, { color: colors.textSecondary }]}>
            {completedTopicIds.length} of {allTopics.length} cultural topics
            completed
          </Text>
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

        {/* Achievement Badges */}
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

        {/* Quiz History */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Quiz History ({quizHistory.length})
        </Text>
        <View style={styles.listSection}>
          {quizHistory.length === 0 ? (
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
                No quizzes completed yet. Start exploring to earn points!
              </Text>
            </View>
          ) : (
            quizHistory.slice(0, 10).map((entry) => (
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
                    style={[styles.badgeDesc, { color: colors.textMuted }]}
                  >
                    {new Date(entry.completedAt).toLocaleDateString()}
                    {entry.timeTakenSeconds > 0
                      ? ` · ${formatDuration(entry.timeTakenSeconds)}`
                      : ''}
                  </Text>
                  <Text style={[styles.xpEarned, { color: colors.accent }]}>
                    +{entry.xpEarned} pts
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.modalCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Edit Profile
              </Text>
              <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                <Ionicons name="close" size={22} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
              Choose Avatar
            </Text>
            <View style={styles.avatarGrid}>
              {AVATAR_OPTIONS.map((emoji) => {
                const selected = draftAvatar === emoji;
                return (
                  <TouchableOpacity
                    key={emoji}
                    style={[
                      styles.avatarChoice,
                      {
                        backgroundColor: selected
                          ? colors.accentSoft
                          : colors.surfaceAlt,
                        borderColor: selected ? colors.accent : colors.border,
                      },
                    ]}
                    onPress={() => setDraftAvatar(emoji)}
                  >
                    <Text style={styles.avatarChoiceText}>{emoji}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
              User Name
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  color: colors.textPrimary,
                },
              ]}
              value={draftName}
              onChangeText={setDraftName}
              placeholder="Enter your name"
              placeholderTextColor={colors.textMuted}
              maxLength={30}
            />

            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
              Bio
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  color: colors.textPrimary,
                },
              ]}
              value={draftBio}
              onChangeText={setDraftBio}
              placeholder="Short cultural learning bio"
              placeholderTextColor={colors.textMuted}
              maxLength={60}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[
                  styles.cancelBtn,
                  {
                    backgroundColor: colors.surfaceAlt,
                    borderColor: colors.border,
                  },
                ]}
                onPress={() => setEditModalVisible(false)}
              >
                <Text
                  style={[styles.cancelText, { color: colors.textPrimary }]}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: colors.accent }]}
                onPress={handleSaveProfile}
              >
                <Text style={[styles.saveText, { color: colors.onAccent }]}>
                  Save Profile
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    position: 'relative',
  },
  settingsButton: {
    position: 'absolute',
    top: 14,
    left: 14,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: 34,
  },
  userName: {
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  userBio: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.82)',
    marginTop: 4,
    marginBottom: 10,
    textAlign: 'center',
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
  progressCard: {
    marginHorizontal: Spacing.xl,
    marginTop: Spacing.md,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  progressTitle: {
    ...Typography.h3,
    fontSize: 15,
  },
  progressPct: {
    fontSize: 15,
    fontWeight: '800',
  },
  progressTrack: {
    height: 9,
    borderRadius: Radii.pill,
    overflow: 'hidden',
    marginBottom: Spacing.xs + 2,
  },
  progressFill: {
    height: '100%',
    borderRadius: Radii.pill,
  },
  progressSub: {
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
  historyTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  historyScore: {
    fontSize: 13,
    fontWeight: '800',
  },
  xpEarned: {
    fontSize: 12,
    fontWeight: '800',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  modalCard: {
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    borderWidth: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  modalTitle: {
    ...Typography.h2,
  },
  fieldLabel: {
    ...Typography.caption,
    fontWeight: '700',
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  avatarChoice: {
    width: 44,
    height: 44,
    borderRadius: Radii.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarChoiceText: {
    fontSize: 22,
  },
  input: {
    borderRadius: Radii.md,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
  },
  modalActions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xl,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '700',
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: Radii.md,
    alignItems: 'center',
  },
  saveText: {
    fontSize: 14,
    fontWeight: '800',
  },
});
