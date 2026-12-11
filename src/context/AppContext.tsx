import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { AVAILABLE_DATES, INITIAL_BOOKINGS, TABLES } from '../data/tables';
import { createBookingRecord, findFreeTable } from '../services/BookingService';
import type { Booking, MenuItem, OrderItem, Table } from '../types/models';

const STORAGE_KEY = 'silk-road-kitchen:bookings:v1';

export interface DraftBooking {
  date: string;
  time: string;
  guests: number;
  customerName: string;
  customerPhone: string;
}

interface AppContextValue {
  bookings: Booking[];
  draftBooking: DraftBooking;
  setDraftBooking: (updater: (prev: DraftBooking) => DraftBooking) => void;
  preOrderItems: OrderItem[];
  addToPreOrder: (menuItem: MenuItem, quantity: number) => void;
  updatePreOrderQuantity: (menuItemId: string, quantity: number) => void;
  clearPreOrder: () => void;
  confirmNewBooking: (includePreOrder: boolean, notes?: string) => Booking | null;
  cancelBooking: (bookingId: string) => void;
  getSelectedFreeTable: () => Table | null;
}

const DEFAULT_DRAFT: DraftBooking = {
  date: AVAILABLE_DATES[1], // Fri, Dec 18
  time: '19:00',
  guests: 4,
  customerName: '',
  customerPhone: '',
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [hydrated, setHydrated] = useState(false);
  const [draftBooking, setDraftBooking] = useState<DraftBooking>(DEFAULT_DRAFT);
  const [preOrderItems, setPreOrderItems] = useState<OrderItem[]>([]);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw) as Booking[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setBookings(parsed);
        }
      })
      .catch(() => {
        // Fallback to seed bookings if storage is unavailable
      })
      .finally(() => {
        if (active) setHydrated(true);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookings)).catch(() => {
      // Ignore storage write errors on restricted environments
    });
  }, [bookings, hydrated]);

  function addToPreOrder(menuItem: MenuItem, quantity: number) {
    if (quantity <= 0) return;
    setPreOrderItems((prev) => {
      const existing = prev.find((item) => item.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { menuItem, quantity }];
    });
  }

  function updatePreOrderQuantity(menuItemId: string, quantity: number) {
    setPreOrderItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.menuItem.id !== menuItemId);
      }
      return prev.map((item) =>
        item.menuItem.id === menuItemId ? { ...item, quantity } : item
      );
    });
  }

  function clearPreOrder() {
    setPreOrderItems([]);
  }

  function getSelectedFreeTable(): Table | null {
    return findFreeTable(
      TABLES,
      bookings,
      draftBooking.date,
      draftBooking.time,
      draftBooking.guests
    );
  }

  function confirmNewBooking(includePreOrder: boolean, notes?: string): Booking | null {
    const freeTable = getSelectedFreeTable();
    if (!freeTable) return null;

    const newBooking = createBookingRecord({
      existingBookings: bookings,
      customer: {
        name: draftBooking.customerName,
        phone: draftBooking.customerPhone,
      },
      table: freeTable,
      date: draftBooking.date,
      time: draftBooking.time,
      guests: draftBooking.guests,
      preOrderItems: includePreOrder ? preOrderItems : [],
      notes: includePreOrder ? notes : undefined,
    });

    setBookings((prev) => [newBooking, ...prev]);
    if (includePreOrder) {
      setPreOrderItems([]);
    }
    return newBooking;
  }

  function cancelBooking(bookingId: string) {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
  }

  return (
    <AppContext.Provider
      value={{
        bookings,
        draftBooking,
        setDraftBooking,
        preOrderItems,
        addToPreOrder,
        updatePreOrderQuantity,
        clearPreOrder,
        confirmNewBooking,
        cancelBooking,
        getSelectedFreeTable,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return ctx;
}
