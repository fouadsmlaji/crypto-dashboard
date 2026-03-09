# Rightware Crypto Dashboard

Real-time crypto market list and detail pages. Data from Binance (REST + WebSocket). Next.js, React, TypeScript, Tailwind.

**Contents:**
 [Setup](#setup)
 [Environment](#environment)
 [Assumptions](#key-assumptions)
 [Trade-offs](#technical-trade-offs)
 [Improvements](#what-id-improve-with-more-time) · [Architecture](#architecture)
 [Extras](#optional-extras)

---

## Setup

**Requirements:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Production:**

```bash
npm run build
npm start
```

No env vars or API keys. Binance public REST and WebSocket only.

---

## Environment

- No `.env` required.
- Binance APIs used as-is (no auth). Different data source needed if they change or block.
- Favorites and recently viewed live in `localStorage`; clearing site data removes them.

---

## Key assumptions

- Fixed set of pairs only; no “add any symbol”.
- Real-time = WebSocket price updates only; no historical charts or order books.
- One WebSocket (Binance combined stream) for all pairs.
- Data exists only while the tab is open; no server-side ticker persistence.

---

## Technical trade-offs

- **Data load.** We use REST first, then WebSocket. The list shows up quickly. If the REST call is slow, the list stays empty until it finishes.
- **Backend.** There is none. Everything runs in the browser and talks to Binance directly. Simple, but we depend on their CORS and uptime.
- **Global state.** React Context for theme, favorites, recently viewed, and market data. Enough for this size. For a bigger app we might use a store.
- **Reconnect.** We retry with increasing delays up to a cap. We do not queue messages while disconnected. When we reconnect we get a fresh stream.

---

## What I'd improve with more time

- **Errors:** Clear messages and retry when REST or WebSocket fails.
- **Tests:** Unit tests for format/filter/sort; basic E2E for list + one detail.
- **A11y:** Keyboard nav, focus handling, quick screen-reader pass.
- **Performance:** Virtualise list if we ever show hundreds of pairs.
- **Loading/offline:** Clearer “no data yet” and “connection lost” states.

---

## Architecture

### Structure

- **Pages:** `app/page.tsx` (list + search/sort), `app/market/[symbol]/page.tsx` (detail).
- **Components:** `components/` — header, footer, market cards, search, sort, favorites, connection status, theme toggle, recently viewed, skeletons.
- **State/data:** Providers in `providers/` (theme, favorites, recently viewed, market data). Market-data provider owns tickers and connection status. `useWebSocket` feeds the stream into it. `lib/` = types, URLs, formatting, filter/sort.

One place owns ticker data; the rest reads from context.

### Real-time data

1. One REST call to Binance `/ticker/24hr` on load → list shows with that snapshot.
2. WebSocket to Binance combined stream for the same symbols.
3. Each message updates state by symbol; React re-renders only what changed. List and detail stay in sync.

REST for first paint; WebSocket for live updates. No polling.

### State

- **Theme, favorites, recently viewed:** Context + `localStorage`.
- **Market data:** One context with `tickers` (symbol → ticker) and `connectionStatus`. Provider does REST + WebSocket and updates in place.
- **Rest:** Local component state (search, sort, etc.).

### Failures and reconnects

- **REST:** No user-facing retry yet; list stays empty on failure. (Improvement: error + Retry button.)
- **WebSocket:** On disconnect/error → status “disconnected”, reconnect loop with exponential backoff (e.g. 2s, 3s, 4.5s, capped). UI shows Connecting / Connected / Reconnecting / Disconnected and a manual reconnect control. No buffering; after reconnect we get fresh updates from the stream.

---

## Optional extras

- **Search** — filter list by symbol or name.
- **Sort** — favorites first, name A–Z/Z–A, price high/low, 24h change high/low.
- **Recently viewed** — links to last opened markets (`localStorage`).
- **Theme toggle** — light/dark with persistence.
- **Connection status** — WebSocket state + manual reconnect.
- **Favorites** — star markets, “favorites first” sort, `localStorage`.
- **Keyboard** — `/` or `Cmd+K` focus search; `Esc` clear.
- **Skeletons** — loading placeholders before first data.
- **Price flash** — brief green/red highlight on price change.

---

Thank you,  
Fouad Smlaji
