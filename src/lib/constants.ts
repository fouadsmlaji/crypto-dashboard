import type { MarketMeta } from "./types";

export const TRADING_PAIRS: MarketMeta[] = [
  { symbol: "BTCUSDT", baseAsset: "BTC", quoteAsset: "USDT", name: "Bitcoin" },
  { symbol: "ETHUSDT", baseAsset: "ETH", quoteAsset: "USDT", name: "Ethereum" },
  { symbol: "BNBUSDT", baseAsset: "BNB", quoteAsset: "USDT", name: "BNB" },
  { symbol: "XRPUSDT", baseAsset: "XRP", quoteAsset: "USDT", name: "XRP" },
  { symbol: "SOLUSDT", baseAsset: "SOL", quoteAsset: "USDT", name: "Solana" },
  { symbol: "ADAUSDT", baseAsset: "ADA", quoteAsset: "USDT", name: "Cardano" },
  { symbol: "DOGEUSDT", baseAsset: "DOGE", quoteAsset: "USDT", name: "Dogecoin" },
  { symbol: "DOTUSDT", baseAsset: "DOT", quoteAsset: "USDT", name: "Polkadot" },
  { symbol: "LINKUSDT", baseAsset: "LINK", quoteAsset: "USDT", name: "Chainlink" },
  { symbol: "AVAXUSDT", baseAsset: "AVAX", quoteAsset: "USDT", name: "Avalanche" },
  { symbol: "LTCUSDT", baseAsset: "LTC", quoteAsset: "USDT", name: "Litecoin" },
  { symbol: "UNIUSDT", baseAsset: "UNI", quoteAsset: "USDT", name: "Uniswap" },
  { symbol: "ATOMUSDT", baseAsset: "ATOM", quoteAsset: "USDT", name: "Cosmos" },
  { symbol: "NEARUSDT", baseAsset: "NEAR", quoteAsset: "USDT", name: "NEAR Protocol" },
  { symbol: "TRXUSDT", baseAsset: "TRX", quoteAsset: "USDT", name: "TRON" },
];

export const MARKET_META_MAP = Object.fromEntries(
  TRADING_PAIRS.map((p) => [p.symbol, p]),
) as Record<string, MarketMeta>;

export const WS_BASE = "wss://stream.binance.com:9443";
export const REST_BASE = "https://api.binance.com/api/v3";
