import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors, Layout, Typography } from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { preOrderTotal, type BookingStatus } from '../../types/models';
import { formatUZS } from '../../utils/format';

function statusBadgeStyle(status: BookingStatus) {
  if (status === 'confirmed') {
    return { bg: Colors.successBg, text: Colors.successText, label: 'Confirmed' };
  }
  if (status === 'requested') {
    return { bg: Colors.warningBg, text: Colors.warningText, label: 'Requested' };
  }
  return { bg: Colors.cancelledBg, text: Colors.cancelledText, label: 'Cancelled' };
}

export default function MyBookingsScreen() {
  const router = useRouter();
  const { bookings, cancelBooking } = useAppContext();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Pressable
        style={({ pressed }) => [styles.newBookingButton, pressed && styles.pressed]}
        onPress={() => router.push('/book-table')}
      >
        <Text style={styles.newBookingButtonText}>+ Book a new table</Text>
      </Pressable>

      {bookings.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No bookings yet</Text>
          <Text style={styles.emptySub}>
            Book a table and pre-order your dishes so everything is ready when you
            arrive.
          </Text>
        </View>
      ) : (
        bookings.map((booking) => {
          const badge = statusBadgeStyle(booking.status);
          const items = booking.preOrder?.items ?? [];
          const total = preOrderTotal(items);

          return (
            <View key={booking.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.code}>#{booking.confirmationCode}</Text>
                <View style={[styles.badge, { backgroundColor: badge.bg }]}>
                  <Text style={[styles.badgeText, { color: badge.text }]}>
                    {badge.label}
                  </Text>
                </View>
              </View>

              <Text style={styles.mainMeta}>
                {booking.date} · {booking.time} · {booking.guests} guests · Table #
                {booking.table.number}
              </Text>
              <Text style={styles.guestLine}>
                {booking.customer.name} ({booking.customer.phone})
              </Text>

              {items.length > 0 && (
                <View style={styles.preOrderBox}>
                  <Text style={styles.preOrderText}>
                    Pre-order:{' '}
                    {items
                      .map((item) => `${item.quantity}x ${item.menuItem.name}`)
                      .join(', ')}
                  </Text>
                  {booking.cookStartTime && (
                    <Text style={styles.cookTimeText}>
                      Kitchen starts cooking: {booking.cookStartTime}
                    </Text>
                  )}
                  <Text style={styles.totalText}>Total: {formatUZS(total)}</Text>
                </View>
              )}

              {booking.status !== 'cancelled' && (
                <Pressable
                  style={({ pressed }) => [
                    styles.cancelButton,
                    pressed && styles.pressed,
                  ]}
                  onPress={() => cancelBooking(booking.id)}
                >
                  <Text style={styles.cancelButtonText}>Cancel booking</Text>
                </Pressable>
              )}
            </View>
          );
        })
      )}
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
    gap: 14,
    paddingBottom: 36,
  },
  newBookingButton: {
    backgroundColor: Colors.primary,
    minHeight: Layout.minButtonHeight,
    borderRadius: Layout.radius,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  newBookingButtonText: {
    color: Colors.primaryText,
    fontSize: Typography.button,
    fontWeight: '700',
  },
  emptyCard: {
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  emptySub: {
    fontSize: Typography.body,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    gap: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  code: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  mainMeta: {
    fontSize: Typography.body,
    fontWeight: '600',
    color: Colors.text,
  },
  guestLine: {
    fontSize: Typography.caption,
    color: Colors.textMuted,
  },
  preOrderBox: {
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 8,
    padding: 12,
    gap: 4,
    marginTop: 2,
  },
  preOrderText: {
    fontSize: Typography.caption,
    color: Colors.text,
    lineHeight: 20,
  },
  cookTimeText: {
    fontSize: 13,
    color: Colors.successText,
    fontWeight: '600',
  },
  totalText: {
    fontSize: Typography.body,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 2,
  },
  cancelButton: {
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderColor: Colors.border,
    minHeight: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  cancelButtonText: {
    fontSize: Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  pressed: {
    opacity: 0.85,
  },
});
