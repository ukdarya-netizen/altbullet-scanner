/**
 * Recorder child process entry (owner 2026-12-21; started by lib/recorder/parent.ts, bundled as dist/recorder.mjs).
 * Runs Stealth live (trade feeds of every reachable exchange, minute records, detections) and the order books of every
 * candidate of every pattern and of every open trade; answers the bot's order book snapshot and status requests.
 * CAB_RECORDER_CHILD and DB_POOL_MAX come from the parent's environment (they must be set before any module loads).
 */
import { logger } from "./lib/logger.js";
import { startStealthLive, setExternalWatch, getLiveStatus } from "./lib/stealth-live/index.js";
import { getBookSnapshotLocal } from "./lib/book/snapshot-local.js";

type FromParent =
  | { t: "book"; id: number; symbol: string; budgetMs: number; coinglass: boolean }
  | { t: "watch"; symbols: string[] }
  | { t: "status"; id: number };

function reply(id: number, kind: "quick" | "full" | "status", data: unknown): void {
  try {
    if (process.connected) process.send?.({ t: "reply", id, kind, data });
  } catch (err) {
    logger.warn({ err }, "recorder: reply failed");
  }
}

process.on("message", (m: FromParent) => {
  if (!m || typeof m !== "object") return;
  if (m.t === "book") {
    const r = getBookSnapshotLocal(m.symbol, m.budgetMs, { coinglass: m.coinglass });
    void r.quick.then((b) => reply(m.id, "quick", b)).catch(() => reply(m.id, "quick", null));
    void r.full.then((b) => reply(m.id, "full", b)).catch(() => reply(m.id, "full", null));
  } else if (m.t === "watch") {
    setExternalWatch(Array.isArray(m.symbols) ? m.symbols : []);
  } else if (m.t === "status") {
    try {
      reply(m.id, "status", getLiveStatus());
    } catch (err) {
      reply(m.id, "status", { error: err instanceof Error ? err.message : String(err) });
    }
  }
});

// The bot process is gone → leave too (the next bot process starts a new recorder).
process.on("disconnect", () => process.exit(0));
process.on("unhandledRejection", (err) => logger.warn({ err }, "recorder: unhandled rejection"));
process.on("uncaughtException", (err) => {
  logger.fatal({ err }, "recorder: uncaught exception — exiting (the bot restarts the recorder)");
  setTimeout(() => process.exit(1), 500).unref?.();
});

setInterval(() => {
  const mu = process.memoryUsage();
  try {
    if (process.connected) process.send?.({ t: "mem", rssMb: Math.round(mu.rss / 2 ** 20), heapMb: Math.round(mu.heapUsed / 2 ** 20) });
  } catch {
    /* parent gone */
  }
}, 30_000).unref?.();

process.send?.({ t: "ready" });
// Order book snapshots are answered at once; the trade feeds start 2 min later so the bot boots without competition.
setTimeout(() => void startStealthLive().catch((err) => logger.error({ err }, "recorder: stealth-live start failed")), 120_000);
