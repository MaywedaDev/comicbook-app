import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Dimensions,
  TouchableWithoutFeedback,
  FlatList,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../src/theme/ThemeContext';
import { allComics, getReaderPages } from '../../src/data/mockData';
import { ReaderHeader } from '../../src/components/ReaderHeader';
import { ReaderToolbar } from '../../src/components/ReaderToolbar';
import { ReaderPageSlider } from '../../src/components/ReaderPageSlider';
import { ReaderBottomBar } from '../../src/components/ReaderBottomBar';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const PAGE_HEIGHT = SCREEN_HEIGHT;

export default function ReaderScreen() {
  const { seriesId, chapter } = useLocalSearchParams<{ seriesId: string; chapter: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const chapterNumber = parseInt(chapter || '1', 10);
  const comic = allComics.find((c) => c.id === seriesId);

  const { pages, totalPages } = useMemo(
    () => getReaderPages(seriesId || '', chapterNumber),
    [seriesId, chapterNumber]
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [overlayVisible, setOverlayVisible] = useState(true);
  const [nightMode, setNightMode] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);

  const flatListRef = React.useRef<FlatList>(null);

  const toggleOverlay = useCallback(() => {
    setOverlayVisible((prev) => !prev);
  }, []);

  const handlePageChange = useCallback(
    (page: number) => {
      setCurrentPage(page);
      flatListRef.current?.scrollToIndex({
        index: page - 1,
        animated: false,
      });
    },
    []
  );

  const handleViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: Array<{ index: number | null }> }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentPage(viewableItems[0].index + 1);
      }
    },
    []
  );

  const viewabilityConfig = useMemo(
    () => ({
      itemVisiblePercentThreshold: 50,
    }),
    []
  );

  const handleZoomIn = useCallback(() => {
    setZoomLevel((prev) => Math.min(prev + 25, 200));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomLevel((prev) => Math.max(prev - 25, 50));
  }, []);

  const handlePrevChapter = useCallback(() => {
    if (chapterNumber > 1) {
      router.replace({
        pathname: '/comic/reader',
        params: { seriesId, chapter: String(chapterNumber - 1) },
      });
    }
  }, [chapterNumber, seriesId, router]);

  const handleNextChapter = useCallback(() => {
    if (comic && chapterNumber < comic.chapterCount) {
      router.replace({
        pathname: '/comic/reader',
        params: { seriesId, chapter: String(chapterNumber + 1) },
      });
    }
  }, [chapterNumber, comic, seriesId, router]);

  const renderPage = useCallback(
    ({ item }: { item: (typeof pages)[0] }) => (
      <TouchableWithoutFeedback onPress={toggleOverlay}>
        <View style={styles.pageContainer}>
          <Image
            source={{ uri: item.imageUrl }}
            style={[
              styles.pageImage,
              {
                width: SCREEN_WIDTH * (zoomLevel / 100),
                height: PAGE_HEIGHT * (zoomLevel / 100),
              },
            ]}
            resizeMode="cover"
          />
        </View>
      </TouchableWithoutFeedback>
    ),
    [toggleOverlay, zoomLevel]
  );

  const keyExtractor = useCallback(
    (item: (typeof pages)[0]) => `page-${item.pageNumber}`,
    []
  );

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: PAGE_HEIGHT,
      offset: PAGE_HEIGHT * index,
      index,
    }),
    []
  );

  return (
    <GestureHandlerRootView style={styles.root}>
      <View style={[styles.container, { backgroundColor: '#000000' }]}>
        <StatusBar hidden />

        {/* Comic pages — vertical scrolling list */}
        <FlatList
          ref={flatListRef}
          data={pages}
          renderItem={renderPage}
          keyExtractor={keyExtractor}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          getItemLayout={getItemLayout}
          onViewableItemsChanged={handleViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          initialNumToRender={3}
          maxToRenderPerBatch={3}
          windowSize={5}
        />

        {/* Overlay controls — toggle on tap */}
        {overlayVisible && (
          <>
            {/* Header */}
            <Animated.View style={{position: 'absolute', top: insets.top, left: 0, right: 0, zIndex: 10}} entering={FadeIn.duration(200)} exiting={FadeOut.duration(200)}>
              <ReaderHeader
                title={comic?.title || 'Unknown'}
                chapter={chapterNumber}
                author={comic?.author || ''}
                zoomLevel={zoomLevel}
                onBack={() => router.back()}
              />
            </Animated.View>

            {/* Right toolbar */}
            <Animated.View
              entering={FadeIn.duration(200)}
              exiting={FadeOut.duration(200)}
              style={{ position: 'absolute', top: 0, right: 0, bottom: 90 }}
              pointerEvents="box-none"
            >
              <ReaderToolbar
                nightMode={nightMode}
                isBookmarked={isBookmarked}
                onZoomIn={handleZoomIn}
                onZoomOut={handleZoomOut}
                onToggleNight={() => setNightMode(!nightMode)}
                onBookmark={() => setIsBookmarked(!isBookmarked)}
              />
            </Animated.View>

            {/* Bottom slider + nav */}
            <Animated.View
              entering={FadeIn.duration(200)}
              exiting={FadeOut.duration(200)}
              style={[styles.bottomOverlay, { paddingBottom: insets.bottom, paddingTop: 20 }]}
            >
              <ReaderPageSlider
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
              <ReaderBottomBar
                currentPage={currentPage}
                totalPages={totalPages}
                onPrevChapter={handlePrevChapter}
                onNextChapter={handleNextChapter}
              />
            </Animated.View>
          </>
        )}
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  pageContainer: {
    width: SCREEN_WIDTH,
    height: PAGE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  pageImage: {
    backgroundColor: '#1A1A1A',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
});
