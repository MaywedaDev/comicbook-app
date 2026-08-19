import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

const CARD_WIDTH = Dimensions.get('window').width * 0.38;

interface ContinueReadingCardProps {
  title: string;
  coverUrl: string;
  currentChapter: number;
  progress: number;
  onPress?: () => void;
}

export function ContinueReadingCard({ title, coverUrl, currentChapter, progress, onPress }: ContinueReadingCardProps) {
  const { colors, isDark } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.container, { width: CARD_WIDTH }]}>
      <View style={[styles.imageContainer, { borderColor: isDark ? colors.borderDefault : 'transparent' }]}>
        <Image source={{ uri: coverUrl }} style={styles.image} />
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
      </View>
      <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>{title}</Text>
      <View style={styles.ratingRow}>
        <Ionicons name="star" size={12} color={colors.ratingStar} />
        <Text style={[styles.ratingText, { color: colors.textSecondary }]}> 4.{Math.floor(Math.random() * 3 + 5)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 12,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2A2A2A',
  },
  progressBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#FF6A1A',
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  ratingText: {
    fontSize: 12,
  },
});
