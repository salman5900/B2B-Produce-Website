import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { PackUnit, ProduceItem } from '../data/produce';

export interface QuoteListEntry {
  item: ProduceItem;
  quantity: number;
  packUnit: PackUnit;
}

interface QuoteListContextValue {
  entries: QuoteListEntry[];
  totalCount: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: ProduceItem, quantity?: number, packUnit?: PackUnit) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  updatePackUnit: (itemId: string, packUnit: PackUnit) => void;
  clearList: () => void;
  isInList: (itemId: string) => boolean;
}

const STORAGE_KEY = 'kn-produce-quote-list-v1';

const QuoteListContext = createContext<QuoteListContextValue | null>(null);

function loadInitialEntries(): QuoteListEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as QuoteListEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function QuoteListProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<QuoteListEntry[]>(loadInitialEntries);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [entries]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (item: ProduceItem, quantity?: number, packUnit?: PackUnit) => {
      const targetUnit = packUnit ?? item.defaultPackUnit;
      const targetQty = Math.max(1, quantity ?? item.moqNumeric);
      setEntries((prev) => {
        const existing = prev.find((entry) => entry.item.id === item.id);
        if (existing) {
          return prev.map((entry) =>
            entry.item.id === item.id
              ? {
                  ...entry,
                  quantity: entry.quantity + targetQty,
                  packUnit: targetUnit,
                }
              : entry,
          );
        }
        return [...prev, { item, quantity: targetQty, packUnit: targetUnit }];
      });
    },
    [],
  );

  const removeItem = useCallback((itemId: string) => {
    setEntries((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    const safeQty = Math.max(1, Math.round(quantity));
    setEntries((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId ? { ...entry, quantity: safeQty } : entry,
      ),
    );
  }, []);

  const updatePackUnit = useCallback((itemId: string, packUnit: PackUnit) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId ? { ...entry, packUnit } : entry,
      ),
    );
  }, []);

  const clearList = useCallback(() => {
    setEntries([]);
  }, []);

  const isInList = useCallback(
    (itemId: string) => entries.some((entry) => entry.item.id === itemId),
    [entries],
  );

  const value = useMemo<QuoteListContextValue>(
    () => ({
      entries,
      totalCount: entries.length,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQuantity,
      updatePackUnit,
      clearList,
      isInList,
    }),
    [
      entries,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQuantity,
      updatePackUnit,
      clearList,
      isInList,
    ],
  );

  return (
    <QuoteListContext.Provider value={value}>
      {children}
    </QuoteListContext.Provider>
  );
}

export function useQuoteList(): QuoteListContextValue {
  const ctx = useContext(QuoteListContext);
  if (!ctx) {
    throw new Error('useQuoteList must be used inside QuoteListProvider');
  }
  return ctx;
}
