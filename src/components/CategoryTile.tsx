import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const TILE_WIDTH = (Dimensions.get('window').width - 48) / 2;
const TILE_HEIGHT = TILE_WIDTH * 0.65;

interface CategoryTileProps {
  name: string;
  titleCount: number;
  imageUrl: string;
  onPress?: () => void;
}

export function CategoryTile({ name, titleCount, imageUrl, onPress }: CategoryTileProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={{ width: TILE_WIDTH }} className="mb-md">
      <View style={{ height: TILE_HEIGHT }} className="w-full rounded-md overflow-hidden border border-borderDefault relative">
        <Image source={{ uri: imageUrl }} className="w-full h-full bg-[#2A2A2A]" />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.75)']}
          className="absolute bottom-0 left-0 right-0 h-[70%]"
        />
        <View className="absolute bottom-md left-md">
          <Text className="text-white text-[16px] font-extrabold tracking-[0.5px]">{name.toUpperCase()}</Text>
          <Text className="text-white/70 text-[11px] mt-[2px]">{titleCount.toLocaleString()} titles</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
