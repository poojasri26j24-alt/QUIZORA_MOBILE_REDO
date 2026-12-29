import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Radii, Typography } from '../../constants';
import { useTheme } from '../../stores';

interface StatPillProps {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  label: string;
  variant?: 'default' | 'accent';
}

export function StatPill({
  icon,
  iconColor,
  label,
  variant = 'default',
}: StatPillProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.pill,
        {
          backgroundColor:
            variant === 'accent' ? colors.accentSoft : colors.surface,
          borderColor: variant === 'accent' ? colors.accent : colors.border,
        },
      ]}
    >
      <Ionicons name={icon} size={15} color={iconColor} />
      <Text style={[styles.label, { color: colors.textPrimary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  label: {
    ...Typography.caption,
    fontSize: 13,
    fontWeight: '700',
  },
});
