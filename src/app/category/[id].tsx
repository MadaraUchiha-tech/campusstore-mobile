import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { categories } from '../../data/categories';

// One screen for every category; the id in the URL decides what is shown
export default function CategoryScreen() {
  const router = useRouter();
  // Typed route param: /category/<id>
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns undefined when no category has this id
  const category = categories.find((item) => item.id === id);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.text}>Category ID: {category.id}</Text>
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Products coming next</Text>
          </View>
        </View>
      ) : (
        // Invalid id, for example /category/999
        <View style={styles.notFound}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.text}>
            We could not find a category with the ID "{id}". Please go back and
            pick one from the Home screen.
          </Text>
          <Pressable style={styles.button} onPress={() => router.replace('/')}>
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f1e7', padding: 20 },
  title: { fontSize: 24, fontWeight: '800', color: '#12343b' },
  text: { fontSize: 14, lineHeight: 21, color: '#44525c', marginTop: 8 },
  placeholder: {
    marginTop: 20,
    padding: 24,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#c9bda3',
  },
  placeholderText: { fontSize: 16, fontWeight: '600', color: '#7a6f58' },
  notFound: { marginTop: 20 },
  button: {
    alignSelf: 'flex-start',
    marginTop: 20,
    backgroundColor: '#12343b',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: { color: '#ffffff', fontWeight: '700', fontSize: 14 },
});
