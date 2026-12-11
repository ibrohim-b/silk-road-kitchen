import { createContext, useContext, useState, type ReactNode } from 'react';
import type { MenuItem, OrderItem } from '../types/models';

interface AppContextValue {
  preOrderItems: OrderItem[];
  addToPreOrder: (menuItem: MenuItem, quantity: number) => void;
  updatePreOrderQuantity: (menuItemId: string, quantity: number) => void;
  clearPreOrder: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [preOrderItems, setPreOrderItems] = useState<OrderItem[]>([]);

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

  return (
    <AppContext.Provider
      value={{
        preOrderItems,
        addToPreOrder,
        updatePreOrderQuantity,
        clearPreOrder,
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
