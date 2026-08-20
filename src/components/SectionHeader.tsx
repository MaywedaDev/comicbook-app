import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
  showSeeAll?: boolean;
}

export function SectionHeader({ title, onSeeAll, showSeeAll = false }: SectionHeaderProps) {
  return (
    <View className="flex-row justify-between items-center px-lg pt-xxl pb-md">
      <Text className="text-[14px] font-extrabold tracking-[1.2px] uppercase text-textPrimary">{title}</Text>
      {showSeeAll && (
        <TouchableOpacity onPress={onSeeAll}>
          <Text className="text-[13px] font-semibold text-accentPrimary">See All</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
