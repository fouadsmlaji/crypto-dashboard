export interface TickerData {
  symbol: string;
  lastPrice: string;
  priceChange: string;
  priceChangePercent: string;
  highPrice: string;
  lowPrice: string;
  volume: string;
  quoteVolume: string;
  openPrice: string;
  weightedAvgPrice: string;
  lastUpdateTime: number;
}

export interface BinanceWsTicker {
  e: string;
  E: number;
  s: string;
  p: string;
  P: string;
  w: string;
  c: string;
  Q: string;
  o: string;
  h: string;
  l: string;
  v: string;
  q: string;
  O: number;
  C: number;
  F: number;
  L: number;
  n: number;
}

export interface CombinedStreamMessage {
  stream: string;
  data: BinanceWsTicker;
}

export type ConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "reconnecting";

export type SortOption =
  | "default"
  | "name-asc"
  | "name-desc"
  | "price-desc"
  | "price-asc"
  | "change-desc"
  | "change-asc"
  | "favorites";

export interface MarketMeta {
  symbol: string;
  baseAsset: string;
  quoteAsset: string;
  name: string;
}
