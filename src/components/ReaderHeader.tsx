import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface ReaderHeaderProps {
  title: string;
  chapter: number;
  author: string;
  zoomLevel: number;
  onBack: () => void;
  onChapterList?: () => void;
  onSettings?: () => void;
}

export function ReaderHeader({
  title,
  chapter,
  author,
  zoomLevel,
  onBack,
  onChapterList,
  onSettings,
}: ReaderHeaderProps) {
  const { colors } = useTheme();

  return (
    <View className="absolute top-0 left-0 right-0 z-10">
      <View className="flex-row items-center justify-between px-md py-sm">
        {/* Left: Back + Title */}
        <View className="flex-row items-center flex-1 mr-md">
          <TouchableOpacity onPress={onBack} className="w-[36px] h-[36px] rounded-[18px] items-center justify-center bg-[#1e1e1e] border border-white/10" activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <View className="ml-sm flex-1">
            <Text className="text-white text-[16px] font-extrabold tracking-[0.5px]" numberOfLines={1}>
              {title.toUpperCase()}
            </Text>
            <Text className="text-white/60 text-[12px] font-normal mt-[1px]" numberOfLines={1}>
              Chapter {chapter} · {author}
            </Text>
          </View>
        </View>

        {/* Right: Chapter list + Settings */}
        <View className="flex-row items-center gap-[4px]">
          <TouchableOpacity onPress={onChapterList} className="w-[40px] h-[40px] rounded-[20px] bg-[#1e1e1e] border border-white/10 items-center justify-center" activeOpacity={0.7}>
            <Ionicons name="list-outline" size={22} color="#FFFFFF" />
            <Text className="text-white text-[9px] font-semibold -mt-[2px]">{zoomLevel}%</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onSettings} className="w-[40px] h-[40px] rounded-[20px] bg-[#1e1e1e] border border-white/10 items-center justify-center" activeOpacity={0.7}>
            <Ionicons name="settings-outline" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
