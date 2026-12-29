import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  CulturalIllustration,
  QuizoraLogo,
  ThemeToggleButton,
} from '../components';
import { APP_CONFIG, Radii, Spacing, Typography } from '../constants';
import { useTheme } from '../stores';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const { colors } = useTheme();

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View style={styles.topRow}>
          <Text style={[styles.topLabel, { color: colors.coral }]}>
            {APP_CONFIG.tagline}
          </Text>
          <ThemeToggleButton />
        </View>

        {/* Brand & Tagline */}
        <View style={styles.brandBlock}>
          <QuizoraLogo size="md" />
          <Text style={[styles.appName, { color: colors.textPrimary }]}>
            {APP_CONFIG.appName}
          </Text>
          <Text style={[styles.tagline, { color: colors.accent }]}>
            {APP_CONFIG.heroTagline}
          </Text>
        </View>

        {/* Cultural Illustration */}
        <View style={styles.illustrationWrap}>
          <CulturalIllustration
            emoji="🌍"
            gradientColors={['#2B1F42', '#7B4397']}
            size="lg"
            badgeText="World Heritage"
          />
        </View>

        {/* Short Introduction */}
        <View
          style={[
            styles.introCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.introTitle, { color: colors.textPrimary }]}>
            Your pocket guide to world cultures
          </Text>
          <Text style={[styles.introBody, { color: colors.textSecondary }]}>
            Discover timeless traditions, art, and heritage from across the
            globe through bite-sized stories and interactive quizzes designed to
            make cultural learning memorable.
          </Text>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: colors.accent }]}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('Onboarding')}
          >
            <Text style={[styles.primaryText, { color: colors.onAccent }]}>
              Get Started
            </Text>
            <Ionicons name="arrow-forward" size={18} color={colors.onAccent} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.skipButton}
            activeOpacity={0.75}
            onPress={() => navigation.replace('MainTabs')}
          >
            <Text style={[styles.skipText, { color: colors.primary }]}>
              Skip to Home Dashboard
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topLabel: {
    ...Typography.overline,
  },
  brandBlock: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  appName: {
    ...Typography.brand,
    fontSize: 30,
    letterSpacing: 2,
    marginTop: Spacing.md,
  },
  tagline: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: Spacing.xs,
  },
  illustrationWrap: {
    marginTop: Spacing.xl,
  },
  introCard: {
    marginTop: Spacing.xl,
    borderRadius: Radii.lg,
    padding: Spacing.xl,
    borderWidth: 1,
  },
  introTitle: {
    ...Typography.h2,
    marginBottom: Spacing.sm,
  },
  introBody: {
    ...Typography.body,
  },
  actions: {
    marginTop: Spacing.xxl,
    gap: Spacing.sm,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: Radii.md + 2,
  },
  primaryText: {
    fontSize: 16,
    fontWeight: '800',
  },
  skipButton: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
