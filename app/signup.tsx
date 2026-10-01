import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/theme/ThemeContext';
import { KomikLogo } from '../src/components/KomikLogo';
import { AuthWelcomeCard } from '../src/components/AuthWelcomeCard';
import { FormInput } from '../src/components/FormInput';
import { useUserStore } from '../src/store/userStore';

export default function SignupScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const signup = useUserStore((state) => state.signup);

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = () => {
    if (!username.trim()) {
      Alert.alert('Required Field', 'Please choose a username.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Weak Password', 'Password must be at least 8 characters.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      signup(username.trim(), email.trim());
      setLoading(false);
      router.replace('/(tabs)');
    }, 400);
  };

  return (
    <SafeAreaView className="flex-1 bg-bgPrimary" edges={['top', 'bottom']}>
      {/* App Header */}
      <View
        className="h-[64px] px-[20px] flex-row items-center justify-between border-b-[2px]"
        style={{ borderColor: isDark ? '#2A2A30' : '#E5DDD0' }}
      >
        <KomikLogo />
        {router.canGoBack() && (
          <TouchableOpacity
            onPress={() => router.back()}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            className="w-[36px] h-[36px] rounded-full items-center justify-center bg-bgSurface"
          >
            <Ionicons name="close" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
        )}
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 32 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Comic Welcome Card */}
          <AuthWelcomeCard message="A WORLD OF STORIES AWAITS." />

          {/* Introduction */}
          <View className="mt-[20px] mb-[20px]">
            <Text className="text-[22px] font-extrabold tracking-[0.5px] text-textPrimary">
              JOIN THE STORY
            </Text>
            <Text className="text-[14px] text-textSecondary mt-[6px] leading-[20px]">
              Save your favorites. Never lose your place.
            </Text>
          </View>

          {/* Fields */}
          <FormInput
            label="Username"
            leadingIcon="person-outline"
            placeholder="Choose your reader name"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <FormInput
            label="Email address"
            leadingIcon="mail-outline"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <FormInput
            label="Password"
            leadingIcon="lock-closed-outline"
            placeholder="Create a password (8+ characters)"
            value={password}
            onChangeText={setPassword}
            isPassword
          />

          {/* Terms Agreement */}
          <Text className="text-[12px] text-textSecondary leading-[18px] mb-[20px]">
            By creating an account, you agree to our Terms of Service and Privacy Policy.
          </Text>

          {/* Primary Action Button */}
          <TouchableOpacity
            onPress={handleSignup}
            activeOpacity={0.85}
            disabled={loading}
            className="w-full h-[52px] rounded-[12px] bg-accentPrimary flex-row items-center justify-center"
          >
            <Text className="text-white text-[16px] font-extrabold tracking-[0.3px] mr-[8px]">
              {loading ? 'Creating account...' : 'Create account'}
            </Text>
            {!loading && <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />}
          </TouchableOpacity>

          {/* Switch Authentication Footer */}
          <View className="mt-[24px] items-center justify-center flex-row">
            <Text className="text-[14px] text-textSecondary">
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.replace('/login')}>
              <Text className="text-[14px] font-bold text-accentPrimary">
                Log in
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
