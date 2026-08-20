import React from 'react';
import { View, Text } from 'react-native';

interface StatBlockProps {
  value: string;
  label: string;
}

export function StatBlock({ value, label }: StatBlockProps) {
  return (
    <View className="flex-1 items-center justify-center py-lg border border-borderDefault rounded-[12px] mx-[4px]">
      <Text className="text-accentPrimary text-[28px] font-extrabold">{value}</Text>
      <Text className="text-textSecondary text-[10px] font-semibold uppercase tracking-[0.8px] mt-xs">{label}</Text>
    </View>
  );
}
