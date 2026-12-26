# AltBullet Scanner

Real-time signal engine for USDT-margined altcoin perpetuals on BingX. The engine combines price structure, aggregated
volume and order flow across exchanges, and live order books. It publishes trade signals to Telegram, tracks every
position to its close, and runs a web dashboard.

## Workspace

pnpm monorepo, TypeScript 5.9, Node.js 24.

| Package                   | Purpose                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| `artifacts/api-server`    | Express 5 backend: market scanner, pattern detectors, position tracker, Telegram delivery   |
| `artifacts/alpha-scanner` | React + Vite + Tailwind dashboard: signals, open positions, history, statistics, references |
| `lib/db`                  | PostgreSQL schema and client (Drizzle ORM)                                                  |
| `lib/api-spec`            | OpenAPI specification of the HTTP API                                                       |
| `lib/api-zod`             | Zod schemas generated from the specification                                                |
| `lib/api-client-react`    | React Query client generated from the specification                                         |
| `scripts`                 | Workspace maintenance scripts (code generation checks)                                      |
| `pine`                    | TradingView indicators used alongside the engine                                            |

## Runtime

The API server runs two processes:

- **Bot** (`src/index.ts`): scan cycles, pattern decisions, position tracking, Telegram outbox, HTTP API.
- **Recorder** (`src/recorder.ts`): order books from all supported exchanges, spot and futures, with per-minute
  snapshots and higher-frequency capture for coins in motion. It sends live detections to the bot over IPC.

The two processes share one PostgreSQL database. Scheduled work is guarded by a database lease, so only one instance
acts on the market at a time.

## Data sources

- BingX: tickers, candles, open interest, execution venue.
- CoinGlass API v4: aggregated volume, open interest, liquidations and order-book heatmaps (see `DATA_SOURCES.md`).
- Exchange order books: spot and futures, all supported exchanges.

## Development

```bash
pnpm install
pnpm run typecheck        # libraries + all packages
pnpm run lint             # ESLint, zero warnings
pnpm run format:check     # Prettier
pnpm --filter @workspace/api-server run dev
pnpm --filter @workspace/alpha-scanner run dev
```

Configuration and API keys come from environment variables; none are stored in the repository.

## Conventions

- Monetary amounts in analytics are expressed as a share of the coin's market capitalisation, not in absolute dollars.
- Database schema changes go through `lib/db` and are reviewed before deployment.
- Project rules for automated agents are kept in `replit.md`.
