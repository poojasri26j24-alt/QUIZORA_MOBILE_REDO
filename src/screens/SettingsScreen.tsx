import React, { useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Constants from 'expo-constants';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { QuizoraLogo } from '../components';
import { APP_CONFIG, Radii, Spacing, Typography } from '../constants';
import { useProgressStore, useTheme } from '../stores';

export function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const {
    settings,
    bookmarkedTopicIds,
    updateSettings,
    clearBookmarks,
    resetProgress,
  } = useProgressStore();

  const [aboutVisible, setAboutVisible] = useState(false);

  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/profile');
    }
  };

  const handleClearBookmarks = () => {
    if (bookmarkedTopicIds.length === 0) {
      Alert.alert(
        'No Bookmarks',
        'You do not have any bookmarked topics right now.'
      );
      return;
    }

    Alert.alert(
      'Clear Bookmarks',
      `Remove all ${bookmarkedTopicIds.length} saved bookmark(s)? This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            clearBookmarks();
            Alert.alert('Bookmarks Cleared', 'Your saved bookmarks were removed.');
          },
        },
      ]
    );
  };

  const handleResetProgress = () => {
    Alert.alert(
      'Reset Learning Progress',
      'This will reset your points, streaks, completed topics, challenges, and quiz history to zero. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset Progress',
          style: 'destructive',
          onPress: () => {
            resetProgress();
            Alert.alert(
              'Progress Reset',
              'Your learning progress has been reset.'
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.backBtn,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Settings
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Personalize your QUIZORA experience
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Appearance */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Appearance
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.row}>
            <View
              style={[
                styles.iconBox,
                { backgroundColor: colors.primarySoft },
              ]}
            >
              <Ionicons
                name={isDark ? 'moon-outline' : 'sunny-outline'}
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                Dark Mode
              </Text>
              <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                {isDark ? 'Dark theme enabled' : 'Light theme enabled'}
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        {/* Preferences */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Preferences
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.row}>
            <View
              style={[styles.iconBox, { backgroundColor: colors.accentSoft }]}
            >
              <Ionicons
                name={
                  settings.soundEnabled
                    ? 'volume-high-outline'
                    : 'volume-mute-outline'
                }
                size={20}
                color={colors.accent}
              />
            </View>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                Sound & Feedback
              </Text>
              <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                Quiz answer cues & haptic feedback
              </Text>
            </View>
            <Switch
              value={settings.soundEnabled}
              onValueChange={(val) => updateSettings({ soundEnabled: val })}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>

          <View
            style={[styles.divider, { backgroundColor: colors.surfaceAlt }]}
          />

          <View style={styles.row}>
            <View
              style={[styles.iconBox, { backgroundColor: colors.primarySoft }]}
            >
              <Ionicons
                name={
                  settings.notificationsEnabled
                    ? 'notifications-outline'
                    : 'notifications-off-outline'
                }
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                Daily Notifications
              </Text>
              <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                Reminders for daily cultural challenges
              </Text>
            </View>
            <Switch
              value={settings.notificationsEnabled}
              onValueChange={(val) =>
                updateSettings({ notificationsEnabled: val })
              }
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        {/* Account & Data */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Account & Data
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <TouchableOpacity
            style={styles.row}
            onPress={() => router.replace('/(tabs)/profile')}
          >
            <View
              style={[styles.iconBox, { backgroundColor: colors.primarySoft }]}
            >
              <Ionicons
                name="person-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                Edit Profile
              </Text>
              <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                Update your name, avatar, and bio
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textMuted}
            />
          </TouchableOpacity>

          <View
            style={[styles.divider, { backgroundColor: colors.surfaceAlt }]}
          />

          <TouchableOpacity style={styles.row} onPress={handleClearBookmarks}>
            <View
              style={[styles.iconBox, { backgroundColor: colors.accentSoft }]}
            >
              <Ionicons
                name="bookmark-outline"
                size={20}
                color={colors.accent}
              />
            </View>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                Clear Bookmarks
              </Text>
              <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                {bookmarkedTopicIds.length} saved topic(s)
              </Text>
            </View>
            <Ionicons
              name="trash-outline"
              size={18}
              color={colors.textMuted}
            />
          </TouchableOpacity>

          <View
            style={[styles.divider, { backgroundColor: colors.surfaceAlt }]}
          />

          <TouchableOpacity style={styles.row} onPress={handleResetProgress}>
            <View
              style={[styles.iconBox, { backgroundColor: colors.errorSoft }]}
            >
              <Ionicons
                name="refresh-outline"
                size={20}
                color={colors.error}
              />
            </View>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowTitle, { color: colors.error }]}>
                Reset Progress
              </Text>
              <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                Clear all points, streaks & quiz history
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        </View>

        {/* About */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          About
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <TouchableOpacity
            style={styles.row}
            onPress={() => setAboutVisible(true)}
          >
            <View
              style={[styles.iconBox, { backgroundColor: colors.primarySoft }]}
            >
              <Ionicons
                name="information-circle-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                About {APP_CONFIG.appName}
              </Text>
              <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                {APP_CONFIG.heroTagline}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textMuted}
            />
          </TouchableOpacity>

          <View
            style={[styles.divider, { backgroundColor: colors.surfaceAlt }]}
          />

          <View style={styles.row}>
            <View
              style={[styles.iconBox, { backgroundColor: colors.surfaceAlt }]}
            >
              <Ionicons
                name="code-slash-outline"
                size={18}
                color={colors.textSecondary}
              />
            </View>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                Application Version
              </Text>
              <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                v{appVersion} (Expo Android)
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* About Modal */}
      <Modal
        visible={aboutVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setAboutVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.modalCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <QuizoraLogo size="md" showWordmark />
            <Text style={[styles.aboutTagline, { color: colors.accent }]}>
              {APP_CONFIG.heroTagline}
            </Text>
            <Text style={[styles.aboutBody, { color: colors.textSecondary }]}>
              QUIZORA is a cultural learning and interactive quiz mobile
              application built to help students and curious learners explore
              Indian, Tamil, and world heritage through stories, facts, and
              engaging quizzes.
            </Text>
            <Text style={[styles.aboutVersion, { color: colors.textMuted }]}>
              Version {appVersion}
            </Text>
            <TouchableOpacity
              style={[styles.closeModalBtn, { backgroundColor: colors.primary }]}
              onPress={() => setAboutVisible(false)}
            >
              <Text
                style={[styles.closeModalText, { color: colors.onPrimary }]}
              >
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    gap: Spacing.md,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  title: {
    ...Typography.h1,
    fontSize: 22,
  },
  subtitle: {
    ...Typography.caption,
    fontWeight: '400',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 32,
  },
  sectionTitle: {
    ...Typography.h2,
    fontSize: 16,
    marginTop: Spacing.xl,
    marginBottom: Spacing.sm,
  },
  card: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: Spacing.md,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowInfo: {
    flex: 1,
  },
  rowTitle: {
    ...Typography.h3,
    fontSize: 15,
  },
  rowSub: {
    ...Typography.caption,
    fontWeight: '400',
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginHorizontal: 14,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  modalCard: {
    borderRadius: Radii.xl,
    padding: Spacing.xxl,
    borderWidth: 1,
    alignItems: 'center',
  },
  aboutTagline: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: Spacing.xs,
    marginBottom: Spacing.md,
  },
  aboutBody: {
    ...Typography.bodySmall,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  aboutVersion: {
    ...Typography.caption,
    marginBottom: Spacing.lg,
  },
  closeModalBtn: {
    width: '100%',
    paddingVertical: 13,
    borderRadius: Radii.md,
    alignItems: 'center',
  },
  closeModalText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
