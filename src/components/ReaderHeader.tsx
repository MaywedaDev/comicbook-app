import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface ReaderHeaderProps {
  title: string;
  chapter: number;
  author: string;
  zoomLevel: number;
  onBack: () => void;
  onChapterList?: () => void;
  onSettings?: () => void;
}

export function ReaderHeader({
  title,
  chapter,
  author,
  zoomLevel,
  onBack,
  onChapterList,
  onSettings,
}: ReaderHeaderProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        {/* Left: Back + Title */}
        <View style={styles.leftSection}>
          <TouchableOpacity onPress={onBack} style={styles.backButton} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.titleBlock}>
            <Text style={styles.title} numberOfLines={1}>
              {title.toUpperCase()}
            </Text>
            <Text style={styles.subtitle} numberOfLines={1}>
              Chapter {chapter} · {author}
            </Text>
          </View>
        </View>

        {/* Right: Chapter list + Settings */}
        <View style={styles.rightSection}>
          <TouchableOpacity onPress={onChapterList} style={styles.iconBtn} activeOpacity={0.7}>
            <Ionicons name="list-outline" size={22} color="#FFFFFF" />
            <Text style={styles.zoomLabel}>{zoomLevel}%</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onSettings} style={styles.iconBtn} activeOpacity={0.7}>
            <Ionicons name="settings-outline" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1e1e1e',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
  },
  titleBlock: {
    marginLeft: 8,
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    fontWeight: '400',
    marginTop: 1,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1e1e1e',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomLabel: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '600',
    marginTop: -2,
  },
});
