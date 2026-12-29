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
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors } from '../theme/colors';
import { CULTURE_MODULES } from '../data/culturalData';
import type { RootStackParamList } from '../types/quizora';

type Props = NativeStackScreenProps<RootStackParamList, 'CultureDetail'>;

export function CultureDetailScreen({ route, navigation }: Props) {
  const { moduleId } = route.params;
  const mod = CULTURE_MODULES.find((m) => m.id === moduleId) ?? CULTURE_MODULES[0];

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={mod.gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={22} color={Colors.white} />
          </TouchableOpacity>
          <Text style={styles.heroEmoji}>{mod.emoji}</Text>
          <Text style={styles.heroRegion}>{mod.region.toUpperCase()}</Text>
          <Text style={styles.heroTitle}>{mod.title}</Text>
          <Text style={styles.heroSubtitle}>{mod.subtitle}</Text>
          <View style={styles.metaBar}>
            <Text style={styles.metaText}>{mod.readTimeMinutes} min read</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>{mod.difficulty}</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>+{mod.xpReward} XP</Text>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <Text style={styles.sectionLabel}>Cultural Overview</Text>
          <Text style={styles.overviewText}>{mod.overview}</Text>

          <Text style={styles.sectionLabel}>Key Cultural Highlights</Text>
          {mod.facts.map((fact, idx) => (
            <View key={fact.title} style={styles.factCard}>
              <View style={styles.factNumber}>
                <Text style={styles.factNumberText}>{idx + 1}</Text>
              </View>
              <View style={styles.factContent}>
                <Text style={styles.factTitle}>{fact.title}</Text>
                <Text style={styles.factDesc}>{fact.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footerBar}>
        <TouchableOpacity
          style={styles.quizButton}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('QuizPlay', { moduleId: mod.id })}
        >
          <Ionicons name="sparkles" size={18} color={Colors.primaryDark} />
          <Text style={styles.quizButtonText}>
            Take {mod.questions.length}-Question Quiz
          </Text>
          <Ionicons name="arrow-forward" size={18} color={Colors.primaryDark} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  hero: {
    paddingTop: 52,
    paddingHorizontal: 20,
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
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: Colors.white,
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
    color: Colors.white,
  },
  metaDot: {
    color: 'rgba(255,255,255,0.6)',
  },
  body: {
    padding: 20,
  },
  sectionLabel: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 10,
    marginTop: 8,
  },
  overviewText: {
    fontSize: 15,
    lineHeight: 23,
    color: Colors.textSecondary,
    marginBottom: 18,
  },
  factCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  factNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  factNumberText: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  factContent: {
    flex: 1,
  },
  factTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  factDesc: {
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  footerBar: {
    padding: 16,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  quizButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.accent,
    paddingVertical: 15,
    borderRadius: 16,
  },
  quizButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
});
