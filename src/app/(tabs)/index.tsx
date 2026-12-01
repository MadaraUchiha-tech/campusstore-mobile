import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryCard from '../../components/CategoryCard';
import { Category, categories } from '../../data/categories';

// Home screen: header, search, category grid
export default function HomeScreen() {
  // Text typed in the search box (controlled input)
  const [searchQuery, setSearchQuery] = useState('');

  const router = useRouter();

  // Tapping a category opens the dynamic category screen
  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header: app name on the left, location badge on the right */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.appName}>CampusStore</Text>
          <View style={styles.locationBadge}>
            <Text style={styles.locationText}>Maple Hall, Block C</Text>
          </View>
        </View>
        <Text style={styles.tagline}>Ready for your next class</Text>

        {/* Search box (uncontrolled for now) */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search pens, snacks, bottles, lamps..."
            placeholderTextColor="#7a8a99"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {/* Clear button only when there is some text */}
          {searchQuery !== '' && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything a student needs between lectures and lights-out: stationery,
          snacks, study gear, bottles and room essentials. Pick a category to
          start.
        </Text>

        {/* Preview only; the data is not filtered yet */}
        {searchQuery.trim() !== '' && (
          <Text style={styles.preview}>Searching for: {searchQuery.trim()}</Text>
        )}

        {/* Category grid: wraps to 2 columns */}
        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={handleCategoryPress}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#12343b' },
  header: {
    backgroundColor: '#12343b',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: { fontSize: 26, fontWeight: '800', color: '#ffffff' },
  locationBadge: {
    backgroundColor: '#1f4d57',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },
  locationText: { fontSize: 12, color: '#ffd166', fontWeight: '600' },
  tagline: { fontSize: 15, color: '#cfe3e6', marginTop: 4, marginBottom: 16 },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#12343b',
  },
  clearButton: { paddingHorizontal: 14, paddingVertical: 10 },
  clearText: { fontSize: 16, color: '#7a8a99', fontWeight: '700' },
  content: {
    backgroundColor: '#f6f1e7',
    flexGrow: 1,
    padding: 20,
  },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#12343b' },
  sectionIntro: { fontSize: 14, lineHeight: 21, color: '#44525c', marginTop: 8 },
  preview: {
    fontSize: 14,
    color: '#12343b',
    backgroundColor: '#ffe9b0',
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
});
