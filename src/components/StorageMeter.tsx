import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface StorageMeterProps {
  usedGB: number;
  totalGB: number;
}

export function StorageMeter({ usedGB, totalGB }: StorageMeterProps) {
  const { colors } = useTheme();
  const freeGB = totalGB - usedGB;
  const percentage = (usedGB / totalGB) * 100;

  return (
    <View style={[styles.container, { borderColor: colors.borderDefault }]}>
      <View style={styles.header}>
        <View style={styles.labelRow}>
          <Ionicons name="folder-outline" size={16} color={colors.textSecondary} />
          <Text style={[styles.label, { color: colors.textPrimary }]}> OFFLINE STORAGE</Text>
        </View>
        <Text style={[styles.sizeText, { color: colors.textSecondary }]}>
          {usedGB} GB / {totalGB} GB Free
        </Text>
      </View>
      <View style={[styles.track, { backgroundColor: colors.bgSurfaceRaised }]}>
        <View style={[styles.fill, { width: `${percentage}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  sizeText: {
    fontSize: 12,
  },
  track: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#FF6A1A',
    borderRadius: 3,
  },
});
