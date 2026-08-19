import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/theme/ThemeContext';
import { SearchBar } from '../../src/components/SearchBar';
import { SectionHeader } from '../../src/components/SectionHeader';
import { GenreChip } from '../../src/components/GenreChip';
import { PopularSearchRow } from '../../src/components/PopularSearchRow';
import { ComicCoverCard } from '../../src/components/ComicCoverCard';
import { genreFilters, popularSearches, recommendedComics } from '../../src/data/mockData';

export default function SearchScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Action');

  const navigateToComic = (id: string) => {
    router.push(`/comic/${id}`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bgPrimary }]} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchSection}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFilterPress={() => {}}
          />
        </View>

        {/* Explore by Genre */}
        <SectionHeader title="Explore by Genre" />
        <View style={styles.chipContainer}>
          {genreFilters.map((genre) => (
            <GenreChip
              key={genre}
              label={genre}
              isSelected={selectedGenre === genre}
              onPress={() => setSelectedGenre(genre)}
            />
          ))}
        </View>

        {/* Popular Searches */}
        <SectionHeader title="Popular Searches" />
        {popularSearches.map((item) => (
          <PopularSearchRow
            key={item.id}
            rank={item.rank}
            query={item.query}
            trending={item.trending}
            onPress={() => setSearchQuery(item.query)}
          />
        ))}

        {/* Recommended For You */}
        <SectionHeader title="Recommended For You" />
        <FlatList
          horizontal
          data={recommendedComics}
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

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchSection: {
    paddingTop: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  shelfContent: {
    paddingHorizontal: 16,
  },
});
