import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface StorageMeterProps {
  usedGB: number;
  totalGB: number;
}

export function StorageMeter({ usedGB, totalGB }: StorageMeterProps) {
  const { colors } = useTheme();
  const freeGB = totalGB - usedGB;
  const percentage = (usedGB / totalGB) * 100;

  return (
    <View className="px-lg py-md border-b border-borderDefault">
      <View className="flex-row justify-between items-center mb-sm">
        <View className="flex-row items-center">
          <Ionicons name="folder-outline" size={16} color={colors.textSecondary} />
          <Text className="text-[12px] font-bold tracking-[0.8px] text-textPrimary"> OFFLINE STORAGE</Text>
        </View>
        <Text className="text-[12px] text-textSecondary">
          {usedGB} GB / {totalGB} GB Free
        </Text>
      </View>
      <View className="h-[6px] rounded-[3px] overflow-hidden bg-bgSurfaceRaised">
        <View style={{ width: `${percentage}%` }} className="h-full bg-accentPrimary rounded-[3px]" />
      </View>
    </View>
  );
}
