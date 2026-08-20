import React from 'react';
import { View, Text } from 'react-native';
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
    <View className="flex-row items-center px-lg gap-[12px]">
      <Text className="text-white/80 text-[13px] font-semibold min-w-[28px] text-center">{currentPage}</Text>
      <View style={{ width: sliderWidth, height: THUMB_SIZE + 16 }} className="justify-center relative">
        {/* Background track */}
        <View style={{ width: sliderWidth, height: TRACK_HEIGHT, borderRadius: TRACK_HEIGHT / 2 }} className="bg-white/20 absolute" />
        {/* Filled track */}
        <Animated.View style={[{ height: TRACK_HEIGHT, borderRadius: TRACK_HEIGHT / 2 }, filledStyle]} className="bg-accentPrimary absolute" />
        {/* Thumb */}
        <GestureDetector gesture={panGesture}>
          <Animated.View
            style={[
              { width: THUMB_SIZE, height: THUMB_SIZE, borderRadius: THUMB_SIZE / 2, top: (THUMB_SIZE + 16 - THUMB_SIZE) / 2 },
              thumbStyle
            ]}
            className="bg-white absolute shadow-md shadow-black/30"
          />
        </GestureDetector>
      </View>
      <Text className="text-white/80 text-[13px] font-semibold min-w-[28px] text-center">{totalPages}</Text>
    </View>
  );
}
