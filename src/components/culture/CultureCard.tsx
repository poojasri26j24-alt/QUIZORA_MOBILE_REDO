import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Radii, Spacing, Typography } from '../../constants';
import { useTheme } from '../../stores';
import type { CultureTopic } from '../../types';
import { CulturalIllustration } from '../common/CulturalIllustration';

interface CultureCardProps {
  topic: CultureTopic;
  isCompleted: boolean;
  onPress: () => void;
}

export function CultureCard({
  topic,
  isCompleted,
  onPress,
}: CultureCardProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
      activeOpacity={0.9}
      onPress={onPress}
    >
      <CulturalIllustration
        emoji={topic.emoji}
        gradientColors={topic.gradientColors}
        badgeText={topic.region}
      />
      <View style={styles.cardBody}>
        <Text
          style={[styles.title, { color: colors.textPrimary }]}
          numberOfLines={2}
        >
          {topic.title}
        </Text>
        <Text
          style={[styles.subtitle, { color: colors.textSecondary }]}
          numberOfLines={2}
        >
          {topic.subtitle}
        </Text>
        <View style={styles.footer}>
          <Text style={[styles.meta, { color: colors.primary }]}>
            {topic.questionCount} Qs · +{topic.xpReward} XP
          </Text>
          {isCompleted && (
            <Ionicons name="checkmark-circle" size={18} color={colors.success} />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 212,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    borderWidth: 1,
  },
  cardBody: {
    padding: Spacing.md + 2,
  },
  title: {
    ...Typography.h3,
    fontSize: 15,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.bodySmall,
    fontSize: 12,
    lineHeight: 17,
    marginBottom: Spacing.sm + 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  meta: {
    ...Typography.caption,
    fontWeight: '700',
  },
});
