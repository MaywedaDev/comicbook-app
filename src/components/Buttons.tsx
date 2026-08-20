import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PrimaryButtonProps {
  title: string;
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  onPress?: () => void;
  style?: object;
}

export function PrimaryButton({ title, icon, onPress, style }: PrimaryButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={style} className="bg-accentPrimary rounded-md py-[14px] px-xxl flex-row items-center justify-center">
      {icon && <Ionicons name={icon} size={18} color="#FFFFFF" className="mr-sm" />}
      <Text className="text-white text-[14px] font-bold tracking-[0.5px] uppercase">{title}</Text>
    </TouchableOpacity>
  );
}

interface OutlineButtonProps {
  title: string;
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  onPress?: () => void;
  style?: object;
}

export function OutlineButton({ title, icon, onPress, style }: OutlineButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={style} className="border-2 border-accentPrimary rounded-md py-[14px] px-xxl flex-row items-center justify-center bg-transparent">
      {icon && <Ionicons name={icon} size={18} color="#FF6A1A" className="mr-sm" />}
      <Text className="text-accentPrimary text-[14px] font-bold tracking-[0.5px] uppercase">{title}</Text>
    </TouchableOpacity>
  );
}
