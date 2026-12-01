import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { Product, products } from '../../data/products';

// One screen for every category; the id in the URL decides what is shown
export default function CategoryScreen() {
  const router = useRouter();
  // Typed route param: /category/<id>
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns undefined when no category has this id
  const category = categories.find((item) => item.id === id);

  // filter keeps only the products that belong to this category
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // ADD is only a placeholder: no cart yet
  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart is coming soon!');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView contentContainerStyle={styles.list}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.text}>{categoryProducts.length} products</Text>
          <View style={styles.cards}>
            {categoryProducts.map((product) => (
              <View key={product.id} style={styles.cardWrap}>
                <ProductCard product={product} onAdd={handleAdd} />
              </View>
            ))}
          </View>
        </ScrollView>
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
  list: { paddingBottom: 24 },
  cards: { marginTop: 16 },
  cardWrap: { marginBottom: 14 },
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
