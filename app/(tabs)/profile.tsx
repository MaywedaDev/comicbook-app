import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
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
    <SafeAreaView className="flex-1 bg-bgPrimary" edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Avatar + Info */}
        <View className="flex-row items-center px-lg pt-lg pb-[24px]">
          <View className="w-[68px] h-[68px] rounded-[34px] border-[2.5px] border-accentPrimary overflow-hidden">
            <Image source={{ uri: userProfile.avatarUrl }} className="w-full h-full bg-[#2A2A2A]" />
          </View>
          <View className="ml-lg flex-1">
            <Text className="text-[20px] font-extrabold tracking-[0.5px] text-textPrimary">
              {userProfile.username}
            </Text>
            <Text className="text-[13px] mt-[2px] text-textSecondary">
              Premium Member · Since {userProfile.memberSince}
            </Text>
            <TierBadge tier={userProfile.tier} />
          </View>
        </View>

        {/* Stats */}
        <View className="flex-row px-[12px] pb-[24px]">
          <StatBlock value={`${userProfile.stats.comicsRead}`} label="COMICS READ" />
          <StatBlock value={`${userProfile.stats.readingTimeHours}h`} label="READING TIME" />
          <StatBlock value={`${userProfile.stats.streakDays}d`} label="DAY STREAK" />
        </View>

        {/* Reading Preferences */}
        <Text className="text-[14px] font-extrabold tracking-[1.2px] uppercase px-lg pt-sm pb-md text-textPrimary">READING PREFERENCES</Text>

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
