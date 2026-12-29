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
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../theme/colors';
import { CULTURE_MODULES, DAILY_SPOTLIGHT } from '../data/culturalData';
import { useProgress } from '../context/ProgressContext';
import type { RootStackParamList } from '../types/quizora';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const navigation = useNavigation<NavProp>();
  const { xp, streakDays, completedModuleIds } = useProgress();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Brand Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brandTag}>CULTURAL LEARNING STUDIO</Text>
            <Text style={styles.brandTitle}>QUIZORA</Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statPill}>
              <Ionicons name="flame" size={16} color={Colors.coral} />
              <Text style={styles.statText}>{streakDays}d</Text>
            </View>
            <View style={[styles.statPill, styles.xpPill]}>
              <Ionicons name="sparkles" size={15} color={Colors.accent} />
              <Text style={styles.statText}>{xp} XP</Text>
            </View>
          </View>
        </View>

        {/* Daily Cultural Spotlight Card */}
        <LinearGradient
          colors={[Colors.primaryDark, Colors.primaryLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.spotlightCard}
        >
          <View style={styles.spotlightBadge}>
            <Text style={styles.spotlightBadgeText}>{DAILY_SPOTLIGHT.tag}</Text>
          </View>
          <Text style={styles.spotlightTitle}>{DAILY_SPOTLIGHT.title}</Text>
          <Text style={styles.spotlightSummary}>{DAILY_SPOTLIGHT.summary}</Text>
          <View style={styles.spotlightActions}>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('CultureDetail', { moduleId: DAILY_SPOTLIGHT.moduleId })
              }
            >
              <Text style={styles.primaryButtonText}>Read Story</Text>
              <Ionicons name="arrow-forward" size={16} color={Colors.primaryDark} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('QuizPlay', { moduleId: DAILY_SPOTLIGHT.moduleId })
              }
            >
              <Ionicons name="play-circle" size={18} color={Colors.white} />
              <Text style={styles.secondaryButtonText}>Quick Quiz</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Learning Progress Summary */}
        <View style={styles.progressBanner}>
          <View style={styles.progressTextGroup}>
            <Text style={styles.progressHeading}>Your Cultural Journey</Text>
            <Text style={styles.progressSubtext}>
              {completedModuleIds.length} of {CULTURE_MODULES.length} world cultures explored
            </Text>
          </View>
          <View style={styles.progressCircle}>
            <Text style={styles.progressPercent}>
              {Math.round((completedModuleIds.length / CULTURE_MODULES.length) * 100)}%
            </Text>
          </View>
        </View>

        {/* Featured Cultural Journeys */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Cultures</Text>
          <Text style={styles.sectionCaption}>Tap to learn & quiz</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {CULTURE_MODULES.map((item) => {
            const isCompleted = completedModuleIds.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.cultureCard}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('CultureDetail', { moduleId: item.id })}
              >
                <LinearGradient
                  colors={item.gradientColors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.cultureCardTop}
                >
                  <Text style={styles.cultureEmoji}>{item.emoji}</Text>
                  <View style={styles.regionChip}>
                    <Text style={styles.regionChipText}>{item.region}</Text>
                  </View>
                </LinearGradient>
                <View style={styles.cultureCardBody}>
                  <Text style={styles.cultureTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.cultureSubtitle} numberOfLines={2}>
                    {item.subtitle}
                  </Text>
                  <View style={styles.cultureFooter}>
                    <Text style={styles.cultureMeta}>
                      {item.questions.length} Qs · +{item.xpReward} XP
                    </Text>
                    {isCompleted && (
                      <Ionicons name="checkmark-circle" size={18} color={Colors.success} />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Quick Interactive Challenges */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Interactive Challenges</Text>
        </View>

        {CULTURE_MODULES.slice(0, 3).map((mod) => (
          <TouchableOpacity
            key={mod.id}
            style={styles.challengeRow}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('QuizPlay', { moduleId: mod.id })}
          >
            <View style={styles.challengeIconBox}>
              <Text style={styles.challengeEmoji}>{mod.emoji}</Text>
            </View>
            <View style={styles.challengeInfo}>
              <Text style={styles.challengeTitle}>{mod.title}</Text>
              <Text style={styles.challengeMeta}>
                {mod.difficulty} · {mod.questions.length} Questions · {mod.xpReward} XP
              </Text>
            </View>
            <View style={styles.playPill}>
              <Ionicons name="play" size={14} color={Colors.white} />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  brandTag: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: Colors.coral,
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.primaryDark,
    letterSpacing: 0.8,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  xpPill: {
    backgroundColor: Colors.accentSoft,
    borderColor: '#F7D794',
  },
  statText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  spotlightCard: {
    marginHorizontal: 20,
    borderRadius: 22,
    padding: 20,
    elevation: 4,
    shadowColor: '#1A1423',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
  },
  spotlightBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(245, 166, 35, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 10,
  },
  spotlightBadgeText: {
    color: Colors.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  spotlightTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: Colors.white,
    marginBottom: 6,
  },
  spotlightSummary: {
    fontSize: 14,
    lineHeight: 20,
    color: '#E6DFEE',
    marginBottom: 18,
  },
  spotlightActions: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  progressBanner: {
    marginHorizontal: 20,
    marginTop: 18,
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  progressTextGroup: {
    flex: 1,
    paddingRight: 12,
  },
  progressHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  progressSubtext: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  progressCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  progressPercent: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  sectionCaption: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  horizontalList: {
    paddingHorizontal: 20,
    gap: 14,
  },
  cultureCard: {
    width: 210,
    backgroundColor: Colors.surface,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cultureCardTop: {
    height: 100,
    padding: 12,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  cultureEmoji: {
    fontSize: 38,
  },
  regionChip: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
  },
  regionChipText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  cultureCardBody: {
    padding: 14,
  },
  cultureTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cultureSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
    marginBottom: 10,
  },
  cultureFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cultureMeta: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryLight,
  },
  challengeRow: {
    marginHorizontal: 20,
    marginBottom: 10,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  challengeIconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: Colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  challengeEmoji: {
    fontSize: 24,
  },
  challengeInfo: {
    flex: 1,
  },
  challengeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  challengeMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  playPill: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
