"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useWebSocket } from "@/hooks/use-websocket";
import { TRADING_PAIRS, WS_BASE, REST_BASE } from "@/lib/constants";
import type {
  TickerData,
  CombinedStreamMessage,
  ConnectionStatus,
} from "@/lib/types";

interface MarketDataCtx {
  tickers: Record<string, TickerData>;
  connectionStatus: ConnectionStatus;
  reconnect: () => void;
}

const Ctx = createContext<MarketDataCtx | null>(null);

function tickerFromWebSocket(d: CombinedStreamMessage["data"]): TickerData {
  return {
    symbol: d.s,
    lastPrice: d.c,
    priceChange: d.p,
    priceChangePercent: d.P,
    highPrice: d.h,
    lowPrice: d.l,
    volume: d.v,
    quoteVolume: d.q,
    openPrice: d.o,
    weightedAvgPrice: d.w,
    lastUpdateTime: d.E,
  };
}

export function MarketDataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [tickers, setTickers] = useState<Record<string, TickerData>>({});

  useEffect(() => {
    const symbols = TRADING_PAIRS.map((p) => p.symbol);
    const query = encodeURIComponent(JSON.stringify(symbols));
    fetch(`${REST_BASE}/ticker/24hr?symbols=${query}`)
      .then((res) => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then((list: Record<string, string>[]) => {
        const next: Record<string, TickerData> = {};
        for (const row of list) {
          next[row.symbol] = {
            symbol: row.symbol,
            lastPrice: row.lastPrice,
            priceChange: row.priceChange,
            priceChangePercent: row.priceChangePercent,
            highPrice: row.highPrice,
            lowPrice: row.lowPrice,
            volume: row.volume,
            quoteVolume: row.quoteVolume,
            openPrice: row.openPrice,
            weightedAvgPrice: row.weightedAvgPrice,
            lastUpdateTime: Number(row.closeTime),
          };
        }
        setTickers((prev) => ({ ...next, ...prev }));
      })
      .catch(() => {});
  }, []);

  const onMessage = useCallback((raw: unknown) => {
    const msg = raw as CombinedStreamMessage;
    if (msg?.data?.e !== "24hrTicker") return;
    const ticker = tickerFromWebSocket(msg.data);
    setTickers((prev) => ({ ...prev, [ticker.symbol]: ticker }));
  }, []);

  const streams = TRADING_PAIRS.map(
    (p) => `${p.symbol.toLowerCase()}@ticker`,
  ).join("/");
  const wsUrl = `${WS_BASE}/stream?streams=${streams}`;

  const { status, reconnect } = useWebSocket({
    url: wsUrl,
    onMessage,
  });

  return (
    <Ctx.Provider value={{ tickers, connectionStatus: status, reconnect }}>
      {children}
    </Ctx.Provider>
  );
}

export function useMarketData() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useMarketData must be within MarketDataProvider");
  return ctx;
}
