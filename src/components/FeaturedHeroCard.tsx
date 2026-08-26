import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

const SCREEN_WIDTH = Dimensions.get('window').width;
const HERO_WIDTH = SCREEN_WIDTH - 32;
const HERO_HEIGHT = HERO_WIDTH * 0.6;

interface FeaturedHeroCardProps {
  title: string;
  imageUrl: string | number;
  badge?: string;
  chapterCount: number;
  genre: string;
  readerCount: string;
  onPress?: () => void;
}

export function FeaturedHeroCard({ title, imageUrl, badge, chapterCount, genre, readerCount, onPress }: FeaturedHeroCardProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={{ width: HERO_WIDTH, height: HERO_HEIGHT }} className="rounded-[16px] overflow-hidden border-2 border-accentPrimary mx-lg">
      <View className="flex-1 relative">
        <Image source={typeof imageUrl === 'number' ? imageUrl : { uri: imageUrl }} className="w-full h-full bg-[#2A2A2A]" />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.85)']}
          className="absolute bottom-0 left-0 right-0 h-[70%]"
        />
        <View className="absolute bottom-lg left-lg right-lg">
          {badge && (
            <View className="bg-accentPrimary rounded-[6px] px-[10px] py-[4px] self-start mb-sm">
              <Text className="text-white text-[11px] font-bold tracking-[0.5px]">{badge}</Text>
            </View>
          )}
          <Text className="text-white text-[22px] font-extrabold tracking-[0.3px] uppercase" numberOfLines={2}>{title}</Text>
          <Text className="text-white/75 text-[12px] mt-xs">
            Ch. {chapterCount} · {genre} · {readerCount} readers
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
