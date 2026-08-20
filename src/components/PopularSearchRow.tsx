import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface PopularSearchRowProps {
  rank: number;
  query: string;
  trending: 'up' | 'new';
  onPress?: () => void;
}

export function PopularSearchRow({ rank, query, trending, onPress }: PopularSearchRowProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} className="flex-row items-center px-lg py-[14px] border border-borderDefault rounded-md mx-lg mb-sm">
      <Text className="text-[15px] font-bold w-[24px] text-textSecondary">{rank}</Text>
      <Text className="flex-1 text-[15px] font-medium ml-sm text-textPrimary" numberOfLines={1}>{query}</Text>
      {trending === 'up' ? (
        <Ionicons name="trending-up" size={20} color={colors.accentPrimary} />
      ) : (
        <Text className="text-[16px] font-bold text-accentPrimary">[ ]</Text>
      )}
    </TouchableOpacity>
  );
}
