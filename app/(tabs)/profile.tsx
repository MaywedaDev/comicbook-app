import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../src/theme/ThemeContext';
import { StatBlock } from '../../src/components/StatBlock';
import { SettingsToggleRow } from '../../src/components/SettingsToggleRow';
import { TierBadge } from '../../src/components/Chips';
import { userProfile } from '../../src/data/mockData';

export default function ProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const [wifiOnly, setWifiOnly] = useState(false);
  const [newChapterAlerts, setNewChapterAlerts] = useState(true);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bgPrimary }]} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Avatar + Info */}
        <View style={styles.profileHeader}>
          <View style={[styles.avatarContainer, { borderColor: colors.accentPrimary }]}>
            <Image source={{ uri: userProfile.avatarUrl }} style={styles.avatar} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.username, { color: colors.textPrimary }]}>
              {userProfile.username}
            </Text>
            <Text style={[styles.membershipText, { color: colors.textSecondary }]}>
              Premium Member · Since {userProfile.memberSince}
            </Text>
            <TierBadge tier={userProfile.tier} />
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <StatBlock value={`${userProfile.stats.comicsRead}`} label="COMICS READ" />
          <StatBlock value={`${userProfile.stats.readingTimeHours}h`} label="READING TIME" />
          <StatBlock value={`${userProfile.stats.streakDays}d`} label="DAY STREAK" />
        </View>

        {/* Reading Preferences */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>READING PREFERENCES</Text>

        <SettingsToggleRow
          icon="moon-outline"
          label="Dark Theme"
          value={isDark}
          onToggle={toggleTheme}
        />
        <SettingsToggleRow
          icon="wifi-outline"
          label="Download on Wi-Fi only"
          value={wifiOnly}
          onToggle={setWifiOnly}
        />
        <SettingsToggleRow
          icon="trash-outline"
          label="Clear App Cache"
          value={false}
          onToggle={() => {}}
          trailingText="2.4 GB"
        />
        <SettingsToggleRow
          icon="notifications-off-outline"
          label="New Chapter Alerts"
          value={newChapterAlerts}
          onToggle={setNewChapterAlerts}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  avatarContainer: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2.5,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2A2A2A',
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  username: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  membershipText: {
    fontSize: 13,
    marginTop: 2,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
});
