import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface ChapterListRowProps {
  number: number;
  title: string;
  publishedAt: string;
  isDownloaded: boolean;
  onPress?: () => void;
  onDownloadPress?: () => void;
}

export function ChapterListRow({ number, title, publishedAt, isDownloaded, onPress, onDownloadPress }: ChapterListRowProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} className="flex-row items-center py-[14px] px-lg border-b border-borderDefault">
      <View className="w-[40px] h-[40px] rounded-[10px] bg-accentPrimary items-center justify-center mr-md">
        <Text className="text-white text-[14px] font-bold">{number}</Text>
      </View>
      <View className="flex-1">
        <Text className="text-[14px] font-semibold text-textPrimary" numberOfLines={1}>{title}</Text>
        <Text className="text-[12px] mt-[2px] text-textSecondary">{publishedAt}</Text>
      </View>
      <TouchableOpacity onPress={onDownloadPress} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Ionicons
          name={isDownloaded ? 'checkmark-circle' : 'cloud-download-outline'}
          size={22}
          color={isDownloaded ? colors.statusSuccess : colors.accentPrimary}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}
