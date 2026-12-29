import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Radii, Spacing, Typography } from '../../constants';
import { useTheme } from '../../stores';
import type {
  CategoryPerformanceItem,
  DifficultyPerformanceItem,
  ScoreTrendResult,
  WeeklyActivityDay,
} from '../../services';

export function CategoryBarChart({
  items,
}: {
  items: CategoryPerformanceItem[];
}) {
  const { colors } = useTheme();

  if (items.length === 0) {
    return (
      <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
        Complete quizzes in any category to see your category-wise accuracy.
      </Text>
    );
  }

  return (
    <View style={styles.barList}>
      {items.map((item) => (
        <View key={item.categoryId} style={styles.barRow}>
          <View style={styles.barHeader}>
            <Text
              style={[styles.barLabel, { color: colors.textPrimary }]}
              numberOfLines={1}
            >
              {item.emoji} {item.title}
            </Text>
            <Text style={[styles.barValue, { color: colors.primary }]}>
              {item.accuracy}% ({item.attempts})
            </Text>
          </View>
          <View
            style={[styles.track, { backgroundColor: colors.surfaceAlt }]}
          >
            <View
              style={[
                styles.fill,
                {
                  width: `${item.accuracy}%`,
                  backgroundColor:
                    item.accuracy >= 70 ? colors.success : colors.accent,
                },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

export function DifficultyBarChart({
  items,
}: {
  items: DifficultyPerformanceItem[];
}) {
  const { colors } = useTheme();
  const hasAny = items.some((i) => i.attempts > 0);

  if (!hasAny) {
    return (
      <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
        Take Easy, Medium, or Hard quizzes to compare accuracy by difficulty.
      </Text>
    );
  }

  return (
    <View style={styles.barList}>
      {items.map((item) => (
        <View key={item.label} style={styles.barRow}>
          <View style={styles.barHeader}>
            <Text style={[styles.barLabel, { color: colors.textPrimary }]}>
              {item.label}
            </Text>
            <Text style={[styles.barValue, { color: colors.textSecondary }]}>
              {item.attempts > 0
                ? `${item.accuracy}% (${item.attempts} Qs/runs)`
                : 'No attempts'}
            </Text>
          </View>
          <View
            style={[styles.track, { backgroundColor: colors.surfaceAlt }]}
          >
            <View
              style={[
                styles.fill,
                {
                  width: `${item.accuracy}%`,
                  backgroundColor:
                    item.label === 'Hard'
                      ? colors.coral
                      : item.label === 'Medium'
                        ? colors.accent
                        : colors.primary,
                },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

export function WeeklyActivityChart({
  days,
}: {
  days: WeeklyActivityDay[];
}) {
  const { colors } = useTheme();
  const maxQuizzes = Math.max(1, ...days.map((d) => d.quizzes));
  const totalWeek = days.reduce((s, d) => s + d.quizzes, 0);

  if (totalWeek === 0) {
    return (
      <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
        No learning activity recorded this week yet. Start a quiz today!
      </Text>
    );
  }

  return (
    <View style={styles.columnChart}>
      {days.map((day) => {
        const heightPercent =
          day.quizzes === 0
            ? 8
            : Math.max(20, Math.round((day.quizzes / maxQuizzes) * 100));
        return (
          <View key={day.dateKey} style={styles.columnItem}>
            <Text style={[styles.colCount, { color: colors.textMuted }]}>
              {day.quizzes > 0 ? day.quizzes : ''}
            </Text>
            <View
              style={[
                styles.colTrack,
                { backgroundColor: colors.surfaceAlt },
              ]}
            >
              <View
                style={[
                  styles.colFill,
                  {
                    height: `${heightPercent}%`,
                    backgroundColor:
                      day.quizzes > 0 ? colors.accent : colors.border,
                  },
                ]}
              />
            </View>
            <Text
              style={[styles.colLabel, { color: colors.textSecondary }]}
              numberOfLines={1}
            >
              {day.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

export function ScoreImprovementChart({ trend }: { trend: ScoreTrendResult }) {
  const { colors } = useTheme();

  if (trend.points.length === 0) {
    return (
      <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
        Complete at least 2 quizzes to track your score improvement over time.
      </Text>
    );
  }

  return (
    <View>
      {trend.delta !== null && (
        <View
          style={[
            styles.deltaPill,
            {
              backgroundColor:
                trend.delta >= 0 ? colors.successSoft : colors.errorSoft,
            },
          ]}
        >
          <Text
            style={[
              styles.deltaText,
              { color: trend.delta >= 0 ? colors.success : colors.error },
            ]}
          >
            {trend.delta > 0
              ? `+${trend.delta}% improvement since first attempt`
              : trend.delta === 0
                ? 'Steady accuracy across attempts'
                : `${trend.delta}% change since first attempt`}
          </Text>
        </View>
      )}

      <View style={styles.columnChart}>
        {trend.points.map((pt) => (
          <View key={pt.label} style={styles.columnItem}>
            <Text style={[styles.colCount, { color: colors.textPrimary }]}>
              {pt.accuracy}%
            </Text>
            <View
              style={[
                styles.colTrack,
                { backgroundColor: colors.surfaceAlt },
              ]}
            >
              <View
                style={[
                  styles.colFill,
                  {
                    height: `${Math.max(10, pt.accuracy)}%`,
                    backgroundColor:
                      pt.accuracy >= 70 ? colors.success : colors.primary,
                  },
                ]}
              />
            </View>
            <Text style={[styles.colLabel, { color: colors.textSecondary }]}>
              {pt.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyText: {
    ...Typography.bodySmall,
  },
  barList: {
    gap: Spacing.md,
  },
  barRow: {
    gap: 6,
  },
  barHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  barLabel: {
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  barValue: {
    fontSize: 12,
    fontWeight: '700',
  },
  track: {
    height: 8,
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radii.pill,
  },
  columnChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 8,
    paddingTop: Spacing.sm,
  },
  columnItem: {
    flex: 1,
    alignItems: 'center',
  },
  colCount: {
    fontSize: 10,
    fontWeight: '700',
    height: 16,
  },
  colTrack: {
    width: '100%',
    maxWidth: 26,
    height: 92,
    borderRadius: Radii.sm,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  colFill: {
    width: '100%',
    borderRadius: Radii.sm,
  },
  colLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 6,
  },
  deltaPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    marginBottom: Spacing.sm,
  },
  deltaText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
