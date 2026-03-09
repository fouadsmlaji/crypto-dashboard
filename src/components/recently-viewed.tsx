"use client";

import Link from "next/link";
import { useRecentlyViewed } from "@/providers/recently-viewed-provider";
import { useMarketData } from "@/providers/market-data-provider";
import { MARKET_META_MAP } from "@/lib/constants";
import { formatPrice, formatPercent } from "@/lib/format";
import { CryptoIcon } from "./crypto-icon";

export function RecentlyViewed() {
  const { recentlyViewed } = useRecentlyViewed();
  const { tickers } = useMarketData();

  if (recentlyViewed.length === 0) return null;

  return (
    <section aria-label="Recently viewed markets">
      <h2 className="mb-3 text-sm font-medium text-muted">Recently Viewed</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {recentlyViewed.map((symbol) => {
          const meta = MARKET_META_MAP[symbol];
          const ticker = tickers[symbol];
          if (!meta) return null;

          const changeNum = ticker
            ? parseFloat(ticker.priceChangePercent)
            : 0;
          const isPositive = changeNum >= 0;

          return (
            <Link
              key={symbol}
              href={`/market/${symbol}`}
              className="flex shrink-0 items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2 transition-colors hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <CryptoIcon symbol={symbol} size={28} />
              <div className="min-w-0">
                <span className="block text-sm font-medium text-foreground">
                  {meta.baseAsset}
                </span>
                {ticker ? (
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="tabular-nums text-foreground">
                      ${formatPrice(ticker.lastPrice)}
                    </span>
                    <span
                      className={`font-medium ${
                        isPositive ? "text-up" : "text-down"
                      }`}
                    >
                      {formatPercent(ticker.priceChangePercent)}
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-muted">Loading...</span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
