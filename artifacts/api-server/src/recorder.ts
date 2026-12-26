/**
 * Recorder child process entry (owner 2026-12-21; started by lib/recorder/parent.ts, bundled as dist/recorder.mjs).
 * Runs Stealth live (trade feeds of every reachable exchange, minute records, detections) and the order books of every
 * candidate of every pattern and of every open trade; answers the bot's order book snapshot and status requests.
 * CAB_RECORDER_CHILD and DB_POOL_MAX come from the parent's environment (they must be set before any module loads).
 */
import { monitorEventLoopDelay } from "node:perf_hooks";
import { logger } from "./lib/logger.js";
import {
  startStealthLive,
  setExternalWatch,
  getLiveStatus,
} from "./lib/stealth-live/index.js";
import { getBookSnapshotLocal } from "./lib/book/snapshot-local.js";

type FromParent =
  | {
      t: "book";
      id: number;
      symbol: string;
      budgetMs: number;
      coinglass: boolean;
    }
  | { t: "watch"; symbols: string[] }
  | { t: "status"; id: number };

function reply(
  id: number,
  kind: "quick" | "full" | "status",
  data: unknown,
): void {
  try {
    if (process.connected) process.send?.({ t: "reply", id, kind, data });
  } catch (err) {
    logger.warn({ err }, "recorder: reply failed");
  }
}

process.on("message", (m: FromParent) => {
  if (!m || typeof m !== "object") return;
  if (m.t === "book") {
    const r = getBookSnapshotLocal(m.symbol, m.budgetMs, {
      coinglass: m.coinglass,
    });
    void r.quick
      .then((b) => reply(m.id, "quick", b))
      .catch(() => reply(m.id, "quick", null));
    void r.full
      .then((b) => reply(m.id, "full", b))
      .catch(() => reply(m.id, "full", null));
  } else if (m.t === "watch") {
    setExternalWatch(Array.isArray(m.symbols) ? m.symbols : []);
  } else if (m.t === "status") {
    try {
      reply(m.id, "status", getLiveStatus());
    } catch (err) {
      reply(m.id, "status", {
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }
});

// The bot process is gone → leave too (the next bot process starts a new recorder).
process.on("disconnect", () => process.exit(0));
process.on("unhandledRejection", (err) =>
  logger.warn({ err }, "recorder: unhandled rejection"),
);
process.on("uncaughtException", (err) => {
  logger.fatal(
    { err },
    "recorder: uncaught exception — exiting (the bot restarts the recorder)",
  );
  setTimeout(() => process.exit(1), 500).unref?.();
});

// Owner 2026-12-22: RSS grew ~11 MB a minute with the heap flat — memory outside the JS heap (socket / zlib buffers)
// or frames piling up behind a busy event loop. These show which.
const lag = monitorEventLoopDelay({ resolution: 20 });
lag.enable();
setInterval(() => {
  const mu = process.memoryUsage();
  const lagP99Ms = Math.round(lag.percentile(99) / 1e6);
  const lagMaxMs = Math.round(lag.max / 1e6);
  lag.reset();
  try {
    if (process.connected)
      process.send?.({
        t: "mem",
        rssMb: Math.round(mu.rss / 2 ** 20),
        heapMb: Math.round(mu.heapUsed / 2 ** 20),
        externalMb: Math.round(mu.external / 2 ** 20),
        arrayBuffersMb: Math.round(mu.arrayBuffers / 2 ** 20),
        lagP99Ms,
        lagMaxMs,
      });
  } catch {
    /* parent gone */
  }
}, 15_000).unref?.();

process.send?.({ t: "ready" });
// Order book snapshots are answered at once; the trade feeds start 2 min later so the bot boots without competition.
setTimeout(
  () =>
    void startStealthLive().catch((err) =>
      logger.error({ err }, "recorder: stealth-live start failed"),
    ),
  120_000,
);
