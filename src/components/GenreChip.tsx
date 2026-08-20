import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

interface GenreChipProps {
  label: string;
  isSelected?: boolean;
  onPress?: () => void;
}

export function GenreChip({ label, isSelected = false, onPress }: GenreChipProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className={`rounded-full border-[1.5px] px-lg py-sm mr-sm mb-sm ${
        isSelected ? 'bg-accentPrimary border-accentPrimary' : 'bg-transparent border-borderDefault'
      }`}
    >
      <Text
        className={`text-[13px] font-semibold ${
          isSelected ? 'text-[#FFFFFF]' : 'text-textPrimary'
        }`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
