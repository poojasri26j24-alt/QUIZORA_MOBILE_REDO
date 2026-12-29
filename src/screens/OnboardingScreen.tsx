import React, { useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CulturalIllustration, QuizoraLogo } from '../components';
import { APP_CONFIG, Radii, Spacing, Typography } from '../constants';
import { useTheme } from '../stores';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

interface OnboardingSlide {
  id: string;
  emoji: string;
  badge: string;
  title: string;
  description: string;
  gradientColors: [string, string];
}

const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: 'discover',
    emoji: '🪔',
    badge: 'Explore Culture',
    title: 'Discover Living Traditions',
    description:
      'Journey across Asia, Europe, the Americas, and Africa with curated cultural stories and regional highlights.',
    gradientColors: ['#D94E41', '#F5A623'],
  },
  {
    id: 'learn',
    emoji: '🏛️',
    badge: 'Learn Deeply',
    title: 'Bite-Sized Heritage Lessons',
    description:
      'Read concise, engaging overviews on festivals, architecture, crafts, and philosophies in just a few minutes.',
    gradientColors: ['#1E3A8A', '#0EA5E9'],
  },
  {
    id: 'play',
    emoji: '🏆',
    badge: 'Play & Master',
    title: 'Interactive Quizzes & XP',
    description:
      'Test your knowledge with instant cultural explanations, build daily streaks, and unlock explorer badges.',
    gradientColors: ['#2B1F42', '#7B4397'],
  },
];

export function OnboardingScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();
  const { colors } = useTheme();
  const listRef = useRef<FlatList<OnboardingSlide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const isLastSlide = activeIndex === ONBOARDING_SLIDES.length - 1;

  const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  const handleNext = () => {
    if (isLastSlide) {
      navigation.replace('MainTabs');
      return;
    }
    const nextIndex = activeIndex + 1;
    listRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    setActiveIndex(nextIndex);
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.brandMini}>
          <QuizoraLogo size="sm" />
          <View>
            <Text style={[styles.brandName, { color: colors.textPrimary }]}>
              {APP_CONFIG.appName}
            </Text>
            <Text style={[styles.brandTagline, { color: colors.accent }]}>
              {APP_CONFIG.heroTagline}
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={() => navigation.replace('MainTabs')}>
          <Text style={[styles.skipText, { color: colors.textSecondary }]}>
            Skip
          </Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <FlatList
        ref={listRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.illustrationBox}>
              <CulturalIllustration
                emoji={item.emoji}
                gradientColors={item.gradientColors}
                size="lg"
                badgeText={item.badge}
              />
            </View>

            <View
              style={[
                styles.textCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[styles.slideTitle, { color: colors.textPrimary }]}>
                {item.title}
              </Text>
              <Text
                style={[styles.slideDesc, { color: colors.textSecondary }]}
              >
                {item.description}
              </Text>
            </View>
          </View>
        )}
      />

      {/* Pagination & CTA */}
      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          {ONBOARDING_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <View
                key={slide.id}
                style={[
                  styles.dot,
                  {
                    width: active ? 24 : 8,
                    backgroundColor: active ? colors.accent : colors.border,
                  },
                ]}
              />
            );
          })}
        </View>

        <TouchableOpacity
          style={[
            styles.ctaButton,
            {
              backgroundColor: isLastSlide ? colors.accent : colors.primary,
            },
          ]}
          activeOpacity={0.9}
          onPress={handleNext}
        >
          <Text
            style={[
              styles.ctaText,
              { color: isLastSlide ? colors.onAccent : colors.onPrimary },
            ]}
          >
            {isLastSlide ? 'Get Started' : 'Continue'}
          </Text>
          <Ionicons
            name="arrow-forward"
            size={18}
            color={isLastSlide ? colors.onAccent : colors.onPrimary}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  brandMini: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  brandName: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  brandTagline: {
    fontSize: 11,
    fontWeight: '700',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '700',
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  illustrationBox: {
    marginBottom: Spacing.xxl,
  },
  textCard: {
    borderRadius: Radii.xl,
    padding: Spacing.xxl,
    borderWidth: 1,
  },
  slideTitle: {
    ...Typography.h1,
    marginBottom: Spacing.md,
  },
  slideDesc: {
    ...Typography.body,
    lineHeight: 23,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.xl,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: Radii.pill,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: Radii.md + 2,
  },
  ctaText: {
    fontSize: 16,
    fontWeight: '800',
  },
});
