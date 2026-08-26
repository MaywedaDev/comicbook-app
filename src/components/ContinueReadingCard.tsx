import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

const CARD_WIDTH = Dimensions.get('window').width * 0.38;

interface ContinueReadingCardProps {
  title: string;
  coverUrl: string | number;
  currentChapter: number;
  progress: number;
  onPress?: () => void;
}

export function ContinueReadingCard({ title, coverUrl, currentChapter, progress, onPress }: ContinueReadingCardProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={{ width: CARD_WIDTH }} className="mr-md">
      <View className="w-full aspect-[2/3] rounded-[12px] overflow-hidden border border-transparent dark:border-borderDefault relative">
        <Image source={typeof coverUrl === 'number' ? coverUrl : { uri: coverUrl }} className="w-full h-full bg-[#2A2A2A]" />
        <View className="absolute bottom-0 left-0 right-0 h-[4px] bg-black/50">
          <View style={{ width: `${progress}%` }} className="h-full bg-accentPrimary" />
        </View>
      </View>
      <Text className="text-[13px] font-semibold mt-sm text-textPrimary" numberOfLines={1}>{title}</Text>
      <View className="flex-row items-center mt-[3px]">
        <Ionicons name="star" size={12} color={colors.ratingStar} />
        <Text className="text-[12px] text-textSecondary ml-xs"> 4.{Math.floor(Math.random() * 3 + 5)}</Text>
      </View>
    </TouchableOpacity>
  );
}
