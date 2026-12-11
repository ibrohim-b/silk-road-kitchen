import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors, Layout, Typography } from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { itemSubtotal, preOrderTotal } from '../../types/models';
import { formatUZS } from '../../utils/format';

export default function BookingConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { bookings } = useAppContext();

  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyTitle}>Booking not found</Text>
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.primaryButtonText}>Back to Home</Text>
        </Pressable>
      </View>
    );
  }

  const items = booking.preOrder?.items ?? [];
  const total = preOrderTotal(items);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.badgeCircle}>
        <Text style={styles.badgeCheck}>✓</Text>
      </View>

      <Text style={styles.codeText}>Confirmation #{booking.confirmationCode}</Text>
      <Text style={styles.readyText}>
        {items.length > 0
          ? `Food will be ready at ${booking.time}`
          : `Your table is reserved for ${booking.time}`}
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardHeadline}>
          {booking.date} · {booking.time}
        </Text>
        <Text style={styles.cardMeta}>
          {booking.guests} guests · Table #{booking.table.number} ({booking.table.seats} seats)
        </Text>
        <Text style={styles.cardMeta}>
          Guest: {booking.customer.name} ({booking.customer.phone})
        </Text>

        {items.length > 0 && (
          <View style={styles.dishSection}>
            <Text style={styles.dishSectionTitle}>Pre-ordered dishes</Text>
            {items.map((item) => (
              <View key={item.menuItem.id} style={styles.dishRow}>
                <Text style={styles.dishText}>
                  {item.quantity}x {item.menuItem.name}
                </Text>
                <Text style={styles.dishPrice}>
                  {formatUZS(itemSubtotal(item))}
                </Text>
              </View>
            ))}
            {booking.cookStartTime && (
              <Text style={styles.cookStartText}>
                Kitchen notified · cooking starts at {booking.cookStartTime}
              </Text>
            )}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatUZS(total)}</Text>
            </View>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
          ]}
          onPress={() => router.replace('/(tabs)/bookings')}
        >
          <Text style={styles.primaryButtonText}>View my bookings</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed && styles.pressed,
          ]}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.secondaryButtonText}>Back to Home</Text>
        </Pressable>
      </View>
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
    alignItems: 'center',
    gap: 14,
    paddingBottom: 36,
  },
  badgeCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.successBg,
    borderWidth: 2,
    borderColor: Colors.successText,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  badgeCheck: {
    fontSize: 34,
    fontWeight: '700',
    color: Colors.successText,
  },
  codeText: {
    fontSize: Typography.title,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
  },
  readyText: {
    fontSize: Typography.body,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 18,
    gap: 6,
    marginTop: 4,
  },
  cardHeadline: {
    fontSize: Typography.heading,
    fontWeight: '700',
    color: Colors.text,
  },
  cardMeta: {
    fontSize: Typography.body,
    color: Colors.textMuted,
  },
  dishSection: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: 10,
    paddingTop: 12,
    gap: 6,
  },
  dishSectionTitle: {
    fontSize: Typography.body,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 2,
  },
  dishRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  dishText: {
    fontSize: Typography.body,
    color: Colors.text,
  },
  dishPrice: {
    fontSize: Typography.body,
    fontWeight: '600',
    color: Colors.text,
  },
  cookStartText: {
    fontSize: Typography.caption,
    color: Colors.successText,
    fontWeight: '600',
    marginTop: 4,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
    marginTop: 6,
  },
  totalLabel: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  totalValue: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.primary,
  },
  actions: {
    width: '100%',
    gap: 12,
    marginTop: 8,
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
  secondaryButton: {
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    minHeight: Layout.minButtonHeight,
    borderRadius: Layout.radius,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  secondaryButtonText: {
    color: Colors.primary,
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
