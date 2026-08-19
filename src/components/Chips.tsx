import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface HashtagChipProps {
  tag: string;
  onPress?: () => void;
}

export function HashtagChip({ tag, onPress }: HashtagChipProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={[styles.chip, { borderColor: colors.accentPrimary }]}>
      <Text style={[styles.text, { color: colors.accentPrimary }]}>{tag}</Text>
    </TouchableOpacity>
  );
}

interface TierBadgeProps {
  tier: string;
}

export function TierBadge({ tier }: TierBadgeProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity activeOpacity={1} style={[styles.tierBadge, { borderColor: colors.accentPrimary }]}>
      <Text style={[styles.tierText, { color: colors.accentPrimary }]}>{tier}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1.5,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginRight: 8,
    marginBottom: 8,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  tierBadge: {
    borderWidth: 1.5,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  tierText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
