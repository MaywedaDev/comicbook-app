import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

const CARD_WIDTH = (Dimensions.get('window').width - 48) / 3;

interface ComicCoverCardProps {
  title: string;
  coverUrl: string | number;
  rating: number;
  chapterBadge?: string;
  onPress?: () => void;
  width?: number;
}

export function ComicCoverCard({ title, coverUrl, rating, chapterBadge, onPress, width }: ComicCoverCardProps) {
  const { colors } = useTheme();
  const cardWidth = width || CARD_WIDTH;
  const cardHeight = cardWidth * 1.5;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={{ width: cardWidth }} className="mr-md">
      <View style={{ width: cardWidth, height: cardHeight }} className="rounded-[12px] overflow-hidden border border-transparent dark:border-borderDefault relative">
        <Image source={typeof coverUrl === 'number' ? coverUrl : { uri: coverUrl }} style={{ width: cardWidth, height: cardHeight }} className="rounded-[12px] bg-[#2A2A2A]" />
        {chapterBadge && (
          <View className="absolute top-sm left-sm bg-accentPrimary rounded-[6px] px-[8px] py-[3px]">
            <Text className="text-white text-[10px] font-bold tracking-[0.5px]">{chapterBadge}</Text>
          </View>
        )}
      </View>
      <Text className="text-[13px] font-semibold mt-sm text-textPrimary" numberOfLines={1}>
        {title}
      </Text>
      <View className="flex-row items-center mt-[3px]">
        <Ionicons name="star" size={12} color={colors.ratingStar} />
        <Text className="text-[12px] text-textSecondary ml-xs">{rating}</Text>
      </View>
    </TouchableOpacity>
  );
}
