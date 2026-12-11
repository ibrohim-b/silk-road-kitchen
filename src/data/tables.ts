import type { Booking, Table } from '../types/models';
import { MENU_ITEMS } from './menu';

export const TABLES: Table[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 4 },
  { number: 4, seats: 4 },
  { number: 5, seats: 4 },
  { number: 6, seats: 6 },
  { number: 7, seats: 8 },
];

export const AVAILABLE_DATES = [
  'Thu, Dec 17',
  'Fri, Dec 18',
  'Sat, Dec 19',
  'Sun, Dec 20',
];

export const TIME_SLOTS = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30'];

const plov = MENU_ITEMS[0];
const salad = MENU_ITEMS[4];

// Initial bookings leave Fri 19:00 Table #5 (4 seats) free for the main user flow,
// while Fri 20:00 has all 4+ seat tables booked so alternative-time suggestion can be tested.
export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'seed-1',
    confirmationCode: 'SRK-098',
    customer: { name: 'Dilnoza', phone: '+998 90 123 45 67' },
    table: { number: 2, seats: 2 },
    date: 'Sun, Dec 20',
    time: '18:30',
    guests: 2,
    status: 'cancelled',
  },
  {
    id: 'seed-2',
    confirmationCode: 'SRK-101',
    customer: { name: 'Rustam', phone: '+998 91 555 01 10' },
    table: { number: 3, seats: 4 },
    date: 'Fri, Dec 18',
    time: '19:00',
    guests: 4,
    status: 'confirmed',
    preOrder: {
      items: [
        { menuItem: plov, quantity: 2 },
        { menuItem: salad, quantity: 2 },
      ],
    },
    cookStartTime: '18:00',
  },
  {
    id: 'seed-3',
    confirmationCode: 'SRK-102',
    customer: { name: 'Kamola', phone: '+998 93 777 22 33' },
    table: { number: 4, seats: 4 },
    date: 'Fri, Dec 18',
    time: '19:00',
    guests: 4,
    status: 'confirmed',
  },
  // Fri, Dec 18 at 20:00 — all 4+ seat tables reserved to demonstrate "no free table" flow
  {
    id: 'seed-4',
    confirmationCode: 'SRK-103',
    customer: { name: 'Sardor', phone: '+998 90 444 11 22' },
    table: { number: 3, seats: 4 },
    date: 'Fri, Dec 18',
    time: '20:00',
    guests: 4,
    status: 'confirmed',
  },
  {
    id: 'seed-5',
    confirmationCode: 'SRK-104',
    customer: { name: 'Madina', phone: '+998 97 333 88 99' },
    table: { number: 4, seats: 4 },
    date: 'Fri, Dec 18',
    time: '20:00',
    guests: 4,
    status: 'confirmed',
  },
  {
    id: 'seed-6',
    confirmationCode: 'SRK-105',
    customer: { name: 'Timur', phone: '+998 94 222 66 55' },
    table: { number: 5, seats: 4 },
    date: 'Fri, Dec 18',
    time: '20:00',
    guests: 4,
    status: 'confirmed',
  },
  {
    id: 'seed-7',
    confirmationCode: 'SRK-106',
    customer: { name: 'Alisher', phone: '+998 90 999 00 11' },
    table: { number: 6, seats: 6 },
    date: 'Fri, Dec 18',
    time: '20:00',
    guests: 6,
    status: 'confirmed',
  },
  {
    id: 'seed-8',
    confirmationCode: 'SRK-107',
    customer: { name: 'Nodira', phone: '+998 91 888 44 33' },
    table: { number: 7, seats: 8 },
    date: 'Fri, Dec 18',
    time: '20:00',
    guests: 8,
    status: 'confirmed',
  },
];
