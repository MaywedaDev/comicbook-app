import React from 'react';
import { View, Text, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface SettingsToggleRowProps {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  value: boolean;
  onToggle: (value: boolean) => void;
  trailingText?: string;
}

export function SettingsToggleRow({ icon, label, value, onToggle, trailingText }: SettingsToggleRowProps) {
  const { colors } = useTheme();

  return (
    <View className="flex-row items-center px-lg py-lg border-b border-borderDefault">
      <Ionicons name={icon} size={22} color={colors.textSecondary} className="mr-[14px]" />
      <Text className="flex-1 text-[15px] font-medium text-textPrimary">{label}</Text>
      {trailingText ? (
        <Text className="text-[14px] font-medium text-textSecondary">{trailingText}</Text>
      ) : (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: colors.borderDefault, true: colors.accentPrimary }}
          thumbColor={'#FFFFFF'}
          ios_backgroundColor={colors.borderDefault}
        />
      )}
    </View>
  );
}
