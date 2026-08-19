import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  StyleSheet,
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
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bgPrimary }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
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
          contentContainerStyle={styles.filterContainer}
        >
          {filterTabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveFilter(tab.key)}
              style={[
                styles.filterTab,
                {
                  backgroundColor: activeFilter === tab.key ? colors.accentPrimary : 'transparent',
                  borderColor: activeFilter === tab.key ? colors.accentPrimary : colors.borderDefault,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterTabText,
                  {
                    color: activeFilter === tab.key ? '#FFFFFF' : colors.textPrimary,
                  },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Active Reading Card */}
        {activeReading && (
          <View style={[styles.activeCard, { borderColor: colors.borderDefault }]}>
            <Image source={{ uri: activeReading.coverUrl }} style={styles.activeCardImage} />
            <View style={styles.activeCardContent}>
              <Text style={[styles.activeCardTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                {activeReading.title} · Chapter {activeReading.currentChapter}
              </Text>
              <View style={styles.activeCardProgressRow}>
                <View style={[styles.progressTrack, { backgroundColor: colors.bgSurfaceRaised }]}>
                  <View style={[styles.progressFill, { width: `${activeReading.progress}%` }]} />
                </View>
                <Text style={[styles.progressText, { color: colors.accentPrimary }]}>
                  {activeReading.progress}%
                </Text>
              </View>
            </View>
            <TouchableOpacity style={styles.pauseButton}>
              <Ionicons name="pause-circle-outline" size={28} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
        )}

        {/* Library Grid */}
        <View style={styles.gridContainer}>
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
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  filterTab: {
    borderRadius: 999,
    borderWidth: 1.5,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  filterTabText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  activeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 14,
  },
  activeCardImage: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#2A2A2A',
  },
  activeCardContent: {
    flex: 1,
    marginLeft: 12,
  },
  activeCardTitle: {
    fontSize: 13,
    fontWeight: '600',
  },
  activeCardProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 8,
  },
  progressTrack: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6A1A',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '700',
  },
  pauseButton: {
    marginLeft: 8,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
});
