import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Colors, Layout, Typography } from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { MENU_ITEMS } from '../../data/menu';
import { formatUZS } from '../../utils/format';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToPreOrder } = useAppContext();
  const [quantity, setQuantity] = useState(1);

  const dish = MENU_ITEMS.find((item) => item.id === id);

  if (!dish) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyTitle}>Dish not found</Text>
        <Pressable style={styles.primaryButton} onPress={() => router.back()}>
          <Text style={styles.primaryButtonText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  function handleAdd() {
    if (!dish) return;
    addToPreOrder(dish, quantity);
    router.back();
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.photoBox}>
        {dish.image ? (
          <Image source={dish.image} style={styles.photo} />
        ) : (
          <Text style={styles.photoEmoji}>{dish.emoji}</Text>
        )}
      </View>

      <View style={styles.details}>
        <Text style={styles.title}>{dish.name}</Text>
        <Text style={styles.meta}>
          Category: {dish.category} · Prep: {dish.prepMinutes} min
        </Text>
        <Text style={styles.price}>{formatUZS(dish.priceUZS)}</Text>
        <Text style={styles.description}>{dish.description}</Text>
      </View>

      <View style={styles.qtyCard}>
        <Text style={styles.qtyLabel}>Quantity</Text>
        <View style={styles.qtyControls}>
          <Pressable
            style={styles.qtyButton}
            onPress={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Text style={styles.qtyButtonText}>-</Text>
          </Pressable>
          <Text style={styles.qtyValue}>{quantity}</Text>
          <Pressable
            style={styles.qtyButton}
            onPress={() => setQuantity((q) => q + 1)}
          >
            <Text style={styles.qtyButtonText}>+</Text>
          </Pressable>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.primaryButton,
          pressed && styles.pressed,
        ]}
        onPress={handleAdd}
      >
        <Text style={styles.primaryButtonText}>
          Add to pre-order · {formatUZS(dish.priceUZS * quantity)}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Layout.padding,
    gap: 18,
  },
  photoBox: {
    height: 220,
    borderRadius: Layout.radius,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoEmoji: {
    fontSize: 72,
  },
  details: {
    gap: 8,
  },
  title: {
    fontSize: Typography.title,
    fontWeight: '700',
    color: Colors.text,
  },
  meta: {
    fontSize: Typography.caption,
    color: Colors.textMuted,
  },
  price: {
    fontSize: Typography.heading,
    fontWeight: '700',
    color: Colors.primary,
  },
  description: {
    fontSize: Typography.body,
    color: Colors.text,
    lineHeight: 24,
    marginTop: 4,
  },
  qtyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  qtyLabel: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  qtyButton: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButtonText: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  qtyValue: {
    fontSize: Typography.heading,
    fontWeight: '700',
    color: Colors.text,
    minWidth: 28,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    minHeight: Layout.minButtonHeight,
    borderRadius: Layout.radius,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: Colors.primaryText,
    fontSize: Typography.button,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
  emptyState: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Layout.padding,
    gap: 16,
  },
  emptyTitle: {
    fontSize: Typography.heading,
    fontWeight: '700',
    color: Colors.text,
  },
});
