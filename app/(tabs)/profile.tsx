import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme/ThemeContext';
import { StatBlock } from '../../src/components/StatBlock';
import { SettingsToggleRow } from '../../src/components/SettingsToggleRow';
import { TierBadge } from '../../src/components/Chips';
import { useUserStore } from '../../src/store/userStore';

export default function ProfileScreen() {
  const router = useRouter();
  const { colors, isDark, toggleTheme } = useTheme();
  const profile = useUserStore((state) => state.profile);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  const logout = useUserStore((state) => state.logout);

  const [wifiOnly, setWifiOnly] = useState(false);
  const [newChapterAlerts, setNewChapterAlerts] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-bgPrimary" edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 36 }}>
        {/* Avatar + Info */}
        <View className="flex-row items-center px-lg pt-lg pb-[16px]">
          <TouchableOpacity
            onPress={() => router.push('/edit-profile')}
            activeOpacity={0.8}
            className="relative"
          >
            <View className="w-[68px] h-[68px] rounded-[34px] border-[2.5px] border-accentPrimary overflow-hidden">
              <Image source={{ uri: profile.avatarUrl }} className="w-full h-full bg-[#2A2A2A]" />
            </View>
            <View className="absolute bottom-0 right-0 w-[22px] h-[22px] rounded-full bg-accentPrimary items-center justify-center border border-bgPrimary">
              <Ionicons name="pencil" size={11} color="#FFFFFF" />
            </View>
          </TouchableOpacity>

          <View className="ml-lg flex-1">
            <View className="flex-row items-center justify-between">
              <Text className="text-[20px] font-extrabold tracking-[0.5px] text-textPrimary flex-1 mr-[8px]">
                {profile.username}
              </Text>
              <TouchableOpacity
                onPress={() => router.push('/edit-profile')}
                className="px-[12px] py-[6px] rounded-[8px] border"
                style={{
                  borderColor: colors.accentPrimary,
                  backgroundColor: 'rgba(255, 84, 0, 0.08)',
                }}
              >
                <Text className="text-[12px] font-bold text-accentPrimary">
                  Edit
                </Text>
              </TouchableOpacity>
            </View>

            <Text className="text-[13px] mt-[2px] text-textSecondary">
              {profile.isPremium ? 'Premium Member' : 'Free Member'} · Since {profile.memberSince}
            </Text>
            <View className="mt-[4px]">
              <TierBadge tier={profile.tier} />
            </View>
          </View>
        </View>

        {/* Bio if available */}
        {profile.bio ? (
          <View className="px-lg pb-[20px]">
            <Text className="text-[13px] text-textSecondary italic leading-[18px]">
              "{profile.bio}"
            </Text>
          </View>
        ) : null}

        {/* Stats */}
        <View className="flex-row px-[12px] pb-[24px]">
          <StatBlock value={`${profile.stats.comicsRead}`} label="COMICS READ" />
          <StatBlock value={`${profile.stats.readingTimeHours}h`} label="READING TIME" />
          <StatBlock value={`${profile.stats.streakDays}d`} label="DAY STREAK" />
        </View>

        {/* Account Section */}
        <Text className="text-[14px] font-extrabold tracking-[1.2px] uppercase px-lg pt-sm pb-md text-textPrimary">
          ACCOUNT
        </Text>

        <TouchableOpacity
          onPress={() => router.push('/edit-profile')}
          className="flex-row items-center justify-between px-lg py-[14px] border-b"
          style={{ borderColor: isDark ? '#2A2A30' : '#E5DDD0' }}
        >
          <View className="flex-row items-center">
            <Ionicons name="person-outline" size={20} color={colors.textSecondary} style={{ marginRight: 12 }} />
            <Text className="text-[14px] font-semibold text-textPrimary">
              Edit Profile
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
        </TouchableOpacity>

        {!isAuthenticated ? (
          <>
            <TouchableOpacity
              onPress={() => router.push('/login')}
              className="flex-row items-center justify-between px-lg py-[14px] border-b"
              style={{ borderColor: isDark ? '#2A2A30' : '#E5DDD0' }}
            >
              <View className="flex-row items-center">
                <Ionicons name="log-in-outline" size={20} color={colors.textSecondary} style={{ marginRight: 12 }} />
                <Text className="text-[14px] font-semibold text-textPrimary">
                  Log in
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/signup')}
              className="flex-row items-center justify-between px-lg py-[14px] border-b"
              style={{ borderColor: isDark ? '#2A2A30' : '#E5DDD0' }}
            >
              <View className="flex-row items-center">
                <Ionicons name="person-add-outline" size={20} color={colors.textSecondary} style={{ marginRight: 12 }} />
                <Text className="text-[14px] font-semibold text-textPrimary">
                  Sign up
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            onPress={logout}
            className="flex-row items-center justify-between px-lg py-[14px] border-b"
            style={{ borderColor: isDark ? '#2A2A30' : '#E5DDD0' }}
          >
            <View className="flex-row items-center">
              <Ionicons name="log-out-outline" size={20} color={colors.statusDanger} style={{ marginRight: 12 }} />
              <Text className="text-[14px] font-semibold text-statusDanger">
                Log out
              </Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Reading Preferences */}
        <Text className="text-[14px] font-extrabold tracking-[1.2px] uppercase px-lg pt-lg pb-md text-textPrimary">
          READING PREFERENCES
        </Text>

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
