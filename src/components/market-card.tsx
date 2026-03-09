"use client";

import React, { useRef } from "react";
import Link from "next/link";
import type { TickerData, MarketMeta } from "@/lib/types";
import { formatPrice, formatPercent, formatVolume } from "@/lib/format";
import { getPriceFlashClass } from "@/lib/priceFlash";
import { CryptoIcon } from "./crypto-icon";
import { FavoriteButton } from "./favorite-button";

interface Props {
  meta: MarketMeta;
  ticker: TickerData | undefined;
}

export const MarketCard = React.memo(function MarketCard({
  meta,
  ticker,
}: Props) {
  const prevPriceRef = useRef<string | null>(null);
  const flashClass = ticker
    ? getPriceFlashClass(prevPriceRef.current, ticker.lastPrice)
    : "";
  if (ticker) prevPriceRef.current = ticker.lastPrice;

  const changePercent = ticker ? parseFloat(ticker.priceChangePercent) : 0;
  const isPositive = changePercent >= 0;

  return (
    <Link
      href={`/market/${meta.symbol}`}
      className="group block rounded-xl border border-border bg-card p-4 transition-all hover:border-accent/40 hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="flex items-center gap-3">
        <CryptoIcon symbol={meta.symbol} size={36} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-foreground">
              {meta.baseAsset}
            </span>
            <span className="text-xs text-muted">/{meta.quoteAsset}</span>
          </div>
          <p className="truncate text-xs text-muted">{meta.name}</p>
        </div>
        <FavoriteButton symbol={meta.symbol} size="sm" />
      </div>

      <div className="mt-3">
        {ticker ? (
          <>
            <p className={`text-xl font-bold tabular-nums text-foreground ${flashClass}`}>
              ${formatPrice(ticker.lastPrice)}
            </p>
            <div className="mt-1 flex items-center gap-2 text-xs">
              <span
                className={`flex items-center gap-0.5 font-medium ${
                  isPositive ? "text-up" : "text-down"
                }`}
              >
                <svg
                  width="12"
                  height="12"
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
              <span className="text-muted">
                Vol {formatVolume(ticker.quoteVolume)}
              </span>
            </div>
          </>
        ) : (
          <div className="space-y-2">
            <div className="h-6 w-24 animate-pulse rounded bg-border" />
            <div className="h-4 w-16 animate-pulse rounded bg-border" />
          </div>
        )}
      </div>
    </Link>
  );
});
