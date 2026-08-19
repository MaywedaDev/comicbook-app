import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface GenreChipProps {
  label: string;
  isSelected?: boolean;
  onPress?: () => void;
}

export function GenreChip({ label, isSelected = false, onPress }: GenreChipProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.chip,
        {
          backgroundColor: isSelected ? colors.accentPrimary : 'transparent',
          borderColor: isSelected ? colors.accentPrimary : colors.borderDefault,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: isSelected ? '#FFFFFF' : colors.textPrimary,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: 999,
    borderWidth: 1.5,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
});
