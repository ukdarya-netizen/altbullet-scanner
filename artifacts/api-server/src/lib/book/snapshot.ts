/**
 * Order book of every reachable exchange for the bot process (owner 2026-12-20 / 2026-12-21).
 *
 * The books are read in the recorder child process (lib/recorder/parent.ts → src/recorder.ts → snapshot-local.ts):
 * CCXT, the live WebSocket books and the trade feeds never run in the bot process, so a heavy market minute can no
 * longer stall stops, milestones or the database pool of the bot (HOME #4195, 21.12: event-loop lag 27 s, restart).
 *
 *   quick   resolves within `budgetMs` (default 3 s) with the sources that answered by then
 *   full    all sources, at most ~25 s, plus the last 15 minutes of the minute book record
 * If the recorder is not running, both resolve at once with an empty snapshot that says so (never throws).
 */
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "../logger.js";
import { buildSnapshot, type BookSnapshot } from "./metrics.js";
import { recorderBook } from "../recorder/parent.js";

export interface BookRequest {
  quick: Promise<BookSnapshot>;
  full: Promise<BookSnapshot>;
}

function unavailable(
  coin: string,
  why: string,
  complete: boolean,
): BookSnapshot {
  return buildSnapshot(coin, [], {
    mcapUsd: null,
    minuteUsd: null,
    minuteSource: null,
    asked: 0,
    failed: { recorder: why },
    complete,
  });
}

/** Order book snapshot of a BingX symbol ("SOL-USDT") or a coin ("SOL"). Never throws. */
export function getBookSnapshot(
  symbol: string,
  budgetMs = 3_000,
  opts: { coinglass?: boolean } = {},
): BookRequest {
  const coin = symbol.replace(/-?USDT$/i, "").toUpperCase();
  const r = recorderBook(symbol, budgetMs, opts.coinglass !== false);
  return {
    quick: r.quick.then(
      (b) =>
        b ?? unavailable(coin, "процесс записи стаканов не отвечает", false),
    ),
    full: r.full.then(
      (b) =>
        b ?? unavailable(coin, "процесс записи стаканов не отвечает", true),
    ),
  };
}

/** Writes the full snapshot into tracked_signals.decision_metrics.orderBook (after the signal was sent). */
export async function attachBookToTrackedSignal(
  id: number,
  full: Promise<BookSnapshot>,
): Promise<void> {
  try {
    const b = await full;
    await db.execute(sql`
      UPDATE tracked_signals
      SET decision_metrics = jsonb_set(COALESCE(decision_metrics, '{}'::jsonb), '{orderBook}', ${JSON.stringify(b)}::jsonb)
      WHERE id = ${id}`);
  } catch (err) {
    logger.warn({ err, id }, "order book attach failed (non-critical)");
  }
}
