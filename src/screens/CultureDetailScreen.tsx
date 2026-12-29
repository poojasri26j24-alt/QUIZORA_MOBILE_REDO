import React, { useEffect } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Radii, Spacing, Typography } from '../constants';
import { topicService } from '../services';
import { useProgressStore, useTheme } from '../stores';

interface CultureDetailScreenProps {
  moduleId: string;
}

export function CultureDetailScreen({ moduleId }: CultureDetailScreenProps) {
  const { colors } = useTheme();
  const { markTopicStudied } = useProgressStore();
  const topic = topicService.getTopicById(moduleId);

  useEffect(() => {
    markTopicStudied(topic.id);
  }, [topic.id]);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/learn');
    }
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['bottom']}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={topic.gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.heroEmoji}>{topic.emoji}</Text>
          <Text style={styles.heroRegion}>{topic.region.toUpperCase()}</Text>
          <Text style={styles.heroTitle}>{topic.title}</Text>
          <Text style={styles.heroSubtitle}>{topic.subtitle}</Text>
          <View style={styles.metaBar}>
            <Text style={styles.metaText}>{topic.readTimeMinutes} min read</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>{topic.difficulty}</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>+{topic.xpReward} XP</Text>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
            Cultural Overview
          </Text>
          <Text style={[styles.overviewText, { color: colors.textSecondary }]}>
            {topic.overview}
          </Text>

          <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
            Key Cultural Highlights
          </Text>
          {topic.facts.map((fact, idx) => (
            <View
              key={fact.id}
              style={[
                styles.factCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.factNumber,
                  { backgroundColor: colors.accentSoft },
                ]}
              >
                <Text
                  style={[styles.factNumberText, { color: colors.accent }]}
                >
                  {idx + 1}
                </Text>
              </View>
              <View style={styles.factContent}>
                <Text style={[styles.factTitle, { color: colors.textPrimary }]}>
                  {fact.title}
                </Text>
                <Text
                  style={[styles.factDesc, { color: colors.textSecondary }]}
                >
                  {fact.description}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View
        style={[
          styles.footerBar,
          {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.quizButton, { backgroundColor: colors.accent }]}
          activeOpacity={0.9}
          onPress={() => router.push(`/quiz/${topic.id}`)}
        >
          <Ionicons name="sparkles" size={18} color={colors.onAccent} />
          <Text style={[styles.quizButtonText, { color: colors.onAccent }]}>
            Take {topic.questionCount}-Question Quiz
          </Text>
          <Ionicons name="arrow-forward" size={18} color={colors.onAccent} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  hero: {
    paddingTop: 52,
    paddingHorizontal: Spacing.xl,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  heroEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  heroRegion: {
    ...Typography.overline,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 14,
  },
  metaBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  metaDot: {
    color: 'rgba(255,255,255,0.6)',
  },
  body: {
    padding: Spacing.xl,
  },
  sectionLabel: {
    ...Typography.h2,
    fontSize: 17,
    marginBottom: 10,
    marginTop: 8,
  },
  overviewText: {
    ...Typography.body,
    lineHeight: 23,
    marginBottom: 18,
  },
  factCard: {
    flexDirection: 'row',
    borderRadius: Radii.md + 2,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
  },
  factNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  factNumberText: {
    fontSize: 13,
    fontWeight: '800',
  },
  factContent: {
    flex: 1,
  },
  factTitle: {
    ...Typography.h3,
    fontSize: 15,
    marginBottom: 4,
  },
  factDesc: {
    ...Typography.bodySmall,
  },
  footerBar: {
    padding: Spacing.lg,
    borderTopWidth: 1,
  },
  quizButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: Radii.md + 2,
  },
  quizButtonText: {
    fontSize: 16,
    fontWeight: '800',
  },
});
