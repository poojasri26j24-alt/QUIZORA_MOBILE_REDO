import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../theme/colors';
import { CULTURE_MODULES } from '../data/culturalData';
import { useProgress } from '../context/ProgressContext';
import type { RegionKey, RootStackParamList } from '../types/quizora';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const REGIONS: ('All' | RegionKey)[] = ['All', 'Asia', 'Europe', 'Americas', 'Africa'];

export function ExploreScreen() {
  const navigation = useNavigation<NavProp>();
  const { completedModuleIds } = useProgress();
  const [selectedRegion, setSelectedRegion] = useState<'All' | RegionKey>('All');
  const [query, setQuery] = useState('');

  const filteredModules = useMemo(() => {
    return CULTURE_MODULES.filter((mod) => {
      const matchesRegion = selectedRegion === 'All' || mod.region === selectedRegion;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.region.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [selectedRegion, query]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore Cultures</Text>
        <Text style={styles.subtitle}>Curated stories, traditions, and heritage lessons</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={Colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search regions, traditions, or topics..."
          placeholderTextColor={Colors.textMuted}
          value={query}
          onChangeText={setQuery}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Region Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipScroll}
        contentContainerStyle={styles.chipRow}
      >
        {REGIONS.map((region) => {
          const active = region === selectedRegion;
          return (
            <TouchableOpacity
              key={region}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setSelectedRegion(region)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{region}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Module List */}
      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredModules.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="compass-outline" size={42} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No cultural modules found</Text>
            <Text style={styles.emptySub}>Try clearing your search or choosing another region.</Text>
          </View>
        ) : (
          filteredModules.map((mod) => {
            const done = completedModuleIds.includes(mod.id);
            return (
              <TouchableOpacity
                key={mod.id}
                style={styles.card}
                activeOpacity={0.88}
                onPress={() => navigation.navigate('CultureDetail', { moduleId: mod.id })}
              >
                <View style={styles.cardEmojiBox}>
                  <Text style={styles.cardEmoji}>{mod.emoji}</Text>
                </View>
                <View style={styles.cardBody}>
                  <View style={styles.cardTopRow}>
                    <Text style={styles.cardRegion}>{mod.region.toUpperCase()}</Text>
                    {done && (
                      <View style={styles.doneBadge}>
                        <Ionicons name="checkmark" size={12} color={Colors.success} />
                        <Text style={styles.doneText}>Completed</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.cardTitle}>{mod.title}</Text>
                  <Text style={styles.cardSubtitle} numberOfLines={2}>
                    {mod.subtitle}
                  </Text>
                  <View style={styles.cardMetaRow}>
                    <Text style={styles.cardMeta}>
                      {mod.readTimeMinutes} min read · {mod.difficulty}
                    </Text>
                    <Text style={styles.cardXp}>+{mod.xpReward} XP</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  searchBox: {
    marginHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    padding: 0,
  },
  chipScroll: {
    maxHeight: 52,
    marginTop: 12,
  },
  chipRow: {
    paddingHorizontal: 20,
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.white,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardEmojiBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardEmoji: {
    fontSize: 28,
  },
  cardBody: {
    flex: 1,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardRegion: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    color: Colors.coral,
  },
  doneBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.successSoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  doneText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.success,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
    lineHeight: 18,
  },
  cardMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  cardMeta: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  cardXp: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.primary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 12,
  },
  emptySub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
});
