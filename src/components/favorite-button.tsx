"use client";

import { useFavorites } from "@/providers/favorites-provider";

interface Props {
  symbol: string;
  size?: "sm" | "md" | "lg";
}

const SIZE_MAP = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-10 w-10",
};

const ICON_MAP = {
  sm: 14,
  md: 18,
  lg: 22,
};

export function FavoriteButton({ symbol, size = "md" }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(symbol);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(symbol);
      }}
      className={`${SIZE_MAP[size]} flex items-center justify-center rounded-lg transition-all ${
        active
          ? "text-accent hover:opacity-80"
          : "text-muted hover:text-accent"
      }`}
      aria-label={active ? `Remove ${symbol} from favorites` : `Add ${symbol} to favorites`}
      title={active ? "Remove from favorites" : "Add to favorites"}
    >
      <svg
        width={ICON_MAP[size]}
        height={ICON_MAP[size]}
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    </button>
  );
}
