import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/theme/ThemeContext';
import { KomikLogo } from '../../src/components/KomikLogo';
import { SectionHeader } from '../../src/components/SectionHeader';
import { FeaturedHeroCard } from '../../src/components/FeaturedHeroCard';
import { ComicCoverCard } from '../../src/components/ComicCoverCard';
import { ContinueReadingCard } from '../../src/components/ContinueReadingCard';
import { featuredComics, trendingComics, continueReadingItems, allComics } from '../../src/data/mockData';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function HomeScreen() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  // Auto-advance featured carousel
  const featuredItems = [...featuredComics, ...trendingComics.slice(0, 2)];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => {
        const next = (prev + 1) % featuredItems.length;
        scrollRef.current?.scrollTo({ x: next * (SCREEN_WIDTH - 32), animated: true });
        return next;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredItems.length]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const navigateToComic = (id: string) => {
    router.push(`/comic/${id}`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bgPrimary }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <KomikLogo />
        <TouchableOpacity onPress={() => router.push('/search')}>
          <Ionicons name="search-outline" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.accentPrimary} />
        }
      >
        {/* Featured Today */}
        <View style={styles.featuredSection}>
          <View style={styles.featuredHeader}>
            <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>FEATURED TODAY</Text>
            <View style={styles.dotsContainer}>
              {featuredItems.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.dot,
                    {
                      backgroundColor: i === activeSlide ? colors.accentPrimary : colors.textSecondary,
                      opacity: i === activeSlide ? 1 : 0.4,
                    },
                  ]}
                />
              ))}
            </View>
          </View>
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / (SCREEN_WIDTH - 32));
              setActiveSlide(index);
            }}
          >
            {featuredItems.map((comic) => (
              <FeaturedHeroCard
                key={comic.id}
                title={comic.title}
                imageUrl={comic.bannerUrl}
                badge="HOT RELEASE"
                chapterCount={comic.chapterCount}
                genre={comic.genres[0]}
                readerCount={comic.readerCount || comic.viewCount}
                onPress={() => navigateToComic(comic.id)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Trending Now */}
        <SectionHeader title="Trending Now" />
        <FlatList
          horizontal
          data={trendingComics}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.shelfContent}
          renderItem={({ item }) => (
            <ComicCoverCard
              title={item.title}
              coverUrl={item.coverUrl}
              rating={item.ratingAvg}
              onPress={() => navigateToComic(item.id)}
            />
          )}
        />

        {/* Continue Reading */}
        {continueReadingItems.length > 0 && (
          <>
            <SectionHeader title="Continue Reading" />
            <FlatList
              horizontal
              data={continueReadingItems}
              keyExtractor={(item) => item.seriesId}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.shelfContent}
              renderItem={({ item }) => (
                <ContinueReadingCard
                  title={item.title}
                  coverUrl={item.coverUrl}
                  currentChapter={item.currentChapter}
                  progress={item.progress}
                  onPress={() => navigateToComic(item.seriesId)}
                />
              )}
            />
          </>
        )}

        {/* Bottom spacing */}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  featuredSection: {
    marginTop: 4,
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  shelfContent: {
    paddingHorizontal: 16,
  },
});
