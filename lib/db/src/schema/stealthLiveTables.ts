import { sql } from "drizzle-orm";
import {
  boolean,
  customType,
  date,
  doublePrecision,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

// Owner 2026-12-21: created at runtime by api-server (lib/stealth-live/store.ts, ensureStealthLiveSchema). They were
// missing here, so every Replit publish proposed DROP TABLE for all five — the Stealth live minutes and order books
// were wiped on each publish. Declared exactly as created there (names of keys and indexes included) so a publish
// never proposes dropping or altering them.
const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" });

export const stealthLiveMinutesTable = pgTable(
  "stealth_live_minutes",
  {
    minuteAt: timestamp("minute_at", { withTimezone: true }).notNull(),
    coin: text("coin").notNull(),
    market: text("market").notNull(),
    n: integer("n").notNull().default(0),
    buyUsd: doublePrecision("buy_usd").notNull().default(0),
    sellUsd: doublePrecision("sell_usd").notNull().default(0),
    maxTradeUsd: doublePrecision("max_trade_usd"),
    bigBuyN: integer("big_buy_n").notNull().default(0),
    bigBuyUsd: doublePrecision("big_buy_usd").notNull().default(0),
    bigSellN: integer("big_sell_n").notNull().default(0),
    bigSellUsd: doublePrecision("big_sell_usd").notNull().default(0),
    o: doublePrecision("o"),
    h: doublePrecision("h"),
    l: doublePrecision("l"),
    c: doublePrecision("c"),
    priceEx: text("price_ex"),
    oiUsd: doublePrecision("oi_usd"),
    mcapUsd: doublePrecision("mcap_usd"),
    byEx: jsonb("by_ex"),
  },
  (t) => [
    primaryKey({
      name: "stealth_live_minutes_pkey",
      columns: [t.minuteAt, t.coin, t.market],
    }),
    index("stealth_live_minutes_at").on(t.minuteAt),
  ],
);

export const stealthLiveBookMinutesTable = pgTable(
  "stealth_live_book_minutes",
  {
    minuteAt: timestamp("minute_at", { withTimezone: true }).notNull(),
    coin: text("coin").notNull(),
    market: text("market").notNull(),
    ex: text("ex").notNull(),
    mid: doublePrecision("mid"),
    spreadBps: doublePrecision("spread_bps"),
    bands: jsonb("bands"),
    orders: jsonb("orders"),
    extra: jsonb("extra"),
  },
  (t) => [
    primaryKey({
      name: "stealth_live_book_minutes_pkey",
      columns: [t.minuteAt, t.coin, t.market, t.ex],
    }),
    index("stealth_live_book_minutes_at").on(t.minuteAt),
  ],
);

export const stealthLiveDailyTable = pgTable(
  "stealth_live_daily",
  {
    coin: text("coin").notNull(),
    day: date("day", { mode: "string" }).notNull(),
    cgSpotUsd: doublePrecision("cg_spot_usd"),
    cgFutUsd: doublePrecision("cg_fut_usd"),
    directSpotUsd: doublePrecision("direct_spot_usd"),
    directFutUsd: doublePrecision("direct_fut_usd"),
    directMinuteMedian: doublePrecision("direct_minute_median"),
    directTrades: integer("direct_trades"),
    hist: jsonb("hist"),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    primaryKey({ name: "stealth_live_daily_pkey", columns: [t.coin, t.day] }),
  ],
);

export const stealthLiveSignalsTable = pgTable(
  "stealth_live_signals",
  {
    id: serial("id").primaryKey(),
    coin: text("coin").notNull(),
    layer: text("layer").notNull(),
    branch: text("branch").notNull(),
    minuteAt: timestamp("minute_at", { withTimezone: true }).notNull(),
    detectedAt: timestamp("detected_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    entryPrice: doublePrecision("entry_price").notNull(),
    metrics: jsonb("metrics").notNull(),
    status: text("status").notNull().default("open"),
    lastPrice: doublePrecision("last_price"),
    lastAt: timestamp("last_at", { withTimezone: true }),
    peakPrice: doublePrecision("peak_price"),
    peakAt: timestamp("peak_at", { withTimezone: true }),
    minPrice: doublePrecision("min_price"),
    minAt: timestamp("min_at", { withTimezone: true }),
    firsts: jsonb("firsts")
      .notNull()
      .default(sql`'{}'::jsonb`),
    doneAt: timestamp("done_at", { withTimezone: true }),
    windowSaved: boolean("window_saved").notNull().default(false),
  },
  (t) => [
    unique("stealth_live_signals_coin_layer_minute_at_key").on(
      t.coin,
      t.layer,
      t.minuteAt,
    ),
  ],
);

export const stealthLiveWindowsTable = pgTable("stealth_live_windows", {
  signalId: integer("signal_id").primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  rowsMinutes: integer("rows_minutes").notNull(),
  rowsBook: integer("rows_book").notNull(),
  data: bytea("data").notNull(),
});

// Owner 2026-12-26: created at runtime by api-server (scanner.ts fireStealthFlow, STEALTH_FLOW_SILENT) — the publish
// proposed DROP TABLE for it. Declared exactly as created there so a publish never drops or alters it.
export const stealthFlowShadowTable = pgTable(
  "stealth_flow_shadow",
  {
    id: serial("id").primaryKey(),
    symbol: text("symbol").notNull(),
    firedAt: timestamp("fired_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    price: doublePrecision("price").notNull(),
    lowAt: timestamp("low_at", { withTimezone: true }),
    metrics: jsonb("metrics").notNull(),
  },
  (t) => [
    unique("stealth_flow_shadow_symbol_low_at_key").on(t.symbol, t.lowAt),
  ],
);
