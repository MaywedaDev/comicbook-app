import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/theme/ThemeContext';
import { FormInput } from '../src/components/FormInput';
import { useUserStore } from '../src/store/userStore';

const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
];

export default function EditProfileScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const profile = useUserStore((state) => state.profile);
  const updateProfile = useUserStore((state) => state.updateProfile);

  const [displayName, setDisplayName] = useState(profile?.username || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatarUrl || AVATAR_OPTIONS[0]);
  const [isSaving, setIsSaving] = useState(false);

  React.useEffect(() => {
    if (!profile) {
      router.replace('/login');
    }
  }, [profile, router]);

  if (!profile) {
    return null;
  }

  const handleSave = () => {
    if (!displayName.trim()) {
      Alert.alert('Required Field', 'Display name cannot be empty.');
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      updateProfile({
        username: displayName.trim(),
        bio: bio.trim(),
        avatarUrl,
      });
      setIsSaving(false);
      Alert.alert('Success', 'Profile updated successfully!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    }, 300);
  };

  const handleChangePhoto = () => {
    // Cycle to next avatar preset or prompt user
    const currentIndex = AVATAR_OPTIONS.indexOf(avatarUrl);
    const nextIndex = (currentIndex + 1) % AVATAR_OPTIONS.length;
    setAvatarUrl(AVATAR_OPTIONS[nextIndex]);
  };

  return (
    <SafeAreaView className="flex-1 bg-bgPrimary" edges={['top', 'bottom']}>
      {/* Page Header */}
      <View
        className="h-[64px] px-[20px] flex-row items-center border-b-[2px]"
        style={{ borderColor: isDark ? '#2A2A30' : '#E5DDD0' }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          className="w-[40px] h-[40px] items-center justify-center mr-[12px] -ml-[8px]"
        >
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text className="text-[18px] font-extrabold tracking-[0.5px] text-textPrimary">
          EDIT PROFILE
        </Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Profile Photo Editor */}
          <View className="items-center py-[16px] mb-[20px]">
            <View className="relative">
              <View className="w-[100px] h-[100px] rounded-full border-[2.5px] border-accentPrimary overflow-hidden">
                <Image
                  source={{ uri: avatarUrl }}
                  className="w-full h-full bg-[#2A2A2A]"
                />
              </View>
              <TouchableOpacity
                onPress={handleChangePhoto}
                activeOpacity={0.8}
                className="absolute bottom-0 right-0 w-[32px] h-[32px] rounded-full bg-accentPrimary items-center justify-center border-[2px] border-bgPrimary"
              >
                <Ionicons name="camera" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={handleChangePhoto} className="mt-[12px]">
              <Text className="text-[14px] font-bold text-accentPrimary">
                Change photo
              </Text>
            </TouchableOpacity>
          </View>

          {/* Section: Profile Information */}
          <View className="mb-[24px]">
            <Text className="text-[14px] font-extrabold tracking-[1px] uppercase mb-[16px] text-textPrimary">
              PROFILE INFORMATION
            </Text>

            <FormInput
              label="Display name"
              value={displayName}
              onChangeText={setDisplayName}
              helperText="This is how you appear on KOMIK."
              autoCapitalize="words"
            />

            <FormInput
              label="Bio"
              optional
              multiline
              maxLength={160}
              showCharCount
              value={bio}
              onChangeText={setBio}
              placeholder="Tell readers a little about yourself"
            />
          </View>

          {/* Section: Membership */}
          <View className="mb-[24px]">
            <Text className="text-[14px] font-extrabold tracking-[1px] uppercase mb-[12px] text-textPrimary">
              MEMBERSHIP
            </Text>

            <View
              className="w-full rounded-[12px] p-[16px] flex-row items-center justify-between"
              style={{
                backgroundColor: isDark ? '#18181C' : '#FFFFFF',
                borderWidth: 1,
                borderColor: isDark ? '#2A2A30' : '#E5DDD0',
              }}
            >
              <View>
                <Text className="text-[14px] font-bold text-textPrimary">
                  {profile.isPremium ? 'Premium Member' : 'Free Member'}
                </Text>
                <Text className="text-[12px] text-textSecondary mt-[2px]">
                  Since {profile.memberSince}
                </Text>
              </View>

              <View
                className="px-[10px] py-[4px] rounded-[6px] border"
                style={{
                  backgroundColor: 'rgba(255, 84, 0, 0.1)',
                  borderColor: colors.accentPrimary,
                }}
              >
                <Text className="text-[10px] font-extrabold text-accentPrimary">
                  {profile.tier}
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Save & Cancel Fixed Footer */}
        <View
          className="px-[20px] pt-[16px] pb-[16px] border-t"
          style={{
            borderColor: isDark ? '#2A2A30' : '#E5DDD0',
            backgroundColor: isDark ? colors.bgPrimary : colors.bgPrimary,
          }}
        >
          <TouchableOpacity
            onPress={handleSave}
            disabled={isSaving}
            activeOpacity={0.85}
            className="w-full h-[52px] rounded-[12px] bg-accentPrimary flex-row items-center justify-center mb-[12px]"
          >
            <Ionicons name="checkmark-sharp" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text className="text-white text-[15px] font-extrabold tracking-[0.5px]">
              {isSaving ? 'SAVING...' : 'SAVE CHANGES'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.back()}
            disabled={isSaving}
            className="items-center py-[4px]"
          >
            <Text className="text-[13px] font-semibold text-textSecondary">
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
