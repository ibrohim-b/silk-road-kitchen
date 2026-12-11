import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Colors, Layout, Typography } from '../constants/theme';
import { useAppContext } from '../context/AppContext';
import {
  computeCookStartTime,
  itemSubtotal,
  preOrderTotal,
} from '../types/models';
import { formatUZS } from '../utils/format';

export default function PreOrderScreen() {
  const router = useRouter();
  const {
    draftBooking,
    setDraftBooking,
    preOrderItems,
    updatePreOrderQuantity,
    getSelectedFreeTable,
    confirmNewBooking,
  } = useAppContext();

  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const freeTable = getSelectedFreeTable();
  const total = preOrderTotal(preOrderItems);
  const cookStart = computeCookStartTime(draftBooking.time, preOrderItems);

  function handleConfirm() {
    if (!freeTable) {
      setErrorMsg('Selected time slot is full. Please pick another table time.');
      return;
    }
    if (!draftBooking.customerName.trim() || !draftBooking.customerPhone.trim()) {
      setErrorMsg('Please enter your name and phone number.');
      return;
    }
    if (preOrderItems.length === 0) {
      setErrorMsg('Please add at least one dish or book without pre-order.');
      return;
    }

    setErrorMsg(null);
    const created = confirmNewBooking(true, notes.trim() || undefined);
    if (created) {
      router.replace({
        pathname: '/booking-confirmed/[id]',
        params: { id: created.id },
      });
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Pressable
        style={styles.summaryStrip}
        onPress={() => router.push('/book-table')}
      >
        <View style={styles.summaryStripLeft}>
          <Text style={styles.summaryStripTitle}>
            {draftBooking.date} · {draftBooking.time} · {draftBooking.guests} guests
          </Text>
          <Text style={styles.summaryStripSub}>
            {freeTable
              ? `Table #${freeTable.number} (${freeTable.seats} seats)`
              : 'No table free at this time — tap to change'}
          </Text>
        </View>
        <Text style={styles.changeLink}>Change</Text>
      </Pressable>

      {preOrderItems.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No dishes chosen yet</Text>
          <Text style={styles.emptySub}>
            Add slow-cooked plov or salads so the kitchen starts on time.
          </Text>
        </View>
      ) : (
        <View style={styles.itemsList}>
          {preOrderItems.map((item) => (
            <View key={item.menuItem.id} style={styles.itemCard}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.menuItem.name}</Text>
                <Text style={styles.itemMeta}>
                  {formatUZS(item.menuItem.priceUZS)} · {item.menuItem.prepMinutes} min
                </Text>
                <Text style={styles.itemSubtotal}>
                  Subtotal: {formatUZS(itemSubtotal(item))}
                </Text>
              </View>

              <View style={styles.qtyControls}>
                <Pressable
                  style={styles.qtyButton}
                  onPress={() =>
                    updatePreOrderQuantity(item.menuItem.id, item.quantity - 1)
                  }
                >
                  <Text style={styles.qtyButtonText}>-</Text>
                </Pressable>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <Pressable
                  style={styles.qtyButton}
                  onPress={() =>
                    updatePreOrderQuantity(item.menuItem.id, item.quantity + 1)
                  }
                >
                  <Text style={styles.qtyButtonText}>+</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      )}

      <Pressable
        style={({ pressed }) => [styles.addMoreButton, pressed && styles.pressed]}
        onPress={() => router.push('/(tabs)/menu')}
      >
        <Text style={styles.addMoreText}>+ Add more dishes</Text>
      </Pressable>

      {(!draftBooking.customerName.trim() || !draftBooking.customerPhone.trim()) && (
        <View style={styles.guestCard}>
          <Text style={styles.guestCardTitle}>Guest details</Text>
          <TextInput
            style={styles.input}
            placeholder="Your name"
            placeholderTextColor={Colors.textMuted}
            value={draftBooking.customerName}
            onChangeText={(customerName) => {
              setErrorMsg(null);
              setDraftBooking((prev) => ({ ...prev, customerName }));
            }}
          />
          <TextInput
            style={styles.input}
            placeholder="+998 90 123 45 67"
            placeholderTextColor={Colors.textMuted}
            keyboardType="phone-pad"
            value={draftBooking.customerPhone}
            onChangeText={(customerPhone) => {
              setErrorMsg(null);
              setDraftBooking((prev) => ({ ...prev, customerPhone }));
            }}
          />
        </View>
      )}

      <TextInput
        style={styles.input}
        placeholder="Notes for kitchen (optional)"
        placeholderTextColor={Colors.textMuted}
        value={notes}
        onChangeText={setNotes}
      />

      <View style={styles.totalsCard}>
        <Text style={styles.kitchenNote}>
          Kitchen starts cooking: {cookStart}
        </Text>
        <Text style={styles.leadNote}>
          Chef Malika prepares pre-orders ahead of your {draftBooking.time} arrival
          (recommended 2+ hours in advance).
        </Text>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatUZS(total)}</Text>
        </View>
      </View>

      {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}

      <Pressable
        style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
        onPress={handleConfirm}
      >
        <Text style={styles.primaryButtonText}>Confirm booking</Text>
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
    gap: 16,
    paddingBottom: 36,
  },
  summaryStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceMuted,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    gap: 12,
  },
  summaryStripLeft: {
    flex: 1,
    gap: 2,
  },
  summaryStripTitle: {
    fontSize: Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  summaryStripSub: {
    fontSize: Typography.caption,
    color: Colors.textMuted,
  },
  changeLink: {
    fontSize: Typography.caption,
    fontWeight: '700',
    color: Colors.primary,
  },
  emptyCard: {
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  emptySub: {
    fontSize: Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  itemsList: {
    gap: 10,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    gap: 12,
  },
  itemInfo: {
    flex: 1,
    gap: 3,
  },
  itemName: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  itemMeta: {
    fontSize: Typography.caption,
    color: Colors.textMuted,
  },
  itemSubtotal: {
    fontSize: Typography.caption,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 2,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  qtyButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButtonText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  qtyText: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
    minWidth: 22,
    textAlign: 'center',
  },
  addMoreButton: {
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1.5,
    borderColor: Colors.border,
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMoreText: {
    fontSize: Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  guestCard: {
    gap: 10,
  },
  guestCardTitle: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  input: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radius,
    paddingHorizontal: 14,
    minHeight: 50,
    fontSize: Typography.body,
    color: Colors.text,
  },
  totalsCard: {
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    gap: 8,
  },
  kitchenNote: {
    fontSize: Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  leadNote: {
    fontSize: 13,
    color: Colors.textMuted,
    lineHeight: 19,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
    marginTop: 4,
  },
  totalLabel: {
    fontSize: Typography.heading,
    fontWeight: '700',
    color: Colors.text,
  },
  totalValue: {
    fontSize: Typography.heading,
    fontWeight: '700',
    color: Colors.primary,
  },
  errorText: {
    color: '#B42318',
    fontSize: Typography.body,
    fontWeight: '600',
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
});
