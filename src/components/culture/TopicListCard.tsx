import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Radii, Spacing, Typography } from '../../constants';
import { useTheme } from '../../stores';
import type { CultureTopic } from '../../types';
import { CulturalIllustration } from '../common/CulturalIllustration';

interface TopicListCardProps {
  topic: CultureTopic;
  isCompleted: boolean;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
  onPress: () => void;
}

export function TopicListCard({
  topic,
  isCompleted,
  isBookmarked = false,
  onToggleBookmark,
  onPress,
}: TopicListCardProps) {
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
        emoji={topic.emoji}
        gradientColors={topic.gradientColors}
        size="sm"
      />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={[styles.region, { color: colors.coral }]}>
            {topic.region.toUpperCase()}
          </Text>
          <View style={styles.topActions}>
            {isCompleted && (
              <View
                style={[
                  styles.doneBadge,
                  { backgroundColor: colors.successSoft },
                ]}
              >
                <Ionicons name="checkmark" size={12} color={colors.success} />
                <Text style={[styles.doneText, { color: colors.success }]}>
                  Completed
                </Text>
              </View>
            )}
            {onToggleBookmark && (
              <TouchableOpacity
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                onPress={onToggleBookmark}
              >
                <Ionicons
                  name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                  size={18}
                  color={isBookmarked ? colors.accent : colors.textMuted}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          {topic.title}
        </Text>
        <Text
          style={[styles.subtitle, { color: colors.textSecondary }]}
          numberOfLines={2}
        >
          {topic.subtitle}
        </Text>
        <View style={styles.metaRow}>
          <Text style={[styles.meta, { color: colors.textMuted }]}>
            {topic.readTimeMinutes} min read · {topic.difficulty}
          </Text>
          <Text style={[styles.xp, { color: colors.primary }]}>
            +{topic.xpReward} XP
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: Radii.lg,
    padding: Spacing.md + 2,
    borderWidth: 1,
    gap: Spacing.md + 2,
  },
  body: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  region: {
    ...Typography.overline,
  },
  doneBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  doneText: {
    fontSize: 10,
    fontWeight: '700',
  },
  title: {
    ...Typography.h3,
  },
  subtitle: {
    ...Typography.bodySmall,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.sm + 2,
  },
  meta: {
    ...Typography.caption,
  },
  xp: {
    ...Typography.caption,
    fontWeight: '800',
  },
});
