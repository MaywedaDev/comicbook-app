import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onFilterPress?: () => void;
}

export function SearchBar({ placeholder = 'Search manga, creators, publishers...', value, onChangeText, onFilterPress }: SearchBarProps) {
  const { colors } = useTheme();

  return (
    <View className="flex-row items-center border-[1.5px] rounded-[14px] px-[14px] py-[12px] mx-lg gap-[10px] bg-bgSurface border-borderDefault">
      <Ionicons name="search-outline" size={20} color={colors.textSecondary} />
      <TextInput
        className="flex-1 text-[15px] p-0 text-textPrimary"
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        value={value}
        onChangeText={onChangeText}
      />
      {onFilterPress && (
        <TouchableOpacity onPress={onFilterPress} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="options-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );
}
