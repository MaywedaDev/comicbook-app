import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';

const TILE_WIDTH = (Dimensions.get('window').width - 48) / 2;
const TILE_HEIGHT = TILE_WIDTH * 0.65;

interface CategoryTileProps {
  name: string;
  titleCount: number;
  imageUrl: string;
  onPress?: () => void;
}

export function CategoryTile({ name, titleCount, imageUrl, onPress }: CategoryTileProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.container}>
      <View style={[styles.tile, { borderColor: colors.borderDefault }]}>
        <Image source={{ uri: imageUrl }} style={styles.image} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.75)']}
          style={styles.gradient}
        />
        <View style={styles.content}>
          <Text style={styles.name}>{name.toUpperCase()}</Text>
          <Text style={styles.count}>{titleCount.toLocaleString()} titles</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: TILE_WIDTH,
    marginBottom: 12,
  },
  tile: {
    width: '100%',
    height: TILE_HEIGHT,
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
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '70%',
  },
  content: {
    position: 'absolute',
    bottom: 12,
    left: 12,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  count: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    marginTop: 2,
  },
});
