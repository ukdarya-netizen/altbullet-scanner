import {
  boolean,
  doublePrecision,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const levelTakeTrackingTable = pgTable("level_take_tracking", {
  trackedId: integer("tracked_id").primaryKey(),
  symbol: text("symbol").notNull(),
  sentimentKey: text("sentiment_key").notNull(),
  entryPrice: doublePrecision("entry_price").notNull(),
  detectedAt: timestamp("detected_at", { withTimezone: true }).notNull(),
  levels: jsonb("levels").notNull(),
  trackedUntil: timestamp("tracked_until", { withTimezone: true }),
  final: boolean("final").notNull().default(false),
  statusAtFinal: text("status_at_final"),
  pnlAtFinal: doublePrecision("pnl_at_final"),
  peakPct: doublePrecision("peak_pct"),
  error: text("error"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
