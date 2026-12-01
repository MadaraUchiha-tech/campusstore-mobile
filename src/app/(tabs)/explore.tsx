import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Explore tab: simple static info about the campus store
export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.intro}>
          Find us, plan your visit and see what is on the shelves this week.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Opening hours</Text>
          <Text style={styles.cardText}>Mon - Fri: 8:00 am to 8:00 pm</Text>
          <Text style={styles.cardText}>Sat: 10:00 am to 4:00 pm</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Where are we?</Text>
          <Text style={styles.cardText}>
            Ground floor, Maple Hall, Block C, right next to the library gate.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Exam week special</Text>
          <Text style={styles.cardText}>
            Extra highlighters, tea sachets and desk lamps are stocked during exam week.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f1e7' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: '800', color: '#12343b' },
  intro: { fontSize: 14, lineHeight: 21, color: '#44525c', marginTop: 6, marginBottom: 16 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e4dccb',
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#12343b', marginBottom: 6 },
  cardText: { fontSize: 14, lineHeight: 20, color: '#44525c' },
});
