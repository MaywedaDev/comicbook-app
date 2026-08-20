import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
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
    <SafeAreaView className="flex-1 bg-bgPrimary" edges={['top']}>
      {/* Header */}
      <View className="flex-row justify-between items-center px-lg py-md">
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
        <View className="mt-[4px]">
          <View className="flex-row justify-between items-center px-lg pb-md">
            <Text className="text-[14px] font-extrabold tracking-[1.2px] uppercase text-textPrimary">FEATURED TODAY</Text>
            <View className="flex-row gap-[6px]">
              {featuredItems.map((_, i) => (
                <View
                  key={i}
                  className={`w-[7px] h-[7px] rounded-[3.5px] ${i === activeSlide ? 'bg-accentPrimary opacity-100' : 'bg-textSecondary opacity-40'}`}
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
          contentContainerStyle={{ paddingHorizontal: 16 }}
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
              contentContainerStyle={{ paddingHorizontal: 16 }}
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
