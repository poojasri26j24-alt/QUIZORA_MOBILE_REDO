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
import { Colors } from '../theme/colors';
import { CULTURE_MODULES } from '../data/culturalData';
import { useProgress } from '../context/ProgressContext';
import type { RootStackParamList } from '../types/quizora';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export function QuizzesScreen() {
  const navigation = useNavigation<NavProp>();
  const { quizScores } = useProgress();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Interactive Quizzes</Text>
        <Text style={styles.subtitle}>Test your cultural knowledge & earn XP</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {CULTURE_MODULES.map((mod) => {
          const best = quizScores[mod.id];
          return (
            <View key={mod.id} style={styles.quizCard}>
              <View style={styles.quizTop}>
                <View style={styles.emojiCircle}>
                  <Text style={styles.emoji}>{mod.emoji}</Text>
                </View>
                <View style={styles.quizInfo}>
                  <Text style={styles.quizTitle}>{mod.title}</Text>
                  <Text style={styles.quizMeta}>
                    {mod.region} · {mod.difficulty} · {mod.questions.length} Questions
                  </Text>
                </View>
              </View>

              <View style={styles.quizFooter}>
                <View style={styles.scoreBadge}>
                  <Ionicons
                    name={best ? 'trophy' : 'help-circle-outline'}
                    size={15}
                    color={best ? Colors.accent : Colors.textMuted}
                  />
                  <Text style={styles.scoreText}>
                    {best ? `Best: ${best.score}/${best.total}` : `Up to +${mod.xpReward} XP`}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.startButton}
                  activeOpacity={0.85}
                  onPress={() => navigation.navigate('QuizPlay', { moduleId: mod.id })}
                >
                  <Text style={styles.startButtonText}>
                    {best ? 'Retry Quiz' : 'Start Quiz'}
                  </Text>
                  <Ionicons name="arrow-forward" size={15} color={Colors.white} />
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
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 28,
    gap: 12,
  },
  quizCard: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quizTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  emojiCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  emoji: {
    fontSize: 24,
  },
  quizInfo: {
    flex: 1,
  },
  quizTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  quizMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  quizFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceAlt,
    paddingTop: 12,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  scoreText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
  },
  startButtonText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
});
