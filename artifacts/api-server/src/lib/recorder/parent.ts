/**
 * Recorder child process, bot side (owner 2026-12-21).
 *
 * HOME #4195 (21.12): during the impulse the trade feeds of every exchange and the live order books ran inside the
 * bot process — event-loop lag 27 s, the database pool timed out, the +5% milestone was lost and the process
 * restarted. The recorder (Stealth live: trade feeds, minute records, detections; order books of every candidate of
 * every pattern and of every open trade; CCXT) now runs in its own Node process:
 *   - its own heap ceiling (it dies alone and is restarted; the bot keeps stops and milestones),
 *   - its own small database pool (DB_POOL_MAX), its own share of the CoinGlass key (coinglass_governor.ts),
 *   - the bot asks it for order book snapshots and its status over IPC and pushes the scanner candidates every minute.
 * Not started in development.
 */
import { fork, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { logger } from "../logger.js";
import type { BookSnapshot } from "../book/metrics.js";

const CHILD_HEAP_MB = 640;
const CHILD_DB_POOL = 3;
const READY_GRACE_MS = 30_000;

type FromChild =
  | { t: "ready" }
  | { t: "reply"; id: number; kind: "quick" | "full" | "status"; data: unknown }
  | { t: "mem"; rssMb: number; heapMb: number };

let child: ChildProcess | null = null;
let ready = false;
let started = false;
let seq = 0;
let restarts = 0;
let startedAt = 0;
let lastExit: { code: number | null; signal: string | null; at: number; uptimeS: number } | null = null;
let mem: { rssMb: number; heapMb: number; at: number } | null = null;
const waiters = new Map<string, (data: unknown) => void>();

function settleAll(): void {
  for (const [, w] of waiters) w(null);
  waiters.clear();
}

function wait<T>(id: number, kind: string, ms: number): Promise<T | null> {
  return new Promise((resolve) => {
    const key = `${id}:${kind}`;
    const timer = setTimeout(() => {
      waiters.delete(key);
      resolve(null);
    }, ms);
    timer.unref?.();
    waiters.set(key, (d) => {
      clearTimeout(timer);
      waiters.delete(key);
      resolve(d as T | null);
    });
  });
}

function send(msg: Record<string, unknown>): boolean {
  if (!child || !ready || !child.connected) return false;
  try {
    child.send(msg);
    return true;
  } catch {
    return false;
  }
}

function spawn(): void {
  const file = path.join(path.dirname(fileURLToPath(import.meta.url)), "recorder.mjs");
  if (!existsSync(file)) {
    logger.error({ file }, "recorder: bundle not found — order books and Stealth live are not recorded");
    return;
  }
  startedAt = Date.now();
  ready = false;
  const c = fork(file, [], {
    execArgv: ["--enable-source-maps", `--max-old-space-size=${CHILD_HEAP_MB}`],
    env: { ...process.env, CAB_RECORDER_CHILD: "1", DB_POOL_MAX: String(CHILD_DB_POOL) },
    stdio: ["ignore", "inherit", "inherit", "ipc"],
  });
  child = c;
  c.on("message", (m: FromChild) => {
    if (!m || typeof m !== "object") return;
    if (m.t === "ready") {
      ready = true;
      logger.info({ pid: c.pid, restarts }, "recorder: child ready");
    } else if (m.t === "reply") {
      waiters.get(`${m.id}:${m.kind}`)?.(m.data);
    } else if (m.t === "mem") {
      mem = { rssMb: m.rssMb, heapMb: m.heapMb, at: Date.now() };
    }
  });
  c.on("exit", (code, signal) => {
    const uptimeS = Math.round((Date.now() - startedAt) / 1000);
    lastExit = { code, signal, at: Date.now(), uptimeS };
    ready = false;
    child = null;
    settleAll();
    // Back off 5 s, 10 s, … up to 2 min; a child that ran 10 min resets the back-off.
    if (uptimeS > 600) restarts = 0;
    restarts++;
    const delay = Math.min(5_000 * 2 ** Math.min(restarts - 1, 5), 120_000);
    logger.error({ code, signal, uptimeS, restartInMs: delay }, "recorder: child exited — restarting");
    setTimeout(spawn, delay).unref?.();
  });
  c.on("error", (err) => logger.error({ err }, "recorder: child error"));
  setTimeout(() => {
    if (child === c && !ready) logger.warn({ pid: c.pid }, "recorder: child not ready after 30 s");
  }, READY_GRACE_MS).unref?.();
}

export function startRecorder(): void {
  if (started) return;
  if (process.env.NODE_ENV === "development") {
    logger.info("recorder: not started in development");
    return;
  }
  started = true;
  spawn();
  process.once("exit", () => child?.kill());
}

/** Order book snapshot from the recorder; null when it does not answer in time (the caller marks it). */
export function recorderBook(symbol: string, budgetMs: number, coinglass: boolean): { quick: Promise<BookSnapshot | null>; full: Promise<BookSnapshot | null> } {
  const id = ++seq;
  const quick = wait<BookSnapshot>(id, "quick", budgetMs + 1_500);
  const full = wait<BookSnapshot>(id, "full", 40_000);
  if (!send({ t: "book", id, symbol, budgetMs, coinglass })) {
    waiters.get(`${id}:quick`)?.(null);
    waiters.get(`${id}:full`)?.(null);
  }
  return { quick, full };
}

/** Scanner candidates of every pattern (BingX symbols), pushed every minute. */
export function recorderWatch(symbols: string[]): void {
  send({ t: "watch", symbols });
}

/** Process state plus the recorder's own status (Stealth live, books, health). */
export async function recorderStatus(): Promise<Record<string, unknown>> {
  const proc = { running: Boolean(child), ready, pid: child?.pid ?? null, restarts, lastExit, mem, heapCeilingMb: CHILD_HEAP_MB };
  if (!ready) return { process: proc, status: null };
  const id = ++seq;
  const p = wait<Record<string, unknown>>(id, "status", 5_000);
  send({ t: "status", id });
  return { process: proc, status: await p };
}
