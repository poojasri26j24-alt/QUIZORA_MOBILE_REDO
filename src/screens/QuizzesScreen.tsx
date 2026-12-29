import React, { useMemo, useState } from 'react';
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
import { CulturalIllustration, ThemeToggleButton } from '../components';
import { Radii, Spacing, Typography } from '../constants';
import { categoryService, quizService, topicService } from '../services';
import { useProgressStore, useTheme } from '../stores';
import type { QuizDifficultyFilter } from '../types';

const DIFFICULTY_LEVELS: QuizDifficultyFilter[] = [
  'All',
  'Easy',
  'Medium',
  'Hard',
];
const QUESTION_COUNT_PRESETS = [5, 10, 15, 20] as const;

export function QuizzesScreen() {
  const { colors } = useTheme();
  const { quizScores } = useProgressStore();

  const categories = categoryService.getAllCategories();
  const allTopics = topicService.getAllTopics();

  const [selectedCategoryId, setSelectedCategoryId] = useState<'all' | string>(
    'all'
  );
  const [selectedTopicId, setSelectedTopicId] = useState<'all' | string>('all');
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<QuizDifficultyFilter>('All');
  const [selectedCount, setSelectedCount] = useState<number>(5);
  const [timerEnabled, setTimerEnabled] = useState<boolean>(false);

  const categoryTopics = useMemo(() => {
    if (selectedCategoryId === 'all') return allTopics;
    return categoryService.getTopicsForCategory(selectedCategoryId);
  }, [selectedCategoryId, allTopics]);

  const availableCount = useMemo(
    () =>
      quizService.getAvailableQuestionCount({
        categoryId: selectedCategoryId,
        topicId: selectedTopicId,
        difficulty: selectedDifficulty,
      }),
    [selectedCategoryId, selectedTopicId, selectedDifficulty]
  );

  const effectiveCount =
    availableCount === 0 ? 0 : Math.min(selectedCount, availableCount);

  const handleSelectCategory = (catId: 'all' | string) => {
    setSelectedCategoryId(catId);
    setSelectedTopicId('all');
  };

  const handleStartCustomQuiz = () => {
    if (effectiveCount === 0) return;
    const timerParam = timerEnabled ? '&timed=true' : '';
    if (selectedTopicId !== 'all') {
      router.push(
        `/quiz/${selectedTopicId}?difficulty=${selectedDifficulty}&count=${effectiveCount}${timerParam}`
      );
    } else {
      router.push(
        `/quiz/custom?categoryId=${selectedCategoryId}&difficulty=${selectedDifficulty}&count=${effectiveCount}${timerParam}`
      );
    }
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Quiz Studio
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Choose a category, topic, difficulty, and question count
          </Text>
        </View>
        <ThemeToggleButton />
      </View>

      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Quiz Builder Card */}
        <View
          style={[
            styles.builderCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.builderHeader}>
            <Text style={[styles.builderTitle, { color: colors.textPrimary }]}>
              Custom Quiz Setup
            </Text>
            <View
              style={[
                styles.countPill,
                { backgroundColor: colors.accentSoft },
              ]}
            >
              <Text style={[styles.countPillText, { color: colors.accent }]}>
                {availableCount} Qs available
              </Text>
            </View>
          </View>

          {/* 1. Quiz Category */}
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
            1. Quiz Category
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            <TouchableOpacity
              style={[
                styles.chip,
                {
                  backgroundColor:
                    selectedCategoryId === 'all'
                      ? colors.primary
                      : colors.surfaceAlt,
                  borderColor:
                    selectedCategoryId === 'all'
                      ? colors.primary
                      : colors.border,
                },
              ]}
              onPress={() => handleSelectCategory('all')}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color:
                      selectedCategoryId === 'all'
                        ? colors.onPrimary
                        : colors.textPrimary,
                  },
                ]}
              >
                All ({quizService.getAvailableQuestionCount({})})
              </Text>
            </TouchableOpacity>
            {categories.map((cat) => {
              const catCount = quizService.getAvailableQuestionCount({
                categoryId: cat.id,
              });
              const active = selectedCategoryId === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active
                        ? colors.primary
                        : colors.surfaceAlt,
                      borderColor: active ? colors.primary : colors.border,
                    },
                  ]}
                  onPress={() => handleSelectCategory(cat.id)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      {
                        color: active ? colors.onPrimary : colors.textPrimary,
                      },
                    ]}
                  >
                    {cat.emoji} {cat.title} ({catCount})
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* 2. Topic */}
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
            2. Topic
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            <TouchableOpacity
              style={[
                styles.chip,
                {
                  backgroundColor:
                    selectedTopicId === 'all'
                      ? colors.primary
                      : colors.surfaceAlt,
                  borderColor:
                    selectedTopicId === 'all' ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelectedTopicId('all')}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color:
                      selectedTopicId === 'all'
                        ? colors.onPrimary
                        : colors.textPrimary,
                  },
                ]}
              >
                All Topics
              </Text>
            </TouchableOpacity>
            {categoryTopics.map((topic) => {
              const qCount = quizService.getAvailableQuestionCount({
                topicId: topic.id,
              });
              const active = selectedTopicId === topic.id;
              return (
                <TouchableOpacity
                  key={topic.id}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active
                        ? colors.primary
                        : colors.surfaceAlt,
                      borderColor: active ? colors.primary : colors.border,
                    },
                  ]}
                  onPress={() => setSelectedTopicId(topic.id)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      {
                        color: active ? colors.onPrimary : colors.textPrimary,
                      },
                    ]}
                  >
                    {topic.title} ({qCount})
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* 3. Difficulty Level */}
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
            3. Difficulty Level
          </Text>
          <View style={styles.levelRow}>
            {DIFFICULTY_LEVELS.map((level) => {
              const levelCount = quizService.getAvailableQuestionCount({
                categoryId: selectedCategoryId,
                topicId: selectedTopicId,
                difficulty: level,
              });
              const active = selectedDifficulty === level;
              return (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.levelPill,
                    {
                      backgroundColor: active
                        ? colors.primary
                        : colors.surfaceAlt,
                      borderColor: active ? colors.primary : colors.border,
                    },
                  ]}
                  onPress={() => setSelectedDifficulty(level)}
                >
                  <Text
                    style={[
                      styles.levelTitle,
                      {
                        color: active ? colors.onPrimary : colors.textPrimary,
                      },
                    ]}
                  >
                    {level}
                  </Text>
                  <Text
                    style={[
                      styles.levelCount,
                      {
                        color: active ? colors.onPrimary : colors.textMuted,
                      },
                    ]}
                  >
                    {levelCount} Qs
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* 4. Number of Questions */}
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
            4. Number of Questions
          </Text>
          <View style={styles.countRow}>
            {QUESTION_COUNT_PRESETS.map((preset) => {
              const isAvailable = availableCount >= preset;
              const active = selectedCount === preset;
              return (
                <TouchableOpacity
                  key={preset}
                  disabled={!isAvailable}
                  style={[
                    styles.countOption,
                    {
                      backgroundColor: active
                        ? colors.accentSoft
                        : colors.surfaceAlt,
                      borderColor: active ? colors.accent : colors.border,
                      opacity: isAvailable ? 1 : 0.4,
                    },
                  ]}
                  onPress={() => setSelectedCount(preset)}
                >
                  <Text
                    style={[
                      styles.countOptionText,
                      {
                        color: active ? colors.accent : colors.textPrimary,
                      },
                    ]}
                  >
                    {preset}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* 5. Optional Timer Mode */}
          <TouchableOpacity
            style={[
              styles.timerToggleRow,
              {
                backgroundColor: timerEnabled
                  ? colors.accentSoft
                  : colors.surfaceAlt,
                borderColor: timerEnabled ? colors.accent : colors.border,
              },
            ]}
            activeOpacity={0.85}
            onPress={() => setTimerEnabled((prev) => !prev)}
          >
            <Ionicons
              name={timerEnabled ? 'timer' : 'timer-outline'}
              size={18}
              color={timerEnabled ? colors.accent : colors.textSecondary}
            />
            <Text style={[styles.timerToggleText, { color: colors.textPrimary }]}>
              Timed Mode (20s per question)
            </Text>
            <Ionicons
              name={timerEnabled ? 'checkbox' : 'square-outline'}
              size={20}
              color={timerEnabled ? colors.accent : colors.textMuted}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.launchBtn,
              {
                backgroundColor:
                  effectiveCount > 0 ? colors.accent : colors.surfaceAlt,
              },
            ]}
            disabled={effectiveCount === 0}
            activeOpacity={0.9}
            onPress={handleStartCustomQuiz}
          >
            <Ionicons
              name="play"
              size={18}
              color={effectiveCount > 0 ? colors.onAccent : colors.textMuted}
            />
            <Text
              style={[
                styles.launchBtnText,
                {
                  color:
                    effectiveCount > 0 ? colors.onAccent : colors.textMuted,
                },
              ]}
            >
              {effectiveCount > 0
                ? `Start ${effectiveCount}-Question Quiz`
                : 'No Questions for This Selection'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Quick Topic Quizzes */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Quick Topic Quizzes
        </Text>
        {allTopics.map((topic) => {
          const best = quizScores[topic.id];
          return (
            <View
              key={topic.id}
              style={[
                styles.quizCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <View style={styles.quizTop}>
                <CulturalIllustration
                  emoji={topic.emoji}
                  gradientColors={topic.gradientColors}
                  size="sm"
                />
                <View style={styles.quizInfo}>
                  <Text
                    style={[styles.quizTitle, { color: colors.textPrimary }]}
                  >
                    {topic.title}
                  </Text>
                  <Text
                    style={[styles.quizMeta, { color: colors.textSecondary }]}
                  >
                    {topic.region} · {topic.difficulty} · {topic.questionCount}{' '}
                    Questions
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.quizFooter,
                  { borderTopColor: colors.surfaceAlt },
                ]}
              >
                <View style={styles.scoreBadge}>
                  <Ionicons
                    name={best ? 'trophy-outline' : 'help-circle-outline'}
                    size={16}
                    color={best ? colors.accent : colors.textMuted}
                  />
                  <Text
                    style={[styles.scoreText, { color: colors.textSecondary }]}
                  >
                    {best
                      ? `Best: ${best.score}/${best.total}`
                      : `Up to +${topic.xpReward} XP`}
                  </Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.startButton,
                    { backgroundColor: colors.primary },
                  ]}
                  activeOpacity={0.85}
                  onPress={() => router.push(`/quiz/${topic.id}`)}
                >
                  <Text
                    style={[styles.startButtonText, { color: colors.onPrimary }]}
                  >
                    {best ? 'Retry Quiz' : 'Start Quiz'}
                  </Text>
                  <Ionicons
                    name="arrow-forward"
                    size={15}
                    color={colors.onPrimary}
                  />
                </TouchableOpacity>
              </View>
            </View>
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
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 32,
    gap: Spacing.md,
  },
  builderCard: {
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  builderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  builderTitle: {
    ...Typography.h2,
  },
  countPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  countPillText: {
    fontSize: 12,
    fontWeight: '800',
  },
  fieldLabel: {
    ...Typography.caption,
    fontWeight: '700',
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  chipRow: {
    gap: Spacing.sm,
    paddingBottom: 2,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  levelRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  levelPill: {
    flex: 1,
    borderRadius: Radii.md,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
  },
  levelTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  levelCount: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  countRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  countOption: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: Radii.md,
    alignItems: 'center',
    borderWidth: 1,
  },
  countOptionText: {
    fontSize: 15,
    fontWeight: '800',
  },
  timerToggleRow: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: Radii.md,
    borderWidth: 1,
  },
  timerToggleText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
  },
  launchBtn: {
    marginTop: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: Radii.md,
  },
  launchBtnText: {
    fontSize: 15,
    fontWeight: '800',
  },
  sectionTitle: {
    ...Typography.h2,
    marginTop: Spacing.md,
  },
  quizCard: {
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  quizTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: 14,
  },
  quizInfo: {
    flex: 1,
  },
  quizTitle: {
    ...Typography.h3,
  },
  quizMeta: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
  },
  quizFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    paddingTop: Spacing.md,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  scoreText: {
    ...Typography.caption,
    fontSize: 13,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radii.md - 2,
  },
  startButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
});
