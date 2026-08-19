import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../src/theme/ThemeContext';
import { KomikLogo } from '../src/components/KomikLogo';
import { SectionHeader } from '../src/components/SectionHeader';
import { CategoryTile } from '../src/components/CategoryTile';
import { HashtagChip } from '../src/components/Chips';
import { categories, hotSearchTags } from '../src/data/mockData';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function CategoriesScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bgPrimary }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <KomikLogo title="CATEGORIES" />
        <TouchableOpacity>
          <Ionicons name="search-outline" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Category Grid */}
        <View style={styles.gridContainer}>
          {categories.map((cat) => (
            <CategoryTile
              key={cat.id}
              name={cat.name}
              titleCount={cat.titleCount}
              imageUrl={cat.imageUrl}
              onPress={() => {}}
            />
          ))}
        </View>

        {/* Hot Search Tags */}
        <SectionHeader title="Hot Search Tags" />
        <View style={styles.tagContainer}>
          {hotSearchTags.map((tag) => (
            <HashtagChip key={tag} tag={tag} onPress={() => {}} />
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
  scrollContent: {
    paddingTop: 8,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
});
