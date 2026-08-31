import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../src/theme/ThemeContext';
import { PrimaryButton, OutlineButton } from '../src/components/Buttons';
import { KomikLogo } from '../src/components/KomikLogo';

export default function NotFoundScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-bgPrimary" edges={['top', 'bottom']}>
      {/* Top Header */}
      <View className="px-lg pt-sm pb-md border-b border-borderDefault flex-row items-center justify-between">
        <KomikLogo />
        <TouchableOpacity
          onPress={() => router.replace('/')}
          activeOpacity={0.7}
          className="w-[36px] h-[36px] rounded-full bg-bgSurfaceRaised items-center justify-center border border-borderDefault"
        >
          <Ionicons name="close" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View className="flex-1 items-center justify-center px-xxxl -mt-lg">
        {/* Comic Illustration Badge */}
        <View className="relative items-center justify-center mb-xl">
          <View className="w-[124px] h-[124px] rounded-full bg-bgSurfaceRaised items-center justify-center border-2 border-borderDefault shadow-sm">
            <Ionicons name="book-outline" size={54} color={colors.accentPrimary} />
          </View>
          {/* Comic Alert Badge */}
          <View className="absolute -bottom-2 bg-accentPrimary px-md py-xxs rounded-full border-2 border-bgPrimary shadow-md">
            <Text className="text-white text-[11px] font-extrabold tracking-[1px] uppercase">
              CHAPTER MISSING
            </Text>
          </View>
        </View>

        {/* 404 Display */}
        <Text className="text-[64px] font-extrabold tracking-[6px] text-accentPrimary leading-[68px] mt-xs">
          404
        </Text>

        {/* Title */}
        <Text className="text-[20px] font-extrabold tracking-[0.5px] text-textPrimary mt-sm text-center uppercase">
          Lost in the Multiverse
        </Text>

        {/* Subtitle / Description */}
        <Text className="text-[14px] leading-[22px] text-textSecondary mt-sm text-center max-w-[280px]">
          The panel or issue you're looking for doesn't exist or has been removed from the archives.
        </Text>

        {/* Action Buttons */}
        <View className="mt-xxxl w-full gap-md">
          <PrimaryButton
            title="Explore Comics"
            icon="compass-outline"
            onPress={() => router.replace('/')}
          />
          <OutlineButton
            title="Go Back"
            icon="arrow-back-outline"
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace('/');
              }
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
