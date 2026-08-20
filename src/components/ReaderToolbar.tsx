import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

interface ToolbarAction {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  isActive?: boolean;
  onPress?: () => void;
}

interface ReaderToolbarProps {
  nightMode: boolean;
  isBookmarked: boolean;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onToggleNight?: () => void;
  onBookmark?: () => void;
  onColorDrop?: () => void;
  onBrightness?: () => void;
  onFullscreen?: () => void;
  onRotate?: () => void;
  onShare?: () => void;
  onDownload?: () => void;
  onPageNav?: () => void;
}

export function ReaderToolbar({
  nightMode,
  isBookmarked,
  onZoomIn,
  onZoomOut,
  onToggleNight,
  onBookmark,
  onColorDrop,
  onBrightness,
  onFullscreen,
  onRotate,
  onShare,
  onDownload,
  onPageNav,
}: ReaderToolbarProps) {
  const actions: ToolbarAction[] = [
    { icon: 'add', onPress: onZoomIn },
    { icon: 'remove', onPress: onZoomOut },
    { icon: 'moon', isActive: nightMode, onPress: onToggleNight },
    { icon: isBookmarked ? 'bookmark' : 'bookmark-outline', onPress: onBookmark },
    { icon: 'water-outline', onPress: onColorDrop },
    { icon: 'sunny-outline', onPress: onBrightness },
    { icon: 'expand-outline', onPress: onFullscreen },
    { icon: 'refresh-outline', onPress: onRotate },
    { icon: 'share-social-outline', onPress: onShare },
    { icon: 'download-outline', isActive: true, onPress: onDownload },
    { icon: 'swap-vertical-outline', onPress: onPageNav },
  ];

  return (
    <BlurView intensity={60} tint="dark" style={styles.container}>
      {actions.map((action, index) => (
        <TouchableOpacity
          key={`${action.icon}-${index}`}
          style={[
            styles.button,
            action.isActive && styles.activeButton,
          ]}
          onPress={action.onPress}
          activeOpacity={0.7}
        >
          <Ionicons
            name={action.icon}
            size={20}
            color={action.isActive ? '#FFFFFF' : 'rgba(255,255,255,0.85)'}
          />
        </TouchableOpacity>
      ))}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 12,
    top: '18%',
    gap: 6,
    zIndex: 10,
    backgroundColor: 'rgba(15, 15, 15, 0.45)',
    padding: 6,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderRadius: 20,
    overflow: 'hidden',
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#1e1e1e',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeButton: {
    backgroundColor: '#FF6A1A',
  },
});
