const COLORS: Record<string, string> = {
  BTC: "#F7931A",
  ETH: "#627EEA",
  BNB: "#F3BA2F",
  XRP: "#23292F",
  SOL: "#9945FF",
  ADA: "#0033AD",
  DOGE: "#C2A633",
  DOT: "#E6007A",
  LINK: "#2A5ADA",
  AVAX: "#E84142",
  LTC: "#345D9D",
  UNI: "#FF007A",
  ATOM: "#2E3148",
  NEAR: "#00C08B",
  TRX: "#FF0013",
};

interface Props {
  symbol: string;
  size?: number;
}

export function CryptoIcon({ symbol, size = 36 }: Props) {
  const base = symbol.replace("USDT", "");
  const color = COLORS[base] ?? "#c2410c";
  const letter = base.charAt(0);

  return (
    <div
      className="flex items-center justify-center rounded-full font-bold text-white shrink-0"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        backgroundColor: color,
      }}
      aria-hidden
    >
      {letter}
    </div>
  );
}
