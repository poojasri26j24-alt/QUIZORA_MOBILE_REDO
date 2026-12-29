import React from 'react';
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
import { ThemeToggleButton, TopicListCard } from '../components';
import { REGIONS, Radii, Spacing, Typography } from '../constants';
import { useTopicSearch } from '../hooks';
import { useProgressStore, useTheme } from '../stores';
import type { RootStackParamList } from '../types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export function ExploreScreen() {
  const navigation = useNavigation<NavProp>();
  const { colors } = useTheme();
  const { completedTopicIds } = useProgressStore();
  const { selectedRegion, setSelectedRegion, query, setQuery, filteredTopics } =
    useTopicSearch('All');

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Explore Cultures
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Curated stories, traditions, and heritage lessons
          </Text>
        </View>
        <ThemeToggleButton />
      </View>

      {/* Search Bar */}
      <View
        style={[
          styles.searchBox,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Ionicons name="search-outline" size={18} color={colors.textMuted} />
        <TextInput
          style={[styles.searchInput, { color: colors.textPrimary }]}
          placeholder="Search regions, traditions, or topics..."
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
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
              style={[
                styles.chip,
                {
                  backgroundColor: active ? colors.primary : colors.surface,
                  borderColor: active ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelectedRegion(region)}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color: active ? colors.onPrimary : colors.textSecondary,
                  },
                ]}
              >
                {region}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Topic List */}
      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredTopics.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons
              name="compass-outline"
              size={42}
              color={colors.textMuted}
            />
            <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
              No cultural modules found
            </Text>
            <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
              Try clearing your search or choosing another region.
            </Text>
          </View>
        ) : (
          filteredTopics.map((topic) => (
            <TopicListCard
              key={topic.id}
              topic={topic}
              isCompleted={completedTopicIds.includes(topic.id)}
              onPress={() =>
                navigation.navigate('CultureDetail', { moduleId: topic.id })
              }
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  headerText: {
    flex: 1,
    paddingRight: Spacing.md,
  },
  title: {
    ...Typography.h1,
  },
  subtitle: {
    ...Typography.bodySmall,
    marginTop: 2,
  },
  searchBox: {
    marginHorizontal: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },
  chipScroll: {
    maxHeight: 52,
    marginTop: Spacing.md,
  },
  chipRow: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: 28,
    gap: Spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    ...Typography.h3,
    marginTop: Spacing.md,
  },
  emptySub: {
    ...Typography.bodySmall,
    marginTop: 4,
    textAlign: 'center',
  },
});
