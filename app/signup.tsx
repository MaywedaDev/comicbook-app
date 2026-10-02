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

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();
    const cleanEmail = email.trim();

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
    if (!cleanEmail || !cleanEmail.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Weak Password', 'Password must be at least 8 characters.');
      return;
    }

    setLoading(true);
    try {
      await signup({
        first_name: cleanFirstName,
        last_name: cleanLastName,
        email: cleanEmail,
        password,
      });
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Signup Failed', error.message || 'Unable to create account. Please try again.');
    } finally {
      setLoading(false);
    }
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

          {/* Name Fields (First & Last Name) */}
          <View className="flex-row gap-[12px]">
            <View className="flex-1">
              <FormInput
                label="First name"
                leadingIcon="person-outline"
                placeholder="First name"
                value={firstName}
                onChangeText={setFirstName}
                autoCapitalize="words"
              />
            </View>
            <View className="flex-1">
              <FormInput
                label="Last name"
                placeholder="Last name"
                value={lastName}
                onChangeText={setLastName}
                autoCapitalize="words"
              />
            </View>
          </View>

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
