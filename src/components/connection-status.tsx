"use client";

import { useMarketData } from "@/providers/market-data-provider";

const LABELS: Record<string, string> = {
  connecting: "Connecting",
  connected: "Connected",
  disconnected: "Disconnected",
  reconnecting: "Reconnecting",
};

const DOT_COLORS: Record<string, string> = {
  connecting: "bg-amber-400",
  connected: "bg-emerald-400",
  disconnected: "bg-red-400",
  reconnecting: "bg-amber-400",
};

export function ConnectionStatus() {
  const { connectionStatus, reconnect } = useMarketData();
  const isOff = connectionStatus === "disconnected";

  return (
    <button
      onClick={isOff ? reconnect : undefined}
      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
        isOff
          ? "cursor-pointer bg-red-500/10 text-red-400 hover:bg-red-500/20"
          : "cursor-default bg-card text-muted"
      }`}
      title={isOff ? "Click to reconnect" : LABELS[connectionStatus]}
      aria-label={`WebSocket ${LABELS[connectionStatus]}`}
    >
      <span className="relative flex h-2 w-2">
        {(connectionStatus === "connecting" ||
          connectionStatus === "reconnecting") && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full ${DOT_COLORS[connectionStatus]} opacity-75`}
          />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${DOT_COLORS[connectionStatus]}`}
        />
      </span>
      {LABELS[connectionStatus]}
      {isOff && <span className="ml-1 underline">Retry</span>}
    </button>
  );
}
