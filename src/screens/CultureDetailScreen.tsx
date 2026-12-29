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
  const { markTopicStudied, bookmarkedTopicIds, toggleBookmark } =
    useProgressStore();
  const topic = topicService.getTopicById(moduleId);
  const relatedTopics = topicService.getRelatedTopics(topic.id);
  const isBookmarked = bookmarkedTopicIds.includes(topic.id);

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
        {/* 1. Topic Title Hero */}
        <LinearGradient
          colors={topic.gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroTopRow}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => toggleBookmark(topic.id)}
            >
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={isBookmarked ? '#F5B041' : '#FFFFFF'}
              />
            </TouchableOpacity>
          </View>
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
          {/* 2. Introduction */}
          <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
            Introduction
          </Text>
          <Text style={[styles.bodyText, { color: colors.textSecondary }]}>
            {topic.introduction}
          </Text>

          {/* 3. Important Facts */}
          <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
            Important Facts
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

          {/* 4. Examples */}
          <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
            Examples
          </Text>
          <View
            style={[
              styles.examplesCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            {topic.examples.map((example) => (
              <View key={example} style={styles.exampleRow}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={18}
                  color={colors.primary}
                  style={styles.exampleIcon}
                />
                <Text
                  style={[styles.exampleText, { color: colors.textSecondary }]}
                >
                  {example}
                </Text>
              </View>
            ))}
          </View>

          {/* 5. Interesting Information */}
          <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
            Interesting Information
          </Text>
          <View
            style={[
              styles.calloutCard,
              {
                backgroundColor: colors.accentSoft,
                borderColor: colors.accent,
              },
            ]}
          >
            <Ionicons name="bulb-outline" size={22} color={colors.accent} />
            <Text style={[styles.calloutText, { color: colors.textPrimary }]}>
              {topic.interestingInfo}
            </Text>
          </View>

          {/* 6. Detailed Explanation */}
          <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
            Detailed Explanation
          </Text>
          <Text style={[styles.bodyText, { color: colors.textSecondary }]}>
            {topic.detailedExplanation}
          </Text>

          {/* 7. Related Topics */}
          {relatedTopics.length > 0 && (
            <>
              <Text
                style={[styles.sectionLabel, { color: colors.textPrimary }]}
              >
                Related Topics
              </Text>
              <View style={styles.relatedList}>
                {relatedTopics.map((related) => (
                  <TouchableOpacity
                    key={related.id}
                    style={[
                      styles.relatedCard,
                      {
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                      },
                    ]}
                    activeOpacity={0.85}
                    onPress={() => router.push(`/culture/${related.id}`)}
                  >
                    <Text style={styles.relatedEmoji}>{related.emoji}</Text>
                    <View style={styles.relatedInfo}>
                      <Text
                        style={[
                          styles.relatedTitle,
                          { color: colors.textPrimary },
                        ]}
                      >
                        {related.title}
                      </Text>
                      <Text
                        style={[
                          styles.relatedSub,
                          { color: colors.textSecondary },
                        ]}
                        numberOfLines={1}
                      >
                        {related.subtitle}
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={colors.textMuted}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}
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
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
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
    fontSize: 24,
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
    marginTop: 14,
  },
  bodyText: {
    ...Typography.body,
    lineHeight: 23,
    marginBottom: 6,
  },
  factCard: {
    flexDirection: 'row',
    borderRadius: Radii.md + 2,
    padding: 14,
    marginBottom: 10,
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
  examplesCard: {
    borderRadius: Radii.md + 2,
    padding: 14,
    borderWidth: 1,
    gap: 10,
  },
  exampleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  exampleIcon: {
    marginTop: 2,
  },
  exampleText: {
    ...Typography.bodySmall,
    flex: 1,
  },
  calloutCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderRadius: Radii.md + 2,
    padding: 16,
    borderWidth: 1,
  },
  calloutText: {
    ...Typography.bodySmall,
    fontWeight: '600',
    flex: 1,
  },
  relatedList: {
    gap: 10,
  },
  relatedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radii.md + 2,
    padding: 14,
    borderWidth: 1,
    gap: 12,
  },
  relatedEmoji: {
    fontSize: 24,
  },
  relatedInfo: {
    flex: 1,
  },
  relatedTitle: {
    ...Typography.h3,
    fontSize: 14,
  },
  relatedSub: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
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
