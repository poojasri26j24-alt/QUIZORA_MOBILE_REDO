import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Radii, Spacing, Typography } from '../../constants';
import { useTheme } from '../../stores';
import type { CulturalCategory } from '../../types';
import { CulturalIllustration } from '../common/CulturalIllustration';

interface CategoryCardProps {
  category: CulturalCategory;
  topicCount: number;
  onPress: () => void;
}

export function CategoryCard({
  category,
  topicCount,
  onPress,
}: CategoryCardProps) {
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
      activeOpacity={0.88}
      onPress={onPress}
    >
      <CulturalIllustration
        emoji={category.emoji}
        gradientColors={category.gradientColors}
        size="sm"
      />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text
            style={[styles.title, { color: colors.textPrimary }]}
            numberOfLines={1}
          >
            {category.title}
          </Text>
          <View
            style={[
              styles.countBadge,
              { backgroundColor: colors.primarySoft },
            ]}
          >
            <Text style={[styles.countText, { color: colors.primary }]}>
              {topicCount > 0 ? `${topicCount} ${topicCount === 1 ? 'Topic' : 'Topics'}` : 'Coming Soon'}
            </Text>
          </View>
        </View>
        <Text
          style={[styles.description, { color: colors.textSecondary }]}
          numberOfLines={2}
        >
          {category.description}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radii.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    gap: Spacing.md,
  },
  body: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    marginBottom: 4,
  },
  title: {
    ...Typography.h3,
    fontSize: 15,
    flex: 1,
  },
  countBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  countText: {
    fontSize: 10,
    fontWeight: '700',
  },
  description: {
    ...Typography.bodySmall,
    fontSize: 12,
    lineHeight: 17,
  },
});
