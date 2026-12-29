import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { QuizoraLogo } from '../components';
import { APP_CONFIG, Spacing, Typography } from '../constants';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Welcome');
    }, 1600);

    return () => clearTimeout(timer);
  }, [navigation, opacity]);

  return (
    <LinearGradient
      colors={['#171124', '#2B1F42', '#3D2B5C']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea}>
        <Pressable
          style={styles.content}
          onPress={() => navigation.replace('Welcome')}
        >
          <Animated.View style={[styles.centerBlock, { opacity }]}>
            <QuizoraLogo size="lg" showWordmark onDarkSurface />
            <Text style={styles.tagline}>{APP_CONFIG.heroTagline}</Text>
          </Animated.View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>{APP_CONFIG.tagline}</Text>
          </View>
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xxl * 2,
    paddingHorizontal: Spacing.xl,
  },
  centerBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagline: {
    marginTop: Spacing.sm + 2,
    fontSize: 15,
    fontWeight: '600',
    color: '#F5B041',
    letterSpacing: 0.4,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    ...Typography.overline,
    color: 'rgba(255,255,255,0.55)',
  },
});
