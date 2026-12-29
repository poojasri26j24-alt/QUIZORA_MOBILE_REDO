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
import { CulturalIllustration } from '../components';
import { Radii, Spacing, Typography } from '../constants';
import { categoryService, topicService } from '../services';
import { useProgressStore, useTheme } from '../stores';

interface CultureDetailScreenProps {
  moduleId: string;
}

export function CultureDetailScreen({ moduleId }: CultureDetailScreenProps) {
  const { colors } = useTheme();
  const {
    markTopicStudied,
    bookmarkedTopicIds,
    completedTopicIds,
    toggleBookmark,
    toggleTopicCompleted,
  } = useProgressStore();

  const topic = topicService.getTopicById(moduleId);
  const category = categoryService.getCategoryById(topic.categoryId);
  const relatedTopics = topicService.getRelatedTopics(topic.id);
  const { previousTopic, nextTopic } = topicService.getAdjacentTopics(topic.id);

  const isBookmarked = bookmarkedTopicIds.includes(topic.id);
  const isCompleted = completedTopicIds.includes(topic.id);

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
        {/* Topic Hero Header */}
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
              accessibilityLabel={
                isBookmarked ? 'Remove bookmark' : 'Bookmark topic'
              }
            >
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={isBookmarked ? '#F5B041' : '#FFFFFF'}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.illustrationWrap}>
            <CulturalIllustration
              emoji={topic.emoji}
              gradientColors={topic.gradientColors}
              size="md"
              badgeText={category.title}
            />
          </View>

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
          {/* Mark as Completed & Back to Categories Quick Actions */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[
                styles.actionPill,
                {
                  backgroundColor: isCompleted
                    ? colors.successSoft
                    : colors.surface,
                  borderColor: isCompleted ? colors.success : colors.border,
                },
              ]}
              activeOpacity={0.85}
              onPress={() => toggleTopicCompleted(topic.id)}
            >
              <Ionicons
                name={isCompleted ? 'checkmark-circle' : 'checkmark-circle-outline'}
                size={18}
                color={isCompleted ? colors.success : colors.primary}
              />
              <Text
                style={[
                  styles.actionPillText,
                  { color: isCompleted ? colors.success : colors.textPrimary },
                ]}
              >
                {isCompleted ? 'Completed' : 'Mark as Completed'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionPill,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
              activeOpacity={0.85}
              onPress={() => router.replace('/(tabs)/learn')}
            >
              <Ionicons
                name="grid-outline"
                size={16}
                color={colors.primary}
              />
              <Text
                style={[styles.actionPillText, { color: colors.textPrimary }]}
              >
                Back to Categories
              </Text>
            </TouchableOpacity>
          </View>

          {/* Introduction */}
          <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
            Introduction
          </Text>
          <Text style={[styles.bodyText, { color: colors.textSecondary }]}>
            {topic.introduction}
          </Text>

          {/* Important Facts */}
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

          {/* Examples */}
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

          {/* Detailed Information */}
          <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
            Detailed Information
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
          <Text
            style={[
              styles.bodyText,
              { color: colors.textSecondary, marginTop: Spacing.md },
            ]}
          >
            {topic.detailedExplanation}
          </Text>

          {/* Related Topics */}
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
                    onPress={() => router.replace(`/culture/${related.id}`)}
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

          {/* Previous and Next Topic Navigation */}
          <View style={styles.prevNextRow}>
            <TouchableOpacity
              style={[
                styles.prevNextCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: previousTopic ? 1 : 0.45,
                },
              ]}
              disabled={!previousTopic}
              onPress={() =>
                previousTopic && router.replace(`/culture/${previousTopic.id}`)
              }
            >
              <View style={styles.prevNextHeader}>
                <Ionicons
                  name="arrow-back"
                  size={14}
                  color={colors.textMuted}
                />
                <Text
                  style={[styles.prevNextOverline, { color: colors.textMuted }]}
                >
                  PREVIOUS
                </Text>
              </View>
              <Text
                style={[styles.prevNextTitle, { color: colors.textPrimary }]}
                numberOfLines={1}
              >
                {previousTopic ? previousTopic.title : 'First Topic'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.prevNextCard,
                styles.nextCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: nextTopic ? 1 : 0.45,
                },
              ]}
              disabled={!nextTopic}
              onPress={() =>
                nextTopic && router.replace(`/culture/${nextTopic.id}`)
              }
            >
              <View style={styles.prevNextHeader}>
                <Text
                  style={[styles.prevNextOverline, { color: colors.textMuted }]}
                >
                  NEXT
                </Text>
                <Ionicons
                  name="arrow-forward"
                  size={14}
                  color={colors.textMuted}
                />
              </View>
              <Text
                style={[styles.prevNextTitle, { color: colors.textPrimary }]}
                numberOfLines={1}
              >
                {nextTopic ? nextTopic.title : 'Last Topic'}
              </Text>
            </TouchableOpacity>
          </View>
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
  illustrationWrap: {
    borderRadius: Radii.lg,
    overflow: 'hidden',
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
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
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  actionPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: Radii.md,
    borderWidth: 1,
  },
  actionPillText: {
    fontSize: 12,
    fontWeight: '700',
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
  prevNextRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xxl,
  },
  prevNextCard: {
    flex: 1,
    borderRadius: Radii.md + 2,
    padding: 12,
    borderWidth: 1,
  },
  nextCard: {
    alignItems: 'flex-end',
  },
  prevNextHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  prevNextOverline: {
    ...Typography.overline,
  },
  prevNextTitle: {
    fontSize: 13,
    fontWeight: '700',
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
