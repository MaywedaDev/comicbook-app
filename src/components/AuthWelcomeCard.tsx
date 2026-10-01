import React from 'react';
import { View, Text, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface AuthWelcomeCardProps {
  message?: string;
}

export function AuthWelcomeCard({ message = 'A WORLD OF STORIES AWAITS.' }: AuthWelcomeCardProps) {
  return (
    <View className="w-full h-[100px] rounded-[16px] border-[2px] border-accentPrimary overflow-hidden">
      <ImageBackground
        source={require('../../assets/images/banners/solo_leveling.jpg')}
        className="w-full h-full justify-end"
        resizeMode="cover"
      >
        <LinearGradient
          colors={['transparent', 'rgba(0, 0, 0, 0.85)']}
          style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
        />
        <View className="px-[14px] pb-[12px]">
          <Text className="text-white text-[12px] font-extrabold tracking-[0.5px]">
            {message}
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
}
