"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const STORAGE_KEY = "crypto-recently-viewed";
const MAX_ITEMS = 6;

interface RecentCtx {
  recentlyViewed: string[];
  addRecentlyViewed: (symbol: string) => void;
}

const Ctx = createContext<RecentCtx | null>(null);

export function RecentlyViewedProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setRecentlyViewed(JSON.parse(stored));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recentlyViewed));
  }, [recentlyViewed, hydrated]);

  const addRecentlyViewed = useCallback((symbol: string) => {
    setRecentlyViewed((prev) => {
      const withoutThis = prev.filter((s) => s !== symbol);
      return [symbol, ...withoutThis].slice(0, MAX_ITEMS);
    });
  }, []);

  return (
    <Ctx.Provider value={{ recentlyViewed, addRecentlyViewed }}>
      {children}
    </Ctx.Provider>
  );
}

export function useRecentlyViewed() {
  const ctx = useContext(Ctx);
  if (!ctx)
    throw new Error(
      "useRecentlyViewed must be within RecentlyViewedProvider",
    );
  return ctx;
}
