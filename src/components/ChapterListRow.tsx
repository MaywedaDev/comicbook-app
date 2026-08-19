import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface ChapterListRowProps {
  number: number;
  title: string;
  publishedAt: string;
  isDownloaded: boolean;
  onPress?: () => void;
  onDownloadPress?: () => void;
}

export function ChapterListRow({ number, title, publishedAt, isDownloaded, onPress, onDownloadPress }: ChapterListRowProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={[styles.container, { borderColor: colors.borderDefault }]}>
      <View style={styles.numberBadge}>
        <Text style={styles.numberText}>{number}</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>{title}</Text>
        <Text style={[styles.date, { color: colors.textSecondary }]}>{publishedAt}</Text>
      </View>
      <TouchableOpacity onPress={onDownloadPress} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Ionicons
          name={isDownloaded ? 'checkmark-circle' : 'cloud-download-outline'}
          size={22}
          color={isDownloaded ? colors.statusSuccess : colors.accentPrimary}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  numberBadge: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FF6A1A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  numberText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    marginTop: 2,
  },
});
