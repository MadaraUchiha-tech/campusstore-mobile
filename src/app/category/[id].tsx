import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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

  // Invalid id (e.g. /category/999): a separate "not found" view
  if (!category) {
    return (
      <View style={styles.notFound}>
        <Stack.Screen options={{ title: 'Category' }} />
        <Text style={styles.notFoundIcon}>?</Text>
        <Text style={styles.notFoundTitle}>Category not found</Text>
        <Text style={styles.notFoundText}>
          There is no category with the ID "{id}". Go back to Home and pick one
          from the list.
        </Text>
        <Pressable style={styles.button} onPress={() => router.replace('/')}>
          <Text style={styles.buttonText}>Back to Home</Text>
        </Pressable>
      </View>
    );
  }

  // filter keeps only the products that belong to this category
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // ADD is only a placeholder: no cart yet
  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart is coming soon!');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        // Title and product count above the grid
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {categoryProducts.length === 1
                ? '1 product'
                : `${categoryProducts.length} products`}
            </Text>
          </View>
        }
        // Valid category but nothing in it yet
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Nothing on the shelf yet</Text>
            <Text style={styles.emptyText}>
              {category.name} is a real category, but we have no products in it
              right now. Check back soon or browse another category.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f1e7' },
  listContent: { padding: 16, flexGrow: 1 },
  // Two cards per row with a gap between them
  row: { justifyContent: 'space-between' },
  cell: { width: '48%', marginBottom: 14 },
  header: { marginBottom: 14 },
  title: { fontSize: 24, fontWeight: '800', color: '#12343b' },
  count: { fontSize: 14, color: '#44525c', marginTop: 4 },

  // Empty (valid) category
  empty: {
    padding: 24,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#c9bda3',
  },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#7a6f58' },
  emptyText: {
    fontSize: 14,
    lineHeight: 21,
    color: '#7a6f58',
    textAlign: 'center',
    marginTop: 8,
  },

  // Invalid category
  notFound: {
    flex: 1,
    backgroundColor: '#fdecea',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  notFoundIcon: { fontSize: 48, fontWeight: '800', color: '#c8553d' },
  notFoundTitle: { fontSize: 22, fontWeight: '800', color: '#7a2e1f', marginTop: 8 },
  notFoundText: {
    fontSize: 14,
    lineHeight: 21,
    color: '#7a2e1f',
    textAlign: 'center',
    marginTop: 8,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#12343b',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: { color: '#ffffff', fontWeight: '700', fontSize: 14 },
});
