import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface CulturalIllustrationProps {
  emoji: string;
  gradientColors: [string, string];
  size?: 'sm' | 'md' | 'lg';
  badgeText?: string;
}

/**
 * Clean geometric cultural artwork combining layered translucent rings,
 * gradient backdrop, and a centered cultural emblem.
 */
export function CulturalIllustration({
  emoji,
  gradientColors,
  size = 'md',
  badgeText,
}: CulturalIllustrationProps) {
  const dimensions =
    size === 'sm'
      ? { height: 64, width: 64, emojiSize: 28, ringOuter: 54, ringInner: 38, radius: 16 }
      : size === 'lg'
        ? { height: 140, width: undefined, emojiSize: 52, ringOuter: 112, ringInner: 78, radius: 22 }
        : { height: 108, width: undefined, emojiSize: 40, ringOuter: 84, ringInner: 58, radius: 0 };

  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.container,
        {
          height: dimensions.height,
          width: dimensions.width,
          borderRadius: dimensions.radius,
        },
      ]}
    >
      {/* Subtle geometric rings */}
      <View
        style={[
          styles.ring,
          {
            width: dimensions.ringOuter,
            height: dimensions.ringOuter,
            borderRadius: dimensions.ringOuter / 2,
          },
        ]}
      />
      <View
        style={[
          styles.ringInner,
          {
            width: dimensions.ringInner,
            height: dimensions.ringInner,
            borderRadius: dimensions.ringInner / 2,
          },
        ]}
      />

      <Text style={{ fontSize: dimensions.emojiSize }}>{emoji}</Text>

      {badgeText && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badgeText}</Text>
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  ring: {
    position: 'absolute',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  ringInner: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.24)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});
