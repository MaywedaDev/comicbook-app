import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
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
import { allComics, chapters } from '../../src/data/mockData';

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
      <SafeAreaView style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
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
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Header Image */}
        <View style={styles.headerImage}>
          <Image source={{ uri: comic.bannerUrl }} style={styles.bannerImage} />
          <LinearGradient
            colors={['rgba(0,0,0,0.4)', 'transparent', isDark ? '#0D0D0D' : '#FAF6F0']}
            locations={[0, 0.3, 1]}
            style={styles.headerGradient}
          />
          {/* Back Button */}
          <SafeAreaView style={styles.headerOverlay} edges={['top']}>
            <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsBookmarked(!isBookmarked)} style={styles.headerButton}>
              <Ionicons
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={24}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title */}
          <Text style={[styles.title, { color: colors.textPrimary }]}>{comic.title.toUpperCase()}</Text>

          {/* Author */}
          <Text style={[styles.author, { color: colors.accentPrimary }]}>
            By {comic.author} · {comic.studio}
          </Text>

          {/* Rating + Views */}
          <View style={styles.metaRow}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color={colors.ratingStar} />
              <Text style={[styles.ratingValue, { color: colors.textPrimary }]}> {comic.ratingAvg}</Text>
              <Text style={[styles.ratingCount, { color: colors.textSecondary }]}> ({comic.ratingCount.toLocaleString()} votes)</Text>
            </View>
            <View style={styles.viewsContainer}>
              <Ionicons name="eye-outline" size={16} color={colors.textSecondary} />
              <Text style={[styles.viewsText, { color: colors.textSecondary }]}> {comic.viewCount}</Text>
            </View>
          </View>

          {/* Genre Chips */}
          <View style={styles.genreContainer}>
            {[...comic.genres, ...(comic.tags ? comic.tags.slice(0, 1) : [])].map((genre) => (
              <GenreChip key={genre} label={genre} />
            ))}
          </View>

          {/* Synopsis */}
          <Text
            style={[styles.synopsis, { color: colors.textPrimary }]}
            numberOfLines={showFullSynopsis ? undefined : 3}
          >
            {comic.synopsis}
          </Text>
          {comic.synopsis.length > 120 && (
            <TouchableOpacity onPress={() => setShowFullSynopsis(!showFullSynopsis)}>
              <Text style={[styles.moreText, { color: colors.accentPrimary }]}>
                {showFullSynopsis ? 'less' : 'more'}
              </Text>
            </TouchableOpacity>
          )}

          {/* CTAs */}
          <View style={styles.ctaRow}>
            <PrimaryButton
              title="Read Now"
              icon="book-outline"
              style={styles.readButton}
              onPress={() =>
                router.push({
                  pathname: '/comic/reader',
                  params: { seriesId: comic.id, chapter: '1' },
                })
              }
            />
            <OutlineButton title="All Chs" icon="download-outline" style={styles.allChsButton} />
          </View>

          {/* Chapters Header */}
          <View style={styles.chaptersHeader}>
            <Text style={[styles.chaptersTitle, { color: colors.textPrimary }]}>
              CHAPTERS ({comic.chapterCount})
            </Text>
            <Text style={[styles.sortText, { color: colors.textSecondary }]}>RECENT FIRST</Text>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerImage: {
    width: SCREEN_WIDTH,
    height: HEADER_HEIGHT,
    position: 'relative',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2A2A2A',
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 16,
    marginTop: -20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0.3,
    lineHeight: 30,
  },
  author: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 20,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingValue: {
    fontSize: 15,
    fontWeight: '700',
  },
  ratingCount: {
    fontSize: 13,
  },
  viewsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewsText: {
    fontSize: 14,
    fontWeight: '500',
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 14,
  },
  synopsis: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 14,
  },
  moreText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  ctaRow: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 12,
  },
  readButton: {
    flex: 1.2,
  },
  allChsButton: {
    flex: 1,
  },
  chaptersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 8,
  },
  chaptersTitle: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
  },
  sortText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
