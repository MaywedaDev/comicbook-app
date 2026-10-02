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

export default function LoginScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const login = useUserStore((state) => state.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter your registered email address.');
      return;
    }
    if (!password) {
      Alert.alert('Required Field', 'Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      await login({
        email: cleanEmail,
        password,
      });
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Login Failed', error.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Reset Password',
      'If an account exists for this email, password reset instructions have been sent.',
      [{ text: 'OK' }]
    );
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
              WELCOME BACK
            </Text>
            <Text className="text-[14px] text-textSecondary mt-[6px] leading-[20px]">
              Your next chapter is waiting. Let’s get reading.
            </Text>
          </View>

          {/* Fields */}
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
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            isPassword
          />

          {/* Account Recovery */}
          <View className="items-end mb-[24px]">
            <TouchableOpacity onPress={handleForgotPassword}>
              <Text className="text-[13px] font-bold text-accentPrimary">
                Forgot password?
              </Text>
            </TouchableOpacity>
          </View>

          {/* Primary Action Button */}
          <TouchableOpacity
            onPress={handleLogin}
            activeOpacity={0.85}
            disabled={loading}
            className="w-full h-[52px] rounded-[12px] bg-accentPrimary flex-row items-center justify-center"
          >
            <Text className="text-white text-[16px] font-extrabold tracking-[0.3px] mr-[8px]">
              {loading ? 'Logging in...' : 'Log in'}
            </Text>
            {!loading && <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />}
          </TouchableOpacity>

          {/* Switch Authentication Footer */}
          <View className="mt-[24px] items-center justify-center flex-row">
            <Text className="text-[14px] text-textSecondary">
              New to KOMIK?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.replace('/signup')}>
              <Text className="text-[14px] font-bold text-accentPrimary">
                Sign up
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
