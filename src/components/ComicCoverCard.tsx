import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

const CARD_WIDTH = (Dimensions.get('window').width - 48) / 3;
const CARD_HEIGHT = CARD_WIDTH * 1.5;

interface ComicCoverCardProps {
  title: string;
  coverUrl: string;
  rating: number;
  chapterBadge?: string;
  onPress?: () => void;
  width?: number;
}

export function ComicCoverCard({ title, coverUrl, rating, chapterBadge, onPress, width }: ComicCoverCardProps) {
  const { colors, isDark } = useTheme();
  const cardWidth = width || CARD_WIDTH;
  const cardHeight = cardWidth * 1.5;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.container, { width: cardWidth }]}>
      <View style={[styles.imageContainer, { width: cardWidth, height: cardHeight, borderColor: isDark ? colors.borderDefault : 'transparent' }]}>
        <Image source={{ uri: coverUrl }} style={[styles.image, { width: cardWidth, height: cardHeight }]} />
        {chapterBadge && (
          <View style={styles.chapterBadge}>
            <Text style={styles.chapterBadgeText}>{chapterBadge}</Text>
          </View>
        )}
      </View>
      <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.ratingRow}>
        <Ionicons name="star" size={12} color={colors.ratingStar} />
        <Text style={[styles.ratingText, { color: colors.textSecondary }]}> {rating}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 12,
  },
  imageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    position: 'relative',
  },
  image: {
    borderRadius: 12,
    backgroundColor: '#2A2A2A',
  },
  chapterBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF6A1A',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  chapterBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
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
