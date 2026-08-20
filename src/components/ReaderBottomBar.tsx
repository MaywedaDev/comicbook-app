import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ReaderBottomBarProps {
  currentPage: number;
  totalPages: number;
  onPrevChapter: () => void;
  onNextChapter: () => void;
}

export function ReaderBottomBar({
  currentPage,
  totalPages,
  onPrevChapter,
  onNextChapter,
}: ReaderBottomBarProps) {
  return (
    <View>
      <View className="flex-row items-center justify-between px-lg py-[10px]">
        {/* Prev Chapter */}
        <TouchableOpacity onPress={onPrevChapter} className="flex-row items-center gap-[4px] py-[10px] px-md" activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={16} color="#FF6A1A" />
          <Text className="text-accentPrimary text-[13px] font-bold tracking-[0.5px]">PREV CH</Text>
        </TouchableOpacity>

        {/* Page indicator */}
        <Text className="text-white/70 text-[13px] font-semibold tracking-[0.3px]">
          PAGE {currentPage}/{totalPages}
        </Text>

        {/* Next Chapter */}
        <TouchableOpacity onPress={onNextChapter} className="flex-row items-center gap-[4px] bg-accentPrimary py-[10px] px-xl rounded-[8px]" activeOpacity={0.8}>
          <Text className="text-white text-[13px] font-bold tracking-[0.5px]">NEXT CH</Text>
          <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
