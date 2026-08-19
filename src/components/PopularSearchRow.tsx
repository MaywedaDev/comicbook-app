import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface PopularSearchRowProps {
  rank: number;
  query: string;
  trending: 'up' | 'new';
  onPress?: () => void;
}

export function PopularSearchRow({ rank, query, trending, onPress }: PopularSearchRowProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={[styles.container, { borderColor: colors.borderDefault }]}>
      <Text style={[styles.rank, { color: colors.textSecondary }]}>{rank}</Text>
      <Text style={[styles.query, { color: colors.textPrimary }]} numberOfLines={1}>{query}</Text>
      {trending === 'up' ? (
        <Ionicons name="trending-up" size={20} color={colors.accentPrimary} />
      ) : (
        <Text style={[styles.newBadge, { color: colors.accentPrimary }]}>[ ]</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  rank: {
    fontSize: 15,
    fontWeight: '700',
    width: 24,
  },
  query: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 8,
  },
  newBadge: {
    fontSize: 16,
    fontWeight: '700',
  },
});
