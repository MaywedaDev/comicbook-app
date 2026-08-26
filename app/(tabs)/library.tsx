import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/theme/ThemeContext';
import { KomikLogo } from '../../src/components/KomikLogo';
import { StorageMeter } from '../../src/components/StorageMeter';
import { ComicCoverCard } from '../../src/components/ComicCoverCard';
import { allComics, libraryItems, continueReadingItems } from '../../src/data/mockData';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - 48) / 3;

type FilterTab = 'all' | 'downloaded' | 'reading' | 'completed';

const filterTabs: { key: FilterTab; label: string }[] = [
  { key: 'all', label: 'ALL' },
  { key: 'downloaded', label: 'DOWNLOADED' },
  { key: 'reading', label: 'READING' },
  { key: 'completed', label: 'COMPLETED' },
];

export default function LibraryScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('downloaded');

  const navigateToComic = (id: string) => {
    router.push(`/comic/${id}`);
  };

  // Get library comics with their series data
  const libraryComics = libraryItems
    .map((item) => {
      const series = allComics.find((c) => c.id === item.seriesId);
      if (!series) return null;
      return { ...series, ...item };
    })
    .filter(Boolean) as (typeof allComics[0] & typeof libraryItems[0])[];

  const activeReading = continueReadingItems[2]; // Blue Lock at 65%

  return (
    <SafeAreaView className="flex-1 bg-bgPrimary" edges={['top']}>
      {/* Header */}
      <View className="flex-row justify-between items-center px-lg py-md">
        <KomikLogo title="MY LIBRARY" />
        <TouchableOpacity>
          <Ionicons name="search-outline" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Storage Meter */}
        <StorageMeter usedGB={24.5} totalGB={128} />

        {/* Filter Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12, gap: 8 }}
        >
          {filterTabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveFilter(tab.key)}
              style={{
                backgroundColor: activeFilter === tab.key ? colors.accentPrimary : 'transparent',
                borderColor: activeFilter === tab.key ? colors.accentPrimary : colors.borderDefault,
              }}
              className="rounded-full border-[1.5px] px-[16px] py-[8px] mr-[8px]"
            >
              <Text
                style={{
                  color: activeFilter === tab.key ? '#FFFFFF' : colors.textPrimary,
                }}
                className="text-[12px] font-bold tracking-[0.5px]"
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Active Reading Card */}
        {activeReading && (
          <View className="flex-row items-center mx-lg mb-lg py-[10px] px-md border border-borderDefault rounded-[14px]">
            <Image source={typeof activeReading.coverUrl === 'number' ? activeReading.coverUrl : { uri: activeReading.coverUrl }} className="w-[44px] h-[44px] rounded-[10px] bg-[#2A2A2A]" />
            <View className="flex-1 ml-md">
              <Text className="text-[13px] font-semibold text-textPrimary" numberOfLines={1}>
                {activeReading.title} · Chapter {activeReading.currentChapter}
              </Text>
              <View className="flex-row items-center mt-[6px] gap-[8px]">
                <View className="flex-1 h-[4px] rounded-[2px] overflow-hidden bg-bgSurfaceRaised">
                  <View style={{ width: `${activeReading.progress}%` }} className="h-full bg-accentPrimary rounded-[2px]" />
                </View>
                <Text className="text-[12px] font-bold text-accentPrimary">
                  {activeReading.progress}%
                </Text>
              </View>
            </View>
            <TouchableOpacity className="ml-sm">
              <Ionicons name="pause-circle-outline" size={28} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
        )}

        {/* Library Grid */}
        <View className="flex-row flex-wrap px-lg gap-[12px]">
          {libraryComics.map((comic) => (
            <ComicCoverCard
              key={comic.id}
              title={comic.title}
              coverUrl={comic.coverUrl}
              rating={comic.ratingAvg}
              chapterBadge={`CH. ${comic.downloadedChapters}`}
              onPress={() => navigateToComic(comic.id)}
              width={CARD_WIDTH}
            />
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
