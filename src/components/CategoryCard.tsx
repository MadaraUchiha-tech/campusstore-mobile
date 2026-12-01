import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Category } from '../data/categories';

type Props = {
  category: Category;
  onPress: (category: Category) => void; // parent decides what a tap does
};

// Reusable card: image + name, tappable
export default function CategoryCard({ category, onPress }: Props) {
  // If the image fails to load (no network) we show a letter box instead
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name} category`}
    >
      {imageFailed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackLetter}>{category.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          onError={() => setImageFailed(true)}
          accessibilityLabel={`${category.name} picture`}
        />
      )}
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e4dccb',
  },
  pressed: { opacity: 0.7 },
  image: { width: '100%', height: 90, backgroundColor: '#e4dccb' },
  fallback: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#1f4d57' },
  fallbackLetter: { fontSize: 34, fontWeight: '800', color: '#ffd166' },
  name: { fontSize: 15, fontWeight: '700', color: '#12343b', padding: 10 },
});
