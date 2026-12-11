import {
  computeCookStartTime,
  isTableFree,
  type Booking,
  type Customer,
  type OrderItem,
  type Table,
} from '../types/models';

export function findFreeTable(
  tables: Table[],
  bookings: Booking[],
  date: string,
  time: string,
  guests: number
): Table | null {
  const candidates = tables
    .filter((t) => t.seats >= guests && isTableFree(t, bookings, date, time))
    .sort((a, b) => a.seats - b.seats || a.number - b.number);

  return candidates[0] ?? null;
}

export function suggestAlternativeTimes(
  tables: Table[],
  bookings: Booking[],
  date: string,
  preferredTime: string,
  guests: number,
  allTimes: string[]
): string[] {
  return allTimes.filter(
    (slot) =>
      slot !== preferredTime &&
      findFreeTable(tables, bookings, date, slot, guests) !== null
  );
}

export function createBookingRecord(params: {
  existingBookings: Booking[];
  customer: Customer;
  table: Table;
  date: string;
  time: string;
  guests: number;
  preOrderItems: OrderItem[];
  notes?: string;
}): Booking {
  const nextNum = 108 + params.existingBookings.length;
  const hasPreOrder = params.preOrderItems.length > 0;

  return {
    id: `booking-${Date.now()}`,
    confirmationCode: `SRK-${nextNum}`,
    customer: {
      name: params.customer.name.trim() || 'Guest',
      phone: params.customer.phone.trim() || '+998 90 000 00 00',
    },
    table: params.table,
    date: params.date,
    time: params.time,
    guests: params.guests,
    status: 'confirmed',
    preOrder: hasPreOrder
      ? { items: params.preOrderItems, notes: params.notes }
      : undefined,
    cookStartTime: hasPreOrder
      ? computeCookStartTime(params.time, params.preOrderItems)
      : undefined,
  };
}
