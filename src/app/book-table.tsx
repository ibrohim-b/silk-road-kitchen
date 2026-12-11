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
import { AVAILABLE_DATES, TABLES, TIME_SLOTS } from '../data/tables';
import { findFreeTable, suggestAlternativeTimes } from '../services/BookingService';

export default function BookTableScreen() {
  const router = useRouter();
  const {
    bookings,
    draftBooking,
    setDraftBooking,
    preOrderItems,
    confirmNewBooking,
  } = useAppContext();

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const freeTable = findFreeTable(
    TABLES,
    bookings,
    draftBooking.date,
    draftBooking.time,
    draftBooking.guests
  );

  const alternativeTimes = freeTable
    ? []
    : suggestAlternativeTimes(
        TABLES,
        bookings,
        draftBooking.date,
        draftBooking.time,
        draftBooking.guests,
        TIME_SLOTS
      );

  function validateInputs(): boolean {
    if (!freeTable) {
      setErrorMsg('Please choose an available time slot.');
      return false;
    }
    if (!draftBooking.customerName.trim() || !draftBooking.customerPhone.trim()) {
      setErrorMsg('Please enter your name and phone number.');
      return false;
    }
    setErrorMsg(null);
    return true;
  }

  function handleContinueToPreOrder() {
    if (!validateInputs()) return;
    if (preOrderItems.length > 0) {
      router.push('/pre-order');
    } else {
      router.push('/(tabs)/menu');
    }
  }

  function handleBookWithoutPreOrder() {
    if (!validateInputs()) return;
    const created = confirmNewBooking(false);
    if (created) {
      router.replace({
        pathname: '/booking-confirmed/[id]',
        params: { id: created.id },
      });
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.label}>Date</Text>
        <View style={styles.chipWrap}>
          {AVAILABLE_DATES.map((date) => {
            const active = draftBooking.date === date;
            return (
              <Pressable
                key={date}
                onPress={() => setDraftBooking((prev) => ({ ...prev, date }))}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {date}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Time</Text>
        <View style={styles.chipWrap}>
          {TIME_SLOTS.map((time) => {
            const active = draftBooking.time === time;
            return (
              <Pressable
                key={time}
                onPress={() => {
                  setErrorMsg(null);
                  setDraftBooking((prev) => ({ ...prev, time }));
                }}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {time}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Number of guests</Text>
        <View style={styles.stepperCard}>
          <Pressable
            style={styles.stepButton}
            onPress={() =>
              setDraftBooking((prev) => ({
                ...prev,
                guests: Math.max(1, prev.guests - 1),
              }))
            }
          >
            <Text style={styles.stepButtonText}>-</Text>
          </Pressable>
          <Text style={styles.guestsValue}>
            {draftBooking.guests} {draftBooking.guests === 1 ? 'guest' : 'guests'}
          </Text>
          <Pressable
            style={styles.stepButton}
            onPress={() =>
              setDraftBooking((prev) => ({
                ...prev,
                guests: Math.min(8, prev.guests + 1),
              }))
            }
          >
            <Text style={styles.stepButtonText}>+</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Guest details</Text>
        <View style={styles.inputRow}>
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
      </View>

      {freeTable ? (
        <View style={[styles.statusCard, styles.statusSuccess]}>
          <Text style={styles.statusSuccessText}>
            Table #{freeTable.number} ({freeTable.seats} seats) available
          </Text>
          <Text style={styles.statusSubText}>
            {draftBooking.date} at {draftBooking.time} for {draftBooking.guests} guests
          </Text>
        </View>
      ) : (
        <View style={[styles.statusCard, styles.statusWarning]}>
          <Text style={styles.statusWarningText}>
            No table free at {draftBooking.time}
          </Text>
          {alternativeTimes.length > 0 ? (
            <>
              <Text style={styles.statusSubText}>Tap an available time:</Text>
              <View style={styles.altTimesRow}>
                {alternativeTimes.slice(0, 4).map((slot) => (
                  <Pressable
                    key={slot}
                    style={styles.altTimePill}
                    onPress={() =>
                      setDraftBooking((prev) => ({ ...prev, time: slot }))
                    }
                  >
                    <Text style={styles.altTimeText}>{slot}</Text>
                  </Pressable>
                ))}
              </View>
            </>
          ) : (
            <Text style={styles.statusSubText}>
              Try another date or fewer guests.
            </Text>
          )}
        </View>
      )}

      {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            !freeTable && styles.buttonDisabled,
            pressed && styles.pressed,
          ]}
          disabled={!freeTable}
          onPress={handleContinueToPreOrder}
        >
          <Text style={styles.primaryButtonText}>Continue to pre-order</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.secondaryButton,
            !freeTable && styles.buttonDisabled,
            pressed && styles.pressed,
          ]}
          disabled={!freeTable}
          onPress={handleBookWithoutPreOrder}
        >
          <Text style={styles.secondaryButtonText}>Book without pre-order</Text>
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
    gap: 18,
    paddingBottom: 36,
  },
  section: {
    gap: 8,
  },
  label: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: Typography.body,
    fontWeight: '600',
    color: Colors.text,
  },
  chipTextActive: {
    color: Colors.primaryText,
  },
  stepperCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 10,
  },
  stepButton: {
    width: 52,
    height: 48,
    borderRadius: 10,
    backgroundColor: Colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepButtonText: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  guestsValue: {
    fontSize: Typography.subheading,
    fontWeight: '700',
    color: Colors.text,
  },
  inputRow: {
    gap: 10,
  },
  input: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radius,
    paddingHorizontal: 14,
    minHeight: 52,
    fontSize: Typography.body,
    color: Colors.text,
  },
  statusCard: {
    borderRadius: Layout.radius,
    padding: 14,
    gap: 6,
    borderWidth: 1,
  },
  statusSuccess: {
    backgroundColor: Colors.successBg,
    borderColor: '#B5D8BF',
  },
  statusSuccessText: {
    fontSize: Typography.body,
    fontWeight: '700',
    color: Colors.successText,
  },
  statusWarning: {
    backgroundColor: Colors.warningBg,
    borderColor: '#E7C59B',
  },
  statusWarningText: {
    fontSize: Typography.body,
    fontWeight: '700',
    color: Colors.warningText,
  },
  statusSubText: {
    fontSize: Typography.caption,
    color: Colors.text,
  },
  altTimesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  altTimePill: {
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  altTimeText: {
    fontSize: Typography.body,
    fontWeight: '700',
    color: Colors.primary,
  },
  errorText: {
    color: '#B42318',
    fontSize: Typography.body,
    fontWeight: '600',
  },
  actions: {
    gap: 12,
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
  buttonDisabled: {
    opacity: 0.45,
  },
  pressed: {
    opacity: 0.85,
  },
});
