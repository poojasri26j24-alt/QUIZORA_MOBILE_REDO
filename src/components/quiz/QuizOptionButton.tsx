import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Radii, Spacing, Typography } from '../../constants';
import { useTheme } from '../../stores';

interface QuizOptionButtonProps {
  index: number;
  label: string;
  hasAnswered: boolean;
  isSelected: boolean;
  isCorrectOption: boolean;
  onPress: () => void;
}

export function QuizOptionButton({
  index,
  label,
  hasAnswered,
  isSelected,
  isCorrectOption,
  onPress,
}: QuizOptionButtonProps) {
  const { colors } = useTheme();

  const cardBackground = hasAnswered
    ? isCorrectOption
      ? colors.successSoft
      : isSelected
        ? colors.errorSoft
        : colors.surface
    : colors.surface;

  const cardBorder = hasAnswered
    ? isCorrectOption
      ? colors.success
      : isSelected
        ? colors.error
        : colors.border
    : colors.border;

  const letterBg = hasAnswered
    ? isCorrectOption
      ? colors.success
      : isSelected
        ? colors.error
        : colors.surfaceAlt
    : colors.surfaceAlt;

  const letterColor =
    hasAnswered && (isCorrectOption || isSelected)
      ? '#FFFFFF'
      : colors.primary;

  return (
    <TouchableOpacity
      disabled={hasAnswered}
      style={[
        styles.optionCard,
        {
          backgroundColor: cardBackground,
          borderColor: cardBorder,
          opacity: hasAnswered && !isCorrectOption && !isSelected ? 0.65 : 1,
        },
      ]}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={[styles.optionLetter, { backgroundColor: letterBg }]}>
        <Text style={[styles.optionLetterText, { color: letterColor }]}>
          {String.fromCharCode(65 + index)}
        </Text>
      </View>

      <View style={styles.textColumn}>
        <Text
          style={[
            styles.optionText,
            {
              color: colors.textPrimary,
              fontWeight:
                hasAnswered && (isCorrectOption || isSelected) ? '700' : '500',
            },
          ]}
        >
          {label}
        </Text>
        {hasAnswered && isSelected && !isCorrectOption && (
          <Text style={[styles.statusTag, { color: colors.error }]}>
            Your answer (Incorrect)
          </Text>
        )}
        {hasAnswered && isCorrectOption && (
          <Text style={[styles.statusTag, { color: colors.success }]}>
            {isSelected ? 'Your answer (Correct)' : 'Correct answer'}
          </Text>
        )}
      </View>

      {hasAnswered && isCorrectOption && (
        <Ionicons name="checkmark-circle" size={22} color={colors.success} />
      )}
      {hasAnswered && isSelected && !isCorrectOption && (
        <Ionicons name="close-circle" size={22} color={colors.error} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radii.md + 2,
    padding: Spacing.lg - 1,
    borderWidth: 1.5,
    gap: Spacing.md,
  },
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLetterText: {
    fontSize: 13,
    fontWeight: '800',
  },
  textColumn: {
    flex: 1,
  },
  optionText: {
    ...Typography.body,
  },
  statusTag: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
});
