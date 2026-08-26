import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../src/theme/ThemeContext';
import { GenreChip } from '../../src/components/GenreChip';
import { ChapterListRow } from '../../src/components/ChapterListRow';
import { PrimaryButton, OutlineButton } from '../../src/components/Buttons';
import { allComics } from '../../src/data/mockData';

const SCREEN_WIDTH = Dimensions.get('window').width;
const HEADER_HEIGHT = 300;

export default function ComicDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showFullSynopsis, setShowFullSynopsis] = useState(false);

  const comic = allComics.find((c) => c.id === id);
  if (!comic) {
    return (
      <SafeAreaView className="flex-1 bg-bgPrimary">
        <Text style={{ color: colors.textPrimary, padding: 20 }}>Comic not found</Text>
      </SafeAreaView>
    );
  }

  // Generate chapter data for this comic
  const comicChapters = Array.from({ length: Math.min(comic.chapterCount, 20) }, (_, i) => ({
    id: `${comic.id}-ch-${comic.chapterCount - i}`,
    seriesId: comic.id,
    number: comic.chapterCount - i,
    title: i === 0 ? `Chapter ${comic.chapterCount}: The Final Stand` : `Chapter ${comic.chapterCount - i}: ${['Prelude to Chaos', 'The Shadow Army', 'Rising Dawn', 'Dark Convergence', 'Echoes of War', 'The Awakening', 'Path Forward', 'Reckoning', 'Shattered Bonds', 'New Horizons', 'The Trial', 'Fallen Kingdom', 'Crimson Night', 'Steel Resolve', 'The Hunt', 'Rebirth', 'Last Stand', 'Genesis', 'Fragments'][i] || `Episode ${comic.chapterCount - i}`}`,
    publishedAt: i === 0 ? 'Today' : i === 1 ? '2 days ago' : i === 2 ? '5 days ago' : `${i * 3} days ago`,
    pageCount: 20 + Math.floor(Math.random() * 15),
    isDownloaded: i < 3,
  }));

  return (
    <View className="flex-1 bg-bgPrimary">
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Header Image */}
        <View style={{ width: SCREEN_WIDTH, height: HEADER_HEIGHT }} className="relative">
          <Image source={typeof comic.bannerUrl === 'number' ? comic.bannerUrl : { uri: comic.bannerUrl }} className="w-full h-full bg-[#2A2A2A]" />
          <LinearGradient
            colors={['rgba(0,0,0,0.4)', 'transparent', isDark ? '#0D0D0D' : '#FAF6F0']}
            locations={[0, 0.3, 1]}
            className="absolute inset-0"
          />
          {/* Back Button */}
          <SafeAreaView className="absolute top-0 left-0 right-0 flex-row justify-between px-lg pt-sm" edges={['top']}>
            <TouchableOpacity onPress={() => router.back()} className="w-[40px] h-[40px] rounded-[20px] bg-black/30 items-center justify-center">
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsBookmarked(!isBookmarked)} className="w-[40px] h-[40px] rounded-[20px] bg-black/30 items-center justify-center">
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={24}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        {/* Content */}
        <View className="px-lg -mt-[20px]">
          {/* Title */}
          <Text className="text-[24px] font-extrabold tracking-[0.3px] leading-[30px] text-textPrimary">{comic.title.toUpperCase()}</Text>

          {/* Author */}
          <Text className="text-[14px] font-semibold mt-[6px] text-accentPrimary">
            By {comic.author} · {comic.studio}
          </Text>

          {/* Rating + Views */}
          <View className="flex-row items-center mt-md gap-[20px]">
            <View className="flex-row items-center">
              <Ionicons name="star" size={16} color={colors.ratingStar} />
              <Text className="text-[15px] font-bold text-textPrimary"> {comic.ratingAvg}</Text>
              <Text className="text-[13px] text-textSecondary"> ({comic.ratingCount.toLocaleString()} votes)</Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="eye-outline" size={16} color={colors.textSecondary} />
              <Text className="text-[14px] font-medium text-textSecondary"> {comic.viewCount}</Text>
            </View>
          </View>

          {/* Genre Chips */}
          <View className="flex-row flex-wrap mt-[14px]">
            {[...comic.genres, ...(comic.tags ? comic.tags.slice(0, 1) : [])].map((genre) => (
              <GenreChip key={genre} label={genre} />
            ))}
          </View>

          {/* Synopsis */}
          <Text
            className="text-[14px] leading-[21px] mt-[14px] text-textPrimary"
            numberOfLines={showFullSynopsis ? undefined : 3}
          >
            {comic.synopsis}
          </Text>
          {comic.synopsis.length > 120 && (
            <TouchableOpacity onPress={() => setShowFullSynopsis(!showFullSynopsis)}>
              <Text className="text-[14px] font-semibold mt-[4px] text-accentPrimary">
                {showFullSynopsis ? 'less' : 'more'}
              </Text>
            </TouchableOpacity>
          )}

          {/* CTAs */}
          <View className="flex-row mt-[20px] gap-[12px]">
            <PrimaryButton
              title="Read Now"
              icon="book-outline"
              style={{ flex: 1.2 }}
              onPress={() =>
                router.push({
                  pathname: '/comic/reader',
                  params: { seriesId: comic.id, chapter: '1' },
                })
              }
            />
            <OutlineButton title="All Chs" icon="download-outline" style={{ flex: 1 }} />
          </View>

          {/* Chapters Header */}
          <View className="flex-row justify-between items-center mt-[28px] mb-sm">
            <Text className="text-[14px] font-extrabold tracking-[1px] text-textPrimary">
              CHAPTERS ({comic.chapterCount})
            </Text>
            <Text className="text-[12px] font-semibold tracking-[0.5px] text-textSecondary">RECENT FIRST</Text>
          </View>

          {/* Chapter List */}
          {comicChapters.map((chapter) => (
            <ChapterListRow
              key={chapter.id}
              number={chapter.number}
              title={chapter.title}
              publishedAt={chapter.publishedAt}
              isDownloaded={chapter.isDownloaded}
            />
          ))}

          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </View>
  );
}
