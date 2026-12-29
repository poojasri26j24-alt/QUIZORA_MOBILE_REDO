import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors } from '../theme/colors';
import { CULTURE_MODULES } from '../data/culturalData';
import { useProgress } from '../context/ProgressContext';
import type { RootStackParamList } from '../types/quizora';

type Props = NativeStackScreenProps<RootStackParamList, 'QuizPlay'>;

export function QuizPlayScreen({ route, navigation }: Props) {
  const { moduleId } = route.params;
  const mod = CULTURE_MODULES.find((m) => m.id === moduleId) ?? CULTURE_MODULES[0];
  const { recordQuizCompletion } = useProgress();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = mod.questions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelect = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < mod.questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const earnedXp = Math.round((score / mod.questions.length) * mod.xpReward);
      recordQuizCompletion(mod.id, score, mod.questions.length, earnedXp);
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const accuracy = Math.round((score / mod.questions.length) * 100);
    const earnedXp = Math.round((score / mod.questions.length) * mod.xpReward);

    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.resultContainer}>
          <View style={styles.resultCard}>
            <Text style={styles.resultEmoji}>
              {accuracy >= 70 ? '🏆' : '🌍'}
            </Text>
            <Text style={styles.resultTitle}>
              {accuracy >= 70 ? 'Cultural Master!' : 'Great Effort!'}
            </Text>
            <Text style={styles.resultSubtitle}>{mod.title}</Text>

            <View style={styles.resultStats}>
              <View style={styles.resultStatBox}>
                <Text style={styles.resultStatValue}>
                  {score}/{mod.questions.length}
                </Text>
                <Text style={styles.resultStatLabel}>Score</Text>
              </View>
              <View style={styles.resultStatBox}>
                <Text style={styles.resultStatValue}>{accuracy}%</Text>
                <Text style={styles.resultStatLabel}>Accuracy</Text>
              </View>
              <View style={styles.resultStatBox}>
                <Text style={[styles.resultStatValue, { color: Colors.accent }]}>
                  +{earnedXp}
                </Text>
                <Text style={styles.resultStatLabel}>XP Earned</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.primaryAction} onPress={handleRetry}>
              <Ionicons name="refresh" size={18} color={Colors.primaryDark} />
              <Text style={styles.primaryActionText}>Play Again</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryAction}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.secondaryActionText}>Back to QUIZORA</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const progressRatio = ((currentIndex + 1) / mod.questions.length) * 100;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressRatio}%` }]} />
        </View>
        <Text style={styles.counterText}>
          {currentIndex + 1}/{mod.questions.length}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.quizContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.moduleLabel}>
          {mod.emoji} {mod.title}
        </Text>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>

        <View style={styles.optionsList}>
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isOptionCorrect = idx === currentQuestion.correctIndex;

            return (
              <TouchableOpacity
                key={option}
                style={[
                  styles.optionCard,
                  hasAnswered && isOptionCorrect && styles.optionCorrect,
                  hasAnswered && isSelected && !isOptionCorrect && styles.optionWrong,
                ]}
                activeOpacity={0.85}
                onPress={() => handleSelect(idx)}
              >
                <View style={styles.optionLetter}>
                  <Text style={styles.optionLetterText}>
                    {String.fromCharCode(65 + idx)}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.optionText,
                    hasAnswered && isOptionCorrect && styles.optionTextBold,
                  ]}
                >
                  {option}
                </Text>
                {hasAnswered && isOptionCorrect && (
                  <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                )}
                {hasAnswered && isSelected && !isOptionCorrect && (
                  <Ionicons name="close-circle" size={20} color={Colors.error} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {hasAnswered && (
          <View
            style={[
              styles.feedbackBox,
              isCorrect ? styles.feedbackSuccess : styles.feedbackError,
            ]}
          >
            <Text style={styles.feedbackTitle}>
              {isCorrect ? 'Correct! Well done.' : 'Not quite! Here is the cultural insight:'}
            </Text>
            <Text style={styles.feedbackBody}>{currentQuestion.explanation}</Text>
          </View>
        )}
      </ScrollView>

      {hasAnswered && (
        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>
              {currentIndex + 1 < mod.questions.length ? 'Next Question' : 'See Results'}
            </Text>
            <Ionicons name="arrow-forward" size={18} color={Colors.white} />
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  progressTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 4,
  },
  counterText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  quizContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
  },
  moduleLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.coral,
    marginBottom: 10,
  },
  questionText: {
    fontSize: 21,
    fontWeight: '800',
    color: Colors.textPrimary,
    lineHeight: 29,
    marginBottom: 24,
  },
  optionsList: {
    gap: 12,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 15,
    borderWidth: 1.5,
    borderColor: Colors.border,
    gap: 12,
  },
  optionCorrect: {
    borderColor: Colors.success,
    backgroundColor: Colors.successSoft,
  },
  optionWrong: {
    borderColor: Colors.error,
    backgroundColor: Colors.errorSoft,
  },
  optionLetter: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: Colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLetterText: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.primary,
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  optionTextBold: {
    fontWeight: '700',
  },
  feedbackBox: {
    marginTop: 20,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  feedbackSuccess: {
    backgroundColor: Colors.successSoft,
    borderColor: Colors.success,
  },
  feedbackError: {
    backgroundColor: Colors.accentSoft,
    borderColor: Colors.accent,
  },
  feedbackTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  feedbackBody: {
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  bottomBar: {
    padding: 16,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    borderRadius: 16,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  resultCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  resultEmoji: {
    fontSize: 56,
    marginBottom: 10,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  resultSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
    marginBottom: 22,
  },
  resultStats: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginBottom: 24,
  },
  resultStatBox: {
    flex: 1,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  resultStatValue: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.primary,
  },
  resultStatLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  primaryAction: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.accent,
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 10,
  },
  primaryActionText: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  secondaryAction: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 12,
  },
  secondaryActionText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
  },
});
