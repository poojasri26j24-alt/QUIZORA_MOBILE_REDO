import React from 'react';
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
import { TopicListCard } from '../components';
import { Radii, Spacing, Typography } from '../constants';
import { categoryService } from '../services';
import { useProgressStore, useTheme } from '../stores';

interface CategoryTopicsScreenProps {
  categoryId: string;
}

export function CategoryTopicsScreen({
  categoryId,
}: CategoryTopicsScreenProps) {
  const { colors } = useTheme();
  const { completedTopicIds } = useProgressStore();
  const category = categoryService.getCategoryById(categoryId);
  const topics = categoryService.getTopicsForCategory(category.id);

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
          colors={category.gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.heroEmoji}>{category.emoji}</Text>
          <Text style={styles.heroOverline}>CULTURAL CATEGORY</Text>
          <Text style={styles.heroTitle}>{category.title}</Text>
          <Text style={styles.heroDesc}>{category.description}</Text>
        </LinearGradient>

        <View style={styles.body}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Learning Topics ({topics.length})
          </Text>

          {topics.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <Ionicons
                name="sparkles-outline"
                size={32}
                color={colors.accent}
              />
              <Text
                style={[styles.emptyTitle, { color: colors.textPrimary }]}
              >
                New lessons arriving soon
              </Text>
              <Text
                style={[styles.emptyDesc, { color: colors.textSecondary }]}
              >
                This category is ready for upcoming cultural topics and quizzes.
                Explore other available lessons in the meantime!
              </Text>
              <TouchableOpacity
                style={[styles.browseBtn, { backgroundColor: colors.primary }]}
                onPress={handleBack}
              >
                <Text
                  style={[styles.browseBtnText, { color: colors.onPrimary }]}
                >
                  Back to Categories
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.topicsList}>
              {topics.map((topic) => (
                <TopicListCard
                  key={topic.id}
                  topic={topic}
                  isCompleted={completedTopicIds.includes(topic.id)}
                  onPress={() => router.push(`/culture/${topic.id}`)}
                />
              ))}
            </View>
          )}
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
    paddingBottom: 28,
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
    fontSize: 44,
    marginBottom: 8,
  },
  heroOverline: {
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
  heroDesc: {
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(255,255,255,0.9)',
  },
  body: {
    padding: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h2,
    marginBottom: Spacing.md,
  },
  topicsList: {
    gap: Spacing.md,
  },
  emptyCard: {
    borderRadius: Radii.lg,
    padding: Spacing.xxl,
    borderWidth: 1,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  emptyTitle: {
    ...Typography.h3,
    marginTop: Spacing.xs,
  },
  emptyDesc: {
    ...Typography.bodySmall,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  browseBtn: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: Radii.md,
  },
  browseBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
});
