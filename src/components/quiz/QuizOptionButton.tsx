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

  return (
    <TouchableOpacity
      style={[
        styles.optionCard,
        {
          backgroundColor: cardBackground,
          borderColor: cardBorder,
        },
      ]}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View
        style={[
          styles.optionLetter,
          { backgroundColor: colors.surfaceAlt },
        ]}
      >
        <Text style={[styles.optionLetterText, { color: colors.primary }]}>
          {String.fromCharCode(65 + index)}
        </Text>
      </View>
      <Text
        style={[
          styles.optionText,
          {
            color: colors.textPrimary,
            fontWeight: hasAnswered && isCorrectOption ? '700' : '500',
          },
        ]}
      >
        {label}
      </Text>
      {hasAnswered && isCorrectOption && (
        <Ionicons name="checkmark-circle" size={20} color={colors.success} />
      )}
      {hasAnswered && isSelected && !isCorrectOption && (
        <Ionicons name="close-circle" size={20} color={colors.error} />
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
    width: 30,
    height: 30,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLetterText: {
    fontSize: 13,
    fontWeight: '800',
  },
  optionText: {
    ...Typography.body,
    flex: 1,
  },
});
