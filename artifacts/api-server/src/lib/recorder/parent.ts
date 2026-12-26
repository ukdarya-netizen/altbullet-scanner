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

const CHILD_HEAP_MB = 400;
/**
 * Owner 2026-12-21 (after publish 15:05 UTC the whole deployment restarted every ~16 min, memory climbing to ~75% each
 * time, while the recorder itself never exited): the recorder's RSS (heap + sockets + buffers, not only the heap) is
 * watched by the bot every 15 s — above this it is killed and restarted, so it can never take the bot down with it.
 */
const CHILD_RSS_LIMIT_MB = 560;
const MEM_LOG_EVERY_MS = 60_000;
const STATUS_LOG_EVERY_MS = 5 * 60_000;
const CHILD_DB_POOL = 3;
const READY_GRACE_MS = 30_000;

type FromChild =
  | { t: "ready" }
  | { t: "reply"; id: number; kind: "quick" | "full" | "status"; data: unknown }
  | {
      t: "mem";
      rssMb: number;
      heapMb: number;
      externalMb?: number;
      arrayBuffersMb?: number;
      lagP99Ms?: number;
      lagMaxMs?: number;
    }
  | { t: "log"; line: string }
  | { t: "bookSignal"; ev: RecorderBookSignal }
  | { t: "bookReject"; ev: RecorderBookSignal & { reason: string } };

let child: ChildProcess | null = null;
let ready = false;
let started = false;
let seq = 0;
let restarts = 0;
let startedAt = 0;
let lastExit: {
  code: number | null;
  signal: string | null;
  at: number;
  uptimeS: number;
} | null = null;
let mem: {
  rssMb: number;
  heapMb: number;
  externalMb?: number;
  arrayBuffersMb?: number;
  lagP99Ms?: number;
  lagMaxMs?: number;
  at: number;
} | null = null;
let killedForMemory = 0;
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
  const file = path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "recorder.mjs",
  );
  if (!existsSync(file)) {
    logger.error(
      { file },
      "recorder: bundle not found — order books and Stealth live are not recorded",
    );
    return;
  }
  startedAt = Date.now();
  ready = false;
  const c = fork(file, [], {
    execArgv: [
      "--enable-source-maps",
      "--expose-gc",
      `--max-old-space-size=${CHILD_HEAP_MB}`,
    ],
    // MALLOC_ARENA_MAX=2: fewer glibc malloc arenas — less memory held outside the JS heap by sockets and zlib.
    env: {
      ...process.env,
      CAB_RECORDER_CHILD: "1",
      DB_POOL_MAX: String(CHILD_DB_POOL),
      MALLOC_ARENA_MAX: "2",
    },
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
    } else if (m.t === "log") {
      if (typeof m.line === "string")
        process.stdout.write(m.line.endsWith("\n") ? m.line : `${m.line}\n`);
    } else if (m.t === "bookSignal") {
      // Owner 2026-12-26: Stealth book TEST detection in the recorder (stealth-live/hot.ts) → the bot fires it (scanner.ts).
      const h = bookSignalHandler;
      if (h)
        void Promise.resolve(h(m.ev)).catch((err) =>
          logger.warn({ err }, "recorder: book signal handler failed"),
        );
      else
        logger.warn(
          { ev: m.ev },
          "recorder: book signal arrived before the scanner registered its handler",
        );
    } else if (m.t === "bookReject") {
      const h = bookRejectHandler;
      if (h)
        void Promise.resolve(h(m.ev)).catch((err) =>
          logger.warn({ err }, "recorder: book reject handler failed"),
        );
    } else if (m.t === "mem") {
      mem = {
        rssMb: m.rssMb,
        heapMb: m.heapMb,
        externalMb: m.externalMb,
        arrayBuffersMb: m.arrayBuffersMb,
        lagP99Ms: m.lagP99Ms,
        lagMaxMs: m.lagMaxMs,
        at: Date.now(),
      };
      if (m.rssMb > CHILD_RSS_LIMIT_MB) {
        killedForMemory++;
        logger.error(
          {
            pid: c.pid,
            rssMb: m.rssMb,
            heapMb: m.heapMb,
            limitMb: CHILD_RSS_LIMIT_MB,
          },
          "recorder: child memory over the limit — killing it (it restarts)",
        );
        c.kill("SIGKILL");
      }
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
    logger.error(
      { code, signal, uptimeS, restartInMs: delay },
      "recorder: child exited — restarting",
    );
    setTimeout(spawn, delay).unref?.();
  });
  c.on("error", (err) => logger.error({ err }, "recorder: child error"));
  setTimeout(() => {
    if (child === c && !ready)
      logger.warn({ pid: c.pid }, "recorder: child not ready after 30 s");
  }, READY_GRACE_MS).unref?.();
}

export type RecorderBookSignal = {
  coin: string;
  branch?: "quiet" | "active" | "unknown";
  eatenAskUsd?: number;
  eatenAskMcapPct?: number | null;
  symbol: string;
  price: number;
  low: number;
  lowAt: number;
  startPct: number;
  minutesFromLow: number;
  spotRatio2: number | null;
  spotBidsUsd: number;
  spotAsksUsd: number;
  spotExchanges: number;
  spotByEx: Record<string, number>;
  futRatio2: number | null;
  futBidsUsd: number;
  futAsksUsd: number;
  futExchanges: number;
  futByEx: Record<string, number>;
  at: number;
};
let bookSignalHandler:
  | ((ev: RecorderBookSignal) => Promise<unknown> | unknown)
  | null = null;
let bookRejectHandler:
  | ((
      ev: RecorderBookSignal & { reason: string },
    ) => Promise<unknown> | unknown)
  | null = null;
/** The scanner registers how a failed Stealth book TEST start is written to the PDB (rejection reasons). */
export function onRecorderBookReject(
  h: (
    ev: RecorderBookSignal & { reason: string },
  ) => Promise<unknown> | unknown,
): void {
  bookRejectHandler = h;
}
/** The scanner registers how a Stealth book TEST detection from the recorder is fired. */
export function onRecorderBookSignal(
  h: (ev: RecorderBookSignal) => Promise<unknown> | unknown,
): void {
  bookSignalHandler = h;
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
  // Memory of both processes in the logs every minute, the recorder status every 5 min (the status route needs the
  // owner session; the logs are readable without it).
  setInterval(() => {
    const mu = process.memoryUsage();
    logger.info(
      {
        botRssMb: Math.round(mu.rss / 2 ** 20),
        botHeapMb: Math.round(mu.heapUsed / 2 ** 20),
        recorderRssMb: mem?.rssMb ?? null,
        recorderHeapMb: mem?.heapMb ?? null,
        recorderExternalMb: mem?.externalMb ?? null,
        recorderArrayBuffersMb: mem?.arrayBuffersMb ?? null,
        recorderLagP99Ms: mem?.lagP99Ms ?? null,
        recorderLagMaxMs: mem?.lagMaxMs ?? null,
        recorderReady: ready,
        recorderRestarts: restarts,
        killedForMemory,
      },
      "recorder: memory",
    );
  }, MEM_LOG_EVERY_MS).unref?.();
  setInterval(() => {
    void recorderStatus()
      .then((r) => {
        const s = (r.status ?? {}) as Record<string, unknown>;
        logger.info(
          {
            health: s.health,
            watch: s.watch,
            book: s.book,
            liveBooks: s.liveBooks,
            cgBook: s.cgBook,
            largeOrders: s.largeOrders,
            impulses: s.impulses,
            bybitArchive: s.bybitArchive,
            hotBooks: s.hotBooks,
            errors: Array.isArray(s.errors) ? s.errors.slice(-5) : s.errors,
          },
          "recorder: status",
        );
      })
      .catch(() => undefined);
  }, STATUS_LOG_EVERY_MS).unref?.();
}

/** Order book snapshot from the recorder; null when it does not answer in time (the caller marks it). */
export function recorderBook(
  symbol: string,
  budgetMs: number,
  coinglass: boolean,
): { quick: Promise<BookSnapshot | null>; full: Promise<BookSnapshot | null> } {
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
  const proc = {
    running: Boolean(child),
    ready,
    pid: child?.pid ?? null,
    restarts,
    lastExit,
    mem,
    heapCeilingMb: CHILD_HEAP_MB,
    rssLimitMb: CHILD_RSS_LIMIT_MB,
    killedForMemory,
  };
  if (!ready) return { process: proc, status: null };
  const id = ++seq;
  const p = wait<Record<string, unknown>>(id, "status", 5_000);
  send({ t: "status", id });
  return { process: proc, status: await p };
}
