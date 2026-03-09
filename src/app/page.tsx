"use client";

import { useMemo, useState } from "react";
import { useMarketData } from "@/providers/market-data-provider";
import { useFavorites } from "@/providers/favorites-provider";
import { TRADING_PAIRS } from "@/lib/constants";
import { getFilteredAndSortedMarkets } from "@/lib/markets";
import type { SortOption } from "@/lib/types";
import { SearchBar } from "@/components/search-bar";
import { SortFilter } from "@/components/sort-filter";
import { MarketCard } from "@/components/market-card";
import { RecentlyViewed } from "@/components/recently-viewed";
import { CardSkeleton } from "@/components/skeleton";

export default function MarketsPage() {
  const { tickers, connectionStatus } = useMarketData();
  const { isFavorite } = useFavorites();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("default");

  const marketsToShow = useMemo(
    () =>
      getFilteredAndSortedMarkets(
        TRADING_PAIRS,
        search,
        sort,
        tickers,
        isFavorite,
      ),
    [search, sort, tickers, isFavorite],
  );

  const hasAnyTickerData = Object.keys(tickers).length > 0;
  const isLoading = !hasAnyTickerData && connectionStatus !== "disconnected";
  const isEmpty = marketsToShow.length === 0;

  return (
    <div className="space-y-6">
      <RecentlyViewed />

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <div className="w-full sm:w-52">
          <SortFilter value={sort} onChange={setSort} />
        </div>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      )}

      {!isLoading && isEmpty && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <svg
            className="mb-4 text-muted"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <p className="text-lg font-medium text-foreground">
            No markets found
          </p>
          <p className="mt-1 text-sm text-muted">
            Try a different search term or clear the filter
          </p>
          {search && (
            <button
              onClick={() => setSearch("")}
              className="mt-4 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90"
            >
              Clear search
            </button>
          )}
        </div>
      )}

      {!isLoading && !isEmpty && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {marketsToShow.map((meta) => (
            <MarketCard
              key={meta.symbol}
              meta={meta}
              ticker={tickers[meta.symbol]}
            />
          ))}
        </div>
      )}
    </div>
  );
}
