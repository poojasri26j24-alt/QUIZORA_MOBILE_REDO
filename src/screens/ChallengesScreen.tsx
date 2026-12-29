import React, { useMemo, useState } from 'react';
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
import { QuizOptionButton, StatPill } from '../components';
import { Radii, Spacing, Typography } from '../constants';
import { challengeService, quizService } from '../services';
import { useProgressStore, useTheme } from '../stores';

export function ChallengesScreen() {
  const { colors } = useTheme();
  const progress = useProgressStore();
  const {
    xp,
    streakDays,
    completedChallengeIds,
    completeChallenge,
  } = progress;

  const challenges = challengeService.getAllChallenges();
  const dailyQuestion = useMemo(() => challengeService.getDailyQuestion(), []);
  const dailyQuestionKey = challengeService.getDailyQuestionKey();
  const isDailyQuestionDone = challengeService.isChallengeCompleted(
    dailyQuestionKey,
    completedChallengeIds
  );

  const [selectedDailyOption, setSelectedDailyOption] = useState<number | null>(
    null
  );
  const dailyAnswered = selectedDailyOption !== null || isDailyQuestionDone;
  const dailyCorrect =
    selectedDailyOption !== null &&
    quizService.evaluateAnswer(dailyQuestion, selectedDailyOption);

  const handleAnswerDailyQuestion = (index: number) => {
    if (dailyAnswered) return;
    setSelectedDailyOption(index);
    const isRight = quizService.evaluateAnswer(dailyQuestion, index);
    const earned = isRight ? 50 : 0;
    completeChallenge(dailyQuestionKey, earned, {
      id: `${Date.now()}-daily-q`,
      title: 'Daily Question',
      topicId: dailyQuestion.topicId,
      difficulty: dailyQuestion.difficulty,
      totalQuestions: 1,
      answeredCount: 1,
      correctCount: isRight ? 1 : 0,
      incorrectCount: isRight ? 0 : 1,
      accuracy: isRight ? 100 : 0,
      xpEarned: earned,
      timeTakenSeconds: 0,
      completedAt: new Date().toISOString(),
    });
  };

  const badges = quizService.evaluateBadges(progress);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/home');
    }
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.backBtn,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Daily Challenges
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Streaks, rewards & achievement badges
          </Text>
        </View>
        <StatPill
          icon="flame"
          iconColor={colors.coral}
          label={`${streakDays}d`}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Streak & Points Banner */}
        <LinearGradient
          colors={['#1F1630', '#4A3366']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.streakBanner}
        >
          <View style={styles.streakCol}>
            <Text style={styles.streakOverline}>DAILY STREAK</Text>
            <Text style={styles.streakNumber}>{streakDays} Days</Text>
          </View>
          <View style={styles.streakDivider} />
          <View style={styles.streakCol}>
            <Text style={styles.streakOverline}>TOTAL POINTS</Text>
            <Text style={styles.streakNumber}>{xp} XP</Text>
          </View>
          <View style={styles.streakDivider} />
          <View style={styles.streakCol}>
            <Text style={styles.streakOverline}>COMPLETED</Text>
            <Text style={styles.streakNumber}>
              {completedChallengeIds.length}
            </Text>
          </View>
        </LinearGradient>

        {/* Daily Question */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Daily Question (+50 XP)
        </Text>
        <View
          style={[
            styles.dailyQCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.dailyQHeader}>
            <Text style={[styles.dailyQBadge, { color: colors.coral }]}>
              QUESTION OF THE DAY
            </Text>
            {isDailyQuestionDone && (
              <View
                style={[
                  styles.claimedPill,
                  { backgroundColor: colors.successSoft },
                ]}
              >
                <Ionicons
                  name="checkmark-circle"
                  size={13}
                  color={colors.success}
                />
                <Text style={[styles.claimedText, { color: colors.success }]}>
                  Completed
                </Text>
              </View>
            )}
          </View>

          <Text style={[styles.dailyQText, { color: colors.textPrimary }]}>
            {dailyQuestion.question}
          </Text>

          {isDailyQuestionDone && selectedDailyOption === null ? (
            <View
              style={[
                styles.alreadyDoneBox,
                { backgroundColor: colors.surfaceAlt },
              ]}
            >
              <Text
                style={[styles.alreadyDoneText, { color: colors.textSecondary }]}
              >
                You already completed today’s Daily Question. Come back tomorrow
                for a new question!
              </Text>
            </View>
          ) : (
            <View style={styles.optionsList}>
              {dailyQuestion.options.map((opt, idx) => (
                <QuizOptionButton
                  key={opt}
                  index={idx}
                  label={opt}
                  hasAnswered={dailyAnswered}
                  isSelected={selectedDailyOption === idx}
                  isCorrectOption={idx === dailyQuestion.correctIndex}
                  onPress={() => handleAnswerDailyQuestion(idx)}
                />
              ))}
            </View>
          )}

          {selectedDailyOption !== null && (
            <View
              style={[
                styles.explanationBox,
                {
                  backgroundColor: dailyCorrect
                    ? colors.successSoft
                    : colors.errorSoft,
                  borderColor: dailyCorrect ? colors.success : colors.error,
                },
              ]}
            >
              <Text
                style={[
                  styles.explanationTitle,
                  { color: dailyCorrect ? colors.success : colors.error },
                ]}
              >
                {dailyCorrect
                  ? 'Correct! +50 XP Awarded'
                  : 'Incorrect — 0 XP Awarded'}
              </Text>
              <Text
                style={[
                  styles.explanationBody,
                  { color: colors.textPrimary },
                ]}
              >
                {dailyQuestion.explanation}
              </Text>
            </View>
          )}
        </View>

        {/* Daily Cultural Quiz, Topic-based & Timed Challenges */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Cultural & Timed Challenges
        </Text>
        <View style={styles.challengesList}>
          {challenges.map((ch) => {
            const challengeKey = challengeService.getChallengeKey(ch);
            const completed = challengeService.isChallengeCompleted(
              challengeKey,
              completedChallengeIds
            );
            const timedParam = ch.timerEnabled ? '&timed=true' : '';
            const routeUrl = `/quiz/${ch.topicId}?difficulty=${ch.difficulty}&count=${ch.questionCount}${timedParam}&challengeKey=${encodeURIComponent(challengeKey)}`;

            return (
              <TouchableOpacity
                key={ch.id}
                style={[
                  styles.challengeCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: completed ? colors.success : colors.border,
                  },
                ]}
                activeOpacity={0.88}
                onPress={() => router.push(routeUrl)}
              >
                <LinearGradient
                  colors={ch.gradientColors}
                  style={styles.challengeEmojiBox}
                >
                  <Text style={styles.challengeEmoji}>{ch.emoji}</Text>
                </LinearGradient>

                <View style={styles.challengeInfo}>
                  <View style={styles.challengeTopRow}>
                    <Text
                      style={[
                        styles.challengeTitle,
                        { color: colors.textPrimary },
                      ]}
                    >
                      {ch.title}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.challengeDesc,
                      { color: colors.textSecondary },
                    ]}
                    numberOfLines={2}
                  >
                    {ch.description}
                  </Text>
                  <View style={styles.challengeMetaRow}>
                    <Text
                      style={[styles.challengeMeta, { color: colors.textMuted }]}
                    >
                      {ch.questionCount} Qs
                      {ch.timerEnabled ? ' · Timed' : ''}
                    </Text>
                    {completed ? (
                      <Text
                        style={[styles.claimedMeta, { color: colors.success }]}
                      >
                        Completed · Reward Claimed
                      </Text>
                    ) : (
                      <Text
                        style={[styles.rewardMeta, { color: colors.accent }]}
                      >
                        Up to +{ch.maxRewardXp} XP
                      </Text>
                    )}
                  </View>
                </View>

                <Ionicons
                  name={completed ? 'checkmark-circle' : 'chevron-forward'}
                  size={20}
                  color={completed ? colors.success : colors.textMuted}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Achievement Badges */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Achievement Badges
        </Text>
        <View style={styles.challengesList}>
          {badges.map((b) => (
            <View
              key={b.id}
              style={[
                styles.badgeRow,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: b.unlocked ? 1 : 0.6,
                },
              ]}
            >
              <View
                style={[
                  styles.badgeIcon,
                  {
                    backgroundColor: b.unlocked
                      ? colors.accentSoft
                      : colors.surfaceAlt,
                  },
                ]}
              >
                <Ionicons
                  name={b.icon}
                  size={20}
                  color={b.unlocked ? colors.accent : colors.textMuted}
                />
              </View>
              <View style={styles.badgeInfo}>
                <Text style={[styles.badgeTitle, { color: colors.textPrimary }]}>
                  {b.title}
                </Text>
                <Text
                  style={[styles.badgeDesc, { color: colors.textSecondary }]}
                >
                  {b.description}
                </Text>
              </View>
              <Ionicons
                name={b.unlocked ? 'checkmark-circle' : 'lock-closed-outline'}
                size={20}
                color={b.unlocked ? colors.success : colors.textMuted}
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
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    gap: Spacing.md,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  title: {
    ...Typography.h2,
    fontSize: 20,
  },
  subtitle: {
    ...Typography.caption,
    fontWeight: '400',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  streakBanner: {
    marginHorizontal: Spacing.xl,
    borderRadius: Radii.xl,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakCol: {
    flex: 1,
    alignItems: 'center',
  },
  streakDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  streakOverline: {
    ...Typography.overline,
    color: '#F5B041',
  },
  streakNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 4,
  },
  sectionTitle: {
    ...Typography.h2,
    fontSize: 17,
    paddingHorizontal: Spacing.xl,
    marginTop: Spacing.xxl,
    marginBottom: Spacing.md,
  },
  dailyQCard: {
    marginHorizontal: Spacing.xl,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  dailyQHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  dailyQBadge: {
    ...Typography.overline,
  },
  claimedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  claimedText: {
    fontSize: 11,
    fontWeight: '700',
  },
  dailyQText: {
    ...Typography.h3,
    fontSize: 16,
    marginBottom: Spacing.md,
  },
  optionsList: {
    gap: Spacing.sm,
  },
  alreadyDoneBox: {
    padding: Spacing.md,
    borderRadius: Radii.md,
  },
  alreadyDoneText: {
    ...Typography.bodySmall,
  },
  explanationBox: {
    marginTop: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radii.md,
    borderWidth: 1,
  },
  explanationTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 4,
  },
  explanationBody: {
    ...Typography.bodySmall,
  },
  challengesList: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  challengeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radii.lg,
    padding: 14,
    borderWidth: 1,
    gap: Spacing.md,
  },
  challengeEmojiBox: {
    width: 52,
    height: 52,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  challengeEmoji: {
    fontSize: 26,
  },
  challengeInfo: {
    flex: 1,
  },
  challengeTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  challengeTitle: {
    ...Typography.h3,
    fontSize: 15,
  },
  challengeDesc: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
  },
  challengeMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  challengeMeta: {
    fontSize: 11,
    fontWeight: '700',
  },
  claimedMeta: {
    fontSize: 11,
    fontWeight: '800',
  },
  rewardMeta: {
    fontSize: 11,
    fontWeight: '800',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: Radii.md + 2,
    borderWidth: 1,
  },
  badgeIcon: {
    width: 42,
    height: 42,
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
