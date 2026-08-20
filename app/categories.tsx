import React from 'react';
import {
  View,
  ScrollView,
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
    <SafeAreaView className="flex-1 bg-bgPrimary" edges={['top']}>
      {/* Header */}
      <View className="flex-row justify-between items-center px-lg py-md">
        <KomikLogo title="CATEGORIES" />
        <TouchableOpacity>
          <Ionicons name="search-outline" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: 8 }}>
        {/* Category Grid */}
        <View className="flex-row flex-wrap px-lg justify-between">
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
        <View className="flex-row flex-wrap px-lg">
          {hotSearchTags.map((tag) => (
            <HashtagChip key={tag} tag={tag} onPress={() => {}} />
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
