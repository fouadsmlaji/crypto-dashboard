"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMarketData } from "@/providers/market-data-provider";
import { useRecentlyViewed } from "@/providers/recently-viewed-provider";
import { MARKET_META_MAP } from "@/lib/constants";
import {
  formatPrice,
  formatPercent,
  formatVolume,
  formatFullTimestamp,
} from "@/lib/format";
import { getPriceFlashClass } from "@/lib/priceFlash";
import { CryptoIcon } from "@/components/crypto-icon";
import { FavoriteButton } from "@/components/favorite-button";
import { DetailSkeleton } from "@/components/skeleton";

export default function MarketDetailPage() {
  const params = useParams<{ symbol: string }>();
  const symbol = (params.symbol ?? "").toUpperCase();
  const meta = MARKET_META_MAP[symbol];
  const { tickers } = useMarketData();
  const ticker = tickers[symbol];
  const { addRecentlyViewed } = useRecentlyViewed();

  const prevPriceRef = useRef<string | null>(null);
  const [flash, setFlash] = useState("");

  useEffect(() => {
    if (symbol) addRecentlyViewed(symbol);
  }, [symbol, addRecentlyViewed]);

  useEffect(() => {
    if (!ticker) return;
    const prevPrice = prevPriceRef.current;
    if (prevPrice === null) {
      prevPriceRef.current = ticker.lastPrice;
      return;
    }
    const flashClass = getPriceFlashClass(prevPrice, ticker.lastPrice);
    prevPriceRef.current = ticker.lastPrice;
    if (!flashClass) return;
    setFlash(flashClass);
    const timer = setTimeout(() => setFlash(""), 600);
    return () => clearTimeout(timer);
  }, [ticker]);

  if (!meta) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <svg
          className="mb-4 text-muted"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p className="text-lg font-medium text-foreground">Market not found</p>
        <p className="mt-1 text-sm text-muted">
          The symbol &ldquo;{symbol}&rdquo; is not in the tracked markets list.
        </p>
        <Link
          href="/"
          className="mt-4 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90"
        >
          Back to Markets
        </Link>
      </div>
    );
  }

  const changeNum = ticker ? parseFloat(ticker.priceChangePercent) : 0;
  const isPositive = changeNum >= 0;

  return (
    <div className="space-y-6">
      {/* Back nav */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
        All Markets
      </Link>

      {!ticker ? (
        <DetailSkeleton />
      ) : (
        <>
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <CryptoIcon symbol={symbol} size={48} />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-foreground">
                    {meta.baseAsset}
                    <span className="text-muted font-normal">
                      /{meta.quoteAsset}
                    </span>
                  </h1>
                </div>
                <p className="text-sm text-muted">{meta.name}</p>
              </div>
            </div>
            <FavoriteButton symbol={symbol} size="lg" />
          </div>

          {/* Price */}
          <div>
            <p
              className={`text-4xl font-bold tabular-nums text-foreground sm:text-5xl ${flash}`}
            >
              ${formatPrice(ticker.lastPrice)}
            </p>
            <div className="mt-2 flex items-center gap-3">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-semibold ${
                  isPositive
                    ? "bg-up/10 text-up"
                    : "bg-down/10 text-down"
                }`}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className={isPositive ? "" : "rotate-180"}
                >
                  <polyline points="18 15 12 9 6 15" />
                </svg>
                {formatPercent(ticker.priceChangePercent)}
              </span>
              <span className="text-sm text-muted">
                {isPositive ? "+" : ""}${formatPrice(ticker.priceChange)} today
              </span>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard label="24h High" value={`$${formatPrice(ticker.highPrice)}`} />
            <StatCard label="24h Low" value={`$${formatPrice(ticker.lowPrice)}`} />
            <StatCard label="24h Volume" value={formatVolume(ticker.quoteVolume)} sub="USDT" />
            <StatCard label="Open Price" value={`$${formatPrice(ticker.openPrice)}`} />
          </div>

          {/* Additional info */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted">Weighted Avg Price</p>
              <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
                ${formatPrice(ticker.weightedAvgPrice)}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted">Last Updated</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {formatFullTimestamp(ticker.lastUpdateTime)}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
        {value}
        {sub && <span className="ml-1 text-xs font-normal text-muted">{sub}</span>}
      </p>
    </div>
  );
}
