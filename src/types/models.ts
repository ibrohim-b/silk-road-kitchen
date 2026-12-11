import type { ImageSourcePropType } from 'react-native';

export interface Customer {
  name: string;
  phone: string;
}

export interface Table {
  number: number;
  seats: number;
}

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type MenuCategory = 'Main' | 'Salads' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceUZS: number;
  prepMinutes: number;
  description: string;
  emoji: string;
  image?: ImageSourcePropType;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface PreOrder {
  items: OrderItem[];
  notes?: string;
}

export interface Booking {
  id: string;
  confirmationCode: string;
  customer: Customer;
  table: Table;
  date: string;
  time: string;
  guests: number;
  status: BookingStatus;
  preOrder?: PreOrder;
  cookStartTime?: string;
}

export function itemSubtotal(item: OrderItem): number {
  return item.menuItem.priceUZS * item.quantity;
}

export function preOrderTotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + itemSubtotal(item), 0);
}

export function preOrderCount(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function computeCookStartTime(arrivalTime: string, items: OrderItem[]): string {
  if (items.length === 0) return arrivalTime;
  const maxPrep = Math.max(...items.map((item) => item.menuItem.prepMinutes));
  const [hoursStr, minutesStr] = arrivalTime.split(':');
  const arrivalMinutes = Number(hoursStr) * 60 + Number(minutesStr);
  const startMinutes = Math.max(0, arrivalMinutes - maxPrep);
  const startH = Math.floor(startMinutes / 60);
  const startM = startMinutes % 60;
  return `${String(startH).padStart(2, '0')}:${String(startM).padStart(2, '0')}`;
}

export function isTableFree(
  table: Table,
  bookings: Booking[],
  date: string,
  time: string
): boolean {
  return !bookings.some(
    (b) =>
      b.status !== 'cancelled' &&
      b.table.number === table.number &&
      b.date === date &&
      b.time === time
  );
}
