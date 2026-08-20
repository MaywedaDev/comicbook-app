import React from 'react';
import { View, Text } from 'react-native';

interface KomikLogoProps {
  title?: string;
}

export function KomikLogo({ title }: KomikLogoProps) {
  return (
    <View className="flex-row items-center gap-[8px]">
      <View className="w-[32px] h-[32px] rounded-[8px] bg-accentPrimary items-center justify-center">
        <Text className="text-white text-[18px] font-extrabold">K</Text>
      </View>
      <Text className="text-[20px] font-extrabold tracking-[1px] text-textPrimary">
        {title || 'KOMIK'}
      </Text>
    </View>
  );
}
