import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CulturalIllustration, ThemeToggleButton } from '../components';
import { Radii, Spacing, Typography } from '../constants';
import { topicService } from '../services';
import { useProgressStore, useTheme } from '../stores';
import type { RootStackParamList } from '../types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export function QuizzesScreen() {
  const navigation = useNavigation<NavProp>();
  const { colors } = useTheme();
  const { quizScores } = useProgressStore();
  const topics = topicService.getAllTopics();

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Interactive Quizzes
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Test your cultural knowledge & earn XP
          </Text>
        </View>
        <ThemeToggleButton />
      </View>

      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {topics.map((topic) => {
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
                  onPress={() =>
                    navigation.navigate('QuizPlay', { moduleId: topic.id })
                  }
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
    paddingBottom: 28,
    gap: Spacing.md,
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
