import { useRouter } from 'expo-router';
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
import { preOrderCount, type MenuCategory } from '../../types/models';
import { formatUZS } from '../../utils/format';

const CATEGORIES: Array<'All' | MenuCategory> = ['All', 'Main', 'Salads', 'Drinks'];

export default function MenuScreen() {
  const router = useRouter();
  const { preOrderItems } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');

  const filteredItems =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const itemCount = preOrderCount(preOrderItems);

  return (
    <View style={styles.screen}>
      <View style={styles.filterRow}>
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <Pressable
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[styles.filterPill, active && styles.filterPillActive]}
            >
              <Text style={[styles.filterText, active && styles.filterTextActive]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <ScrollView contentContainerStyle={styles.listContent}>
        {filteredItems.map((item) => (
          <Pressable
            key={item.id}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}
          >
            <View style={styles.thumbBox}>
              {item.image ? (
                <Image source={item.image} style={styles.thumbImage} />
              ) : (
                <Text style={styles.thumbEmoji}>{item.emoji}</Text>
              )}
            </View>

            <View style={styles.cardInfo}>
              <Text style={styles.dishName}>{item.name}</Text>
              <Text style={styles.dishMeta}>
                {formatUZS(item.priceUZS)} · {item.prepMinutes} min
              </Text>
              <Text style={styles.dishDesc} numberOfLines={2}>
                {item.description}
              </Text>
            </View>

            <View style={styles.viewBadge}>
              <Text style={styles.viewBadgeText}>View</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      {itemCount > 0 && (
        <View style={styles.footerBar}>
          <Pressable
            style={({ pressed }) => [
              styles.preOrderButton,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push('/(tabs)/bookings')}
          >
            <Text style={styles.preOrderButtonText}>
              Go to Pre-order ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: Layout.padding,
    paddingVertical: 12,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    fontSize: Typography.caption,
    fontWeight: '600',
    color: Colors.text,
  },
  filterTextActive: {
    color: Colors.primaryText,
  },
  listContent: {
    paddingHorizontal: Layout.padding,
    paddingBottom: 24,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    gap: 12,
  },
  thumbBox: {
    width: 72,
    height: 72,
    borderRadius: 10,
    backgroundColor: Colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  thumbEmoji: {
    fontSize: 32,
  },
  cardInfo: {
    flex: 1,
    gap: 4,
  },
  dishName: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  dishMeta: {
    fontSize: Typography.caption,
    fontWeight: '600',
    color: Colors.primary,
  },
  dishDesc: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  viewBadge: {
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  viewBadgeText: {
    fontSize: Typography.caption,
    fontWeight: '700',
    color: Colors.text,
  },
  footerBar: {
    padding: Layout.padding,
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  preOrderButton: {
    backgroundColor: Colors.primary,
    minHeight: Layout.minButtonHeight,
    borderRadius: Layout.radius,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  preOrderButtonText: {
    color: Colors.primaryText,
    fontSize: Typography.button,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
});
