import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

interface ReaderPageSliderProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  sliderWidth?: number;
}

const THUMB_SIZE = 18;
const TRACK_HEIGHT = 4;

export function ReaderPageSlider({
  currentPage,
  totalPages,
  onPageChange,
  sliderWidth = 280,
}: ReaderPageSliderProps) {
  const progress = totalPages > 1 ? (currentPage - 1) / (totalPages - 1) : 0;
  const trackWidth = sliderWidth - THUMB_SIZE;

  const translateX = useSharedValue(progress * trackWidth);
  const startX = useSharedValue(0);

  React.useEffect(() => {
    const newX = (totalPages > 1 ? (currentPage - 1) / (totalPages - 1) : 0) * trackWidth;
    translateX.value = newX;
  }, [currentPage, totalPages, trackWidth]);

  const updatePage = (x: number) => {
    const ratio = Math.max(0, Math.min(1, x / trackWidth));
    const page = Math.round(ratio * (totalPages - 1)) + 1;
    onPageChange(page);
  };

  const panGesture = Gesture.Pan()
    .onStart(() => {
      startX.value = translateX.value;
    })
    .onUpdate((evt) => {
      const newX = Math.max(0, Math.min(trackWidth, startX.value + evt.translationX));
      translateX.value = newX;
      runOnJS(updatePage)(newX);
    });

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const filledStyle = useAnimatedStyle(() => ({
    width: translateX.value + THUMB_SIZE / 2,
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.pageNumber}>{currentPage}</Text>
      <View style={[styles.trackContainer, { width: sliderWidth }]}>
        {/* Background track */}
        <View style={[styles.track, { width: sliderWidth }]} />
        {/* Filled track */}
        <Animated.View style={[styles.filledTrack, filledStyle]} />
        {/* Thumb */}
        <GestureDetector gesture={panGesture}>
          <Animated.View style={[styles.thumb, thumbStyle]} />
        </GestureDetector>
      </View>
      <Text style={styles.pageNumber}>{totalPages}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  pageNumber: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    fontWeight: '600',
    minWidth: 28,
    textAlign: 'center',
  },
  trackContainer: {
    height: THUMB_SIZE + 16,
    justifyContent: 'center',
    position: 'relative',
  },
  track: {
    height: TRACK_HEIGHT,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: TRACK_HEIGHT / 2,
    position: 'absolute',
  },
  filledTrack: {
    height: TRACK_HEIGHT,
    backgroundColor: '#FF6A1A',
    borderRadius: TRACK_HEIGHT / 2,
    position: 'absolute',
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#FFFFFF',
    position: 'absolute',
    top: (THUMB_SIZE + 16 - THUMB_SIZE) / 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
});
