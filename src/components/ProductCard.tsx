import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Product } from '../data/products';

type Props = {
  product: Product;
  onAdd: (product: Product) => void; // called with the product that was tapped
};

// Reusable product card: image, name, pack size, price and ADD button
export default function ProductCard({ product, onAdd }: Props) {
  // Letter box shown if the image cannot load
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {imageFailed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackLetter}>{product.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          onError={() => setImageFailed(true)}
          accessibilityLabel={`${product.name} picture`}
        />
      )}

      <View style={styles.body}>
        {/* Long names are cut after 2 lines */}
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e4dccb',
  },
  image: { width: '100%', height: 110, backgroundColor: '#e4dccb' },
  fallback: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#1f4d57' },
  fallbackLetter: { fontSize: 34, fontWeight: '800', color: '#ffd166' },
  body: { padding: 10, flex: 1 },
  name: { fontSize: 14, fontWeight: '700', color: '#12343b', minHeight: 36 },
  quantity: { fontSize: 12, color: '#6b7780', marginTop: 4 },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  price: { fontSize: 16, fontWeight: '800', color: '#12343b' },
  addButton: {
    backgroundColor: '#ffd166',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  pressed: { opacity: 0.7 },
  addText: { fontSize: 13, fontWeight: '800', color: '#12343b' },
});
