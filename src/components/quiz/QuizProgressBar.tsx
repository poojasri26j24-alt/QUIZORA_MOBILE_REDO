import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Radii, Spacing, Typography } from '../../constants';
import { useTheme } from '../../stores';

interface QuizProgressBarProps {
  current: number;
  total: number;
  onClose: () => void;
}

export function QuizProgressBar({
  current,
  total,
  onClose,
}: QuizProgressBarProps) {
  const { colors } = useTheme();
  const ratio = total > 0 ? ((current + 1) / total) * 100 : 0;

  return (
    <View style={styles.topBar}>
      <TouchableOpacity
        style={[
          styles.closeBtn,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
        onPress={onClose}
      >
        <Ionicons name="close" size={20} color={colors.textPrimary} />
      </TouchableOpacity>
      <View
        style={[styles.progressTrack, { backgroundColor: colors.border }]}
      >
        <View
          style={[
            styles.progressFill,
            { width: `${ratio}%`, backgroundColor: colors.accent },
          ]}
        />
      </View>
      <Text style={[styles.counterText, { color: colors.textSecondary }]}>
        {current + 1}/{total}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md + 2,
    gap: Spacing.md,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  progressTrack: {
    flex: 1,
    height: 8,
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: Radii.pill,
  },
  counterText: {
    ...Typography.caption,
    fontSize: 13,
    fontWeight: '700',
  },
});
