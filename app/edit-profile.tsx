import React, { useState, useEffect } from 'react';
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

export const DEFAULT_AVATAR =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80';

const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
];

export default function EditProfileScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const user = useUserStore((state) => state.user);
  const profile = useUserStore((state) => state.profile);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  const updateProfileBackend = useUserStore((state) => state.updateProfileBackend);

  const initialFirstName =
    user?.profile?.first_name ||
    (profile?.username ? profile.username.split(' ')[0] : '');
  const initialLastName =
    user?.profile?.last_name ||
    (profile?.username ? profile.username.split(' ').slice(1).join(' ') : '');
  const initialBio = user?.profile?.bio || profile?.bio || '';
  const rawAvatar = user?.profile?.avatar_url || profile?.avatarUrl;
  const initialAvatar = rawAvatar && rawAvatar.trim().length > 0 ? rawAvatar : DEFAULT_AVATAR;

  const [firstName, setFirstName] = useState(initialFirstName);
  const [lastName, setLastName] = useState(initialLastName);
  const [bio, setBio] = useState(initialBio);
  const [avatarUrl, setAvatarUrl] = useState(initialAvatar);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isAuthenticated && !profile && !user) {
      router.replace('/login');
    }
  }, [isAuthenticated, profile, user, router]);

  if (!isAuthenticated && !profile && !user) {
    return null;
  }

  const displayAvatar = avatarUrl && avatarUrl.trim().length > 0 ? avatarUrl : DEFAULT_AVATAR;

  const handleSave = async () => {
    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();

    if (!cleanFirstName) {
      Alert.alert('Required Field', 'Please enter your first name.');
      return;
    }
    if (cleanFirstName.length < 3) {
      Alert.alert('Invalid Name', 'First name must be at least 3 characters.');
      return;
    }
    if (!cleanLastName) {
      Alert.alert('Required Field', 'Please enter your last name.');
      return;
    }
    if (cleanLastName.length < 3) {
      Alert.alert('Invalid Name', 'Last name must be at least 3 characters.');
      return;
    }

    setIsSaving(true);
    try {
      await updateProfileBackend({
        first_name: cleanFirstName,
        last_name: cleanLastName,
        bio: bio.trim(),
        avatar_url: displayAvatar.trim(),
      });

      Alert.alert('Success', 'Profile updated successfully!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error: any) {
      Alert.alert(
        'Update Failed',
        error.message || 'Unable to update profile. Please try again.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePhoto = () => {
    const currentIndex = AVATAR_OPTIONS.indexOf(displayAvatar);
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
          {/* Profile Photo Editor with Fallback Dummy Avatar */}
          <View className="items-center py-[16px] mb-[20px]">
            <View className="relative">
              <View className="w-[100px] h-[100px] rounded-full border-[2.5px] border-accentPrimary overflow-hidden">
                <Image
                  source={{ uri: displayAvatar }}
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

            {/* First and Last Name */}
            <View className="flex-row gap-[12px]">
              <View className="flex-1">
                <FormInput
                  label="First name"
                  value={firstName}
                  onChangeText={setFirstName}
                  placeholder="First name"
                  autoCapitalize="words"
                />
              </View>
              <View className="flex-1">
                <FormInput
                  label="Last name"
                  value={lastName}
                  onChangeText={setLastName}
                  placeholder="Last name"
                  autoCapitalize="words"
                />
              </View>
            </View>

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
                  {profile?.isPremium ? 'Premium Member' : 'Free Member'}
                </Text>
                <Text className="text-[12px] text-textSecondary mt-[2px]">
                  Since {profile?.memberSince || new Date().getFullYear().toString()}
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
                  {profile?.tier || 'FREE TIER'}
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
            backgroundColor: colors.bgPrimary,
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
