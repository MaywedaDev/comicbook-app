import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

interface HashtagChipProps {
  tag: string;
  onPress?: () => void;
}

export function HashtagChip({ tag, onPress }: HashtagChipProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} className="border-[1.5px] border-accentPrimary rounded-full px-[14px] py-[7px] mr-sm mb-sm">
      <Text className="text-accentPrimary text-[12px] font-bold tracking-[0.5px] uppercase">{tag}</Text>
    </TouchableOpacity>
  );
}

interface TierBadgeProps {
  tier: string;
}

export function TierBadge({ tier }: TierBadgeProps) {
  return (
    <TouchableOpacity activeOpacity={1} className="border-[1.5px] border-accentPrimary rounded-[6px] px-[10px] py-[4px] self-start mt-xs">
      <Text className="text-accentPrimary text-[11px] font-bold tracking-[0.5px]">{tier}</Text>
    </TouchableOpacity>
  );
}
