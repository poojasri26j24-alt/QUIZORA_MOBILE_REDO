import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Radii } from '../../constants';
import { useTheme } from '../../stores';

interface QuizoraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  onDarkSurface?: boolean;
}

/**
 * Branded QUIZORA emblem combining a warm saffron-to-coral cultural medallion,
 * compass/globe motif, and clean geometric framing.
 */
export function QuizoraLogo({
  size = 'md',
  showWordmark = false,
  onDarkSurface = false,
}: QuizoraLogoProps) {
  const { colors } = useTheme();

  const boxSize = size === 'lg' ? 92 : size === 'sm' ? 44 : 68;
  const iconSize = size === 'lg' ? 42 : size === 'sm' ? 22 : 32;
  const radius = size === 'lg' ? 28 : size === 'sm' ? 14 : 22;

  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={['#F5A623', '#D95843']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.badge,
          {
            width: boxSize,
            height: boxSize,
            borderRadius: radius,
          },
        ]}
      >
        <View style={styles.innerRing}>
          <Ionicons name="compass" size={iconSize} color="#FFFFFF" />
        </View>
      </LinearGradient>

      {showWordmark && (
        <Text
          style={[
            styles.wordmark,
            {
              color: onDarkSurface ? '#FFFFFF' : colors.textPrimary,
              fontSize: size === 'lg' ? 32 : 24,
            },
          ]}
        >
          QUIZORA
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#1A1423',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  innerRing: {
    width: '76%',
    height: '76%',
    borderRadius: Radii.pill,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  wordmark: {
    marginTop: 14,
    fontWeight: '800',
    letterSpacing: 2.4,
  },
});
