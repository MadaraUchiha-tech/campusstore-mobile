import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// A1: static Home shell for CampusStore
export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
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
        <TextInput
          style={styles.searchInput}
          placeholder="Search pens, snacks, bottles, lamps..."
          placeholderTextColor="#7a8a99"
        />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything a student needs between lectures and lights-out: stationery,
          snacks, study gear, bottles and room essentials. Categories are coming
          up next.
        </Text>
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
  searchInput: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#12343b',
  },
  content: {
    backgroundColor: '#f6f1e7',
    flexGrow: 1,
    padding: 20,
  },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#12343b' },
  sectionIntro: { fontSize: 14, lineHeight: 21, color: '#44525c', marginTop: 8 },
});
