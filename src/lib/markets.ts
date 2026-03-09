import type { MarketMeta, SortOption, TickerData } from "./types";


function matchesSearch(meta: MarketMeta, query: string): boolean {
  const q = query.toLowerCase();
  return (
    meta.symbol.toLowerCase().includes(q) ||
    meta.baseAsset.toLowerCase().includes(q) ||
    meta.name.toLowerCase().includes(q)
  );
}

function compareMarkets(
  a: MarketMeta,
  b: MarketMeta,
  sort: SortOption,
  tickers: Record<string, TickerData>,
  isFavorite: (symbol: string) => boolean,
): number {
  const tickerA = tickers[a.symbol];
  const tickerB = tickers[b.symbol];

  switch (sort) {
    case "favorites":
      return (isFavorite(b.symbol) ? 1 : 0) - (isFavorite(a.symbol) ? 1 : 0);
    case "name-asc":
      return a.baseAsset.localeCompare(b.baseAsset);
    case "name-desc":
      return b.baseAsset.localeCompare(a.baseAsset);
    case "price-desc": {
      const priceA = tickerA ? parseFloat(tickerA.lastPrice) : 0;
      const priceB = tickerB ? parseFloat(tickerB.lastPrice) : 0;
      return priceB - priceA;
    }
    case "price-asc": {
      const priceA = tickerA ? parseFloat(tickerA.lastPrice) : 0;
      const priceB = tickerB ? parseFloat(tickerB.lastPrice) : 0;
      return priceA - priceB;
    }
    case "change-desc": {
      const changeA = tickerA ? parseFloat(tickerA.priceChangePercent) : 0;
      const changeB = tickerB ? parseFloat(tickerB.priceChangePercent) : 0;
      return changeB - changeA;
    }
    case "change-asc": {
      const changeA = tickerA ? parseFloat(tickerA.priceChangePercent) : 0;
      const changeB = tickerB ? parseFloat(tickerB.priceChangePercent) : 0;
      return changeA - changeB;
    }
    default:
      return 0;
  }
}

export function getFilteredAndSortedMarkets(
  pairs: MarketMeta[],
  search: string,
  sort: SortOption,
  tickers: Record<string, TickerData>,
  isFavorite: (symbol: string) => boolean,
): MarketMeta[] {
  const query = search.trim();
  let list = query
    ? pairs.filter((p) => matchesSearch(p, query))
    : [...pairs];
  list.sort((a, b) => compareMarkets(a, b, sort, tickers, isFavorite));
  return list;
}
